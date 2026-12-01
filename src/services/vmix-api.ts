import { supabase } from '@/integrations/supabase/client';
import { VmixCommand, VmixResponse, VmixSettings, ViewerMessage, VmixStateResult, VmixDiagnosticsResult, VmixLinkType } from '@/types/vmix';
import { sendVmixCommandViaBridge } from '@/services/vmix-bridge';
import { parseVmixStateXml } from '@/utils/vmix-state-parser';

const VMIX_FUNCTION_URL = 'https://rigluylhplrrlfkssrur.supabase.co/functions/v1/vmix-control';

async function callVmixFunction(command: VmixCommand, settings?: VmixSettings): Promise<VmixResponse> {
  if (settings?.connection_mode === 'bridge') {
    return sendVmixCommandViaBridge(settings, command);
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error('Usuário não autenticado');

  const response = await fetch(VMIX_FUNCTION_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.access_token}`
    },
    body: JSON.stringify(command)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || error.error || 'Erro ao comunicar com vMix');
  }

  return response.json();
}

export const testVmixConnection = async (
  host: string = '192.168.0.2',
  port: number = 8088,
  settings?: VmixSettings,
): Promise<VmixResponse> => {
  return callVmixFunction({ action: 'test_connection', vmix_host: host, vmix_port: port }, settings);
};

export const sendMessageToAir = async (
  message: ViewerMessage,
  settings: VmixSettings
): Promise<VmixResponse> => {
  const result = await callVmixFunction({
    action: 'send_to_air',
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    input_name: settings.title_input_name,
    overlay_number: settings.overlay_number,
    message_id: message.id,
    message_data: {
      sender_name: message.sender_name || message.phone_number,
      message_text: message.message_text,
      profile_photo_url: message.profile_photo_url || undefined
    },
    field_names: {
      name: settings.name_field,
      message: settings.message_field,
      photo: settings.photo_field
    }
  }, settings);

  if (settings.connection_mode === 'bridge' && result.success) {
    await supabase.from('viewer_messages').update({
      status: 'on_air',
      sent_to_vmix_at: new Date().toISOString(),
    }).eq('id', message.id);
  }
  return result;
};

export const removeFromAir = async (
  settings: VmixSettings,
  messageId?: string
): Promise<VmixResponse> => {
  const result = await callVmixFunction({
    action: 'remove_from_air',
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    overlay_number: settings.overlay_number,
    message_id: messageId
  }, settings);

  if (settings.connection_mode === 'bridge' && result.success && messageId) {
    await supabase.from('viewer_messages').update({ status: 'used' }).eq('id', messageId);
  }
  return result;
};

export const updateVmixText = async (
  settings: VmixSettings,
  fieldName: string,
  value: string
): Promise<VmixResponse> => {
  return callVmixFunction({
    action: 'set_text',
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    input_name: settings.title_input_name,
    field_name: fieldName,
    value
  }, settings);
};

export interface VmixGcMapping {
  input: string;
  line1Field: string;
  line2Field?: string;
}

/** Preenche as linhas da tarja e coloca a entrada no ar na sobreposição do telejornal. */
export const sendGcToAir = async (
  settings: VmixSettings,
  mapping: VmixGcMapping,
  linha1: string,
  linha2: string,
): Promise<VmixResponse> => {
  const texts = [{ field: mapping.line1Field, value: linha1 || '' }];
  if (mapping.line2Field) texts.push({ field: mapping.line2Field, value: linha2 || '' });
  const base = {
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    input_name: mapping.input,
    overlay_number: settings.overlay_number || 1,
  };

  if (settings.connection_mode === 'bridge') {
    return callVmixFunction({ action: 'send_gc', ...base, texts }, settings);
  }

  for (const text of texts) {
    const filled = await callVmixFunction({ action: 'set_text', ...base, field_name: text.field, value: text.value }, settings);
    if (!filled.success) return filled;
  }
  return callVmixFunction({ action: 'overlay_on', ...base }, settings);
};

/** Tira do ar a tarja da sobreposição do telejornal, mantendo o texto preenchido. */
export const removeGcFromAir = async (settings: VmixSettings): Promise<VmixResponse> => {
  return callVmixFunction({
    action: 'overlay_off',
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    overlay_number: settings.overlay_number || 1,
  }, settings);
};

export const updateVmixImage = async (
  settings: VmixSettings,
  fieldName: string,
  imageUrl: string
): Promise<VmixResponse> => {
  return callVmixFunction({
    action: 'set_image',
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    input_name: settings.title_input_name,
    field_name: fieldName,
    value: imageUrl
  }, settings);
};

// VmixSettings CRUD
export const fetchVmixSettings = async (telejornalId: string): Promise<VmixSettings | null> => {
  const { data, error } = await supabase
    .from('vmix_settings')
    .select('*')
    .eq('telejornal_id', telejornalId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching vmix settings:', error);
    throw error;
  }
  return data as VmixSettings | null;
};

export const createVmixSettings = async (
  telejornalId: string,
  settings: Partial<VmixSettings>
): Promise<VmixSettings> => {
  const { data, error } = await supabase
    .from('vmix_settings')
    .insert({
      telejornal_id: telejornalId,
      vmix_host: settings.vmix_host || '192.168.0.2',
      vmix_port: settings.vmix_port || 8088,
      title_input_name: settings.title_input_name || 'TarjaZAP',
      name_field: settings.name_field || 'Nome',
      message_field: settings.message_field || 'Mensagem',
      photo_field: settings.photo_field || 'Foto',
      overlay_number: settings.overlay_number || 1,
      is_active: settings.is_active ?? true,
      connection_mode: settings.connection_mode || 'cloud',
    })
    .select()
    .maybeSingle();

  if (error || !data) {
    console.error('Error creating vmix settings:', error);
    throw error || new Error('Não foi possível criar as configurações do vMix');
  }
  return data as VmixSettings;
};

export const updateVmixSettings = async (
  settingsId: string,
  updates: Partial<VmixSettings>
): Promise<VmixSettings> => {
  const { data, error } = await supabase
    .from('vmix_settings')
    .update(updates)
    .eq('id', settingsId)
    .select()
    .maybeSingle();

  if (error || !data) {
    console.error('Error updating vmix settings:', error);
    throw error || new Error('Não foi possível atualizar as configurações do vMix');
  }
  return data as VmixSettings;
};

export const fetchVmixState = async (
  host: string,
  port: number,
  settings?: VmixSettings,
): Promise<VmixStateResult> => {
  if (settings?.connection_mode === 'bridge') {
    const result = await callVmixFunction({ action: 'get_state', vmix_host: host, vmix_port: port }, settings);
    if (!result.data) {
      return { reachable: false, message: 'O Bridge não retornou o estado do vMix', latency_ms: result.latency_ms };
    }
    return parseVmixStateXml(result.data, result.latency_ms);
  }

  return callVmixFunction({
    action: 'get_state',
    vmix_host: host,
    vmix_port: port,
  } as VmixCommand) as unknown as Promise<VmixStateResult>;
};

export const triggerVmixLink = async (
  settings: VmixSettings,
  linkType: VmixLinkType,
  target: string
): Promise<VmixResponse & { error?: string }> => {
  return callVmixFunction({
    action: 'trigger_link',
    vmix_host: settings.vmix_host,
    vmix_port: settings.vmix_port,
    link_type: linkType,
    value: target,
  } as VmixCommand, settings) as Promise<VmixResponse & { error?: string }>;
};

export const runVmixDiagnostics = async (
  host: string,
  port: number,
  inputName: string,
  overlayNumber: number,
  settings?: VmixSettings,
): Promise<VmixDiagnosticsResult> => {
  const state = await fetchVmixState(host, port, settings);
  const privateHost = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.|localhost)/i.test(host.trim());
  const inputFound = (state.inputs || []).some(
    (input) => (input.title || '').trim().toLowerCase() === (inputName || '').trim().toLowerCase()
  );
  const overlays = state.overlays || [];
  return {
    reachable: !!state.reachable,
    message: state.message,
    latency_ms: state.latency_ms ?? null,
    version: state.version ?? null,
    edition: state.edition ?? null,
    input_found: inputFound,
    overlay_available: overlays.length === 0 ? overlayNumber >= 1 && overlayNumber <= 4 : overlays.includes(overlayNumber),
    private_host: privateHost,
    inputs: (state.inputs || []).map((input) => input.title),
  };
};
