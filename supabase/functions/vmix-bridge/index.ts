// Endpoint usado pelo NewsRooMate Bridge instalado no computador do vMix.
// A chave exclusiva do telejornal autentica a leitura da fila e o envio dos resultados.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const Body = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('poll'),
    token: z.string().min(16).max(128),
    vmix_ok: z.boolean().optional(),
    latency_ms: z.number().int().min(0).max(600000).optional(),
    info: z.record(z.unknown()).optional(),
  }),
  z.object({
    action: z.literal('result'),
    token: z.string().min(16).max(128),
    id: z.string().uuid(),
    success: z.boolean(),
    latency_ms: z.number().int().min(0).max(600000).optional(),
    message: z.string().max(2000).optional(),
    data: z.string().max(2000000).optional(),
  }),
]);

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: 'Pedido inválido', details: parsed.error.flatten().fieldErrors }, 400);
  const body = parsed.data;

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );

  const { data: settings, error: settingsError } = await admin
    .from('vmix_settings')
    .select('id, telejornal_id')
    .eq('bridge_token', body.token)
    .maybeSingle();

  if (settingsError) {
    console.error('Erro ao validar Bridge:', settingsError.message);
    return json({ error: 'Falha ao validar a conexão' }, 500);
  }
  if (!settings) return json({ error: 'Chave do Bridge inválida' }, 401);

  if (body.action === 'poll') {
    const { error: heartbeatError } = await admin
      .from('vmix_settings')
      .update({
        bridge_last_seen: new Date().toISOString(),
        bridge_vmix_ok: body.vmix_ok ?? null,
        bridge_latency_ms: body.latency_ms ?? null,
        bridge_info: body.info ?? null,
      })
      .eq('id', settings.id);

    if (heartbeatError) {
      console.error('Erro ao atualizar status do Bridge:', heartbeatError.message);
      return json({ error: 'Falha ao atualizar o status' }, 500);
    }

    // Comandos antigos não podem ser executados atrasados durante o ao vivo.
    const staleBefore = new Date(Date.now() - 15000).toISOString();
    await admin
      .from('vmix_commands')
      .update({ status: 'expired' })
      .eq('telejornal_id', settings.telejornal_id)
      .eq('status', 'pending')
      .lt('created_at', staleBefore);

    const { data: pending, error: commandsError } = await admin
      .from('vmix_commands')
      .select('id, action, urls, created_at')
      .eq('telejornal_id', settings.telejornal_id)
      .eq('status', 'pending')
      .order('created_at', { ascending: true })
      .limit(20);

    if (commandsError) {
      console.error('Erro ao ler fila do Bridge:', commandsError.message);
      return json({ error: 'Falha ao ler os comandos' }, 500);
    }

    const ids = (pending || []).map((command) => command.id);
    if (ids.length) {
      await admin.from('vmix_commands').update({ status: 'sent' }).in('id', ids);
    }

    return json({ commands: pending || [], telejornal_id: settings.telejornal_id });
  }

  const { error: resultError } = await admin
    .from('vmix_commands')
    .update({
      status: body.success ? 'done' : 'error',
      executed_at: new Date().toISOString(),
      result: {
        success: body.success,
        latency_ms: body.latency_ms,
        message: body.message,
        data: body.data,
      },
    })
    .eq('id', body.id)
    .eq('telejornal_id', settings.telejornal_id);

  if (resultError) {
    console.error('Erro ao salvar resultado do Bridge:', resultError.message);
    return json({ error: 'Falha ao salvar o resultado' }, 500);
  }

  return json({ ok: true });
});
