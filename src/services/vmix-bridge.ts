import { supabase } from '@/integrations/supabase/client';
import { VmixCommand, VmixResponse, VmixSettings } from '@/types/vmix';
import { buildVmixQueries } from '@/services/vmix-url-builder';

interface BridgeCommandResult {
  success?: boolean;
  latency_ms?: number;
  message?: string;
  data?: string;
}

export function isBridgeOnline(settings: Pick<VmixSettings, 'bridge_last_seen'> | null | undefined): boolean {
  if (!settings?.bridge_last_seen) return false;
  return Date.now() - new Date(settings.bridge_last_seen).getTime() < 10000;
}

/** Enfileira uma ação e aguarda o Bridge instalado no computador do vMix executá-la. */
export async function sendVmixCommandViaBridge(
  settings: VmixSettings,
  command: VmixCommand,
): Promise<VmixResponse> {
  if (!settings.telejornal_id) throw new Error('Telejornal não definido');

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Usuário não autenticado');

  const startedAt = Date.now();
  const { data: queued, error } = await supabase
    .from('vmix_commands')
    .insert({
      telejornal_id: settings.telejornal_id,
      action: command.action,
      urls: buildVmixQueries(command),
      created_by: user.id,
    })
    .select('id')
    .maybeSingle();

  if (error || !queued) throw new Error(error?.message || 'Falha ao enviar o comando ao Bridge');

  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const { data: row, error: pollError } = await supabase
      .from('vmix_commands')
      .select('status, result')
      .eq('id', queued.id)
      .maybeSingle();

    if (pollError) throw new Error(pollError.message);
    const result = (row?.result || {}) as BridgeCommandResult;

    if (row?.status === 'done') {
      return {
        success: true,
        message: result.message || 'Executado pelo Bridge',
        latency_ms: result.latency_ms ?? Date.now() - startedAt,
        data: result.data,
      };
    }
    if (row?.status === 'error' || row?.status === 'expired') {
      throw new Error(result.message || 'O Bridge não executou o comando');
    }
  }

  throw new Error('Bridge não respondeu. Abra o NewsRooMate Bridge no computador do vMix.');
}
