import { VmixCommand } from '@/types/vmix';

/** Converte uma ação do sistema nos mesmos comandos HTTP usados pelo vMix. */
export function buildVmixQueries(command: VmixCommand): string[] {
  const input = command.input_name;
  const field = command.field_name;
  const overlay = command.overlay_number ?? 1;
  const make = (params: Record<string, string | undefined>) => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') search.set(key, value);
    });
    return search.toString();
  };

  switch (command.action) {
    case 'test_connection':
    case 'get_state':
      return [''];
    case 'set_text':
      return [make({ Function: 'SetText', Input: input, SelectedName: field, Value: command.value })];
    case 'set_image':
      return [make({ Function: 'SetImage', Input: input, SelectedName: field, Value: command.value })];
    case 'send_gc':
      // Preenche as linhas e só então coloca a tarja no ar, para o texto antigo nunca aparecer.
      return [
        ...(command.texts || [])
          .filter((text) => text.field)
          .map((text) => `${make({ Function: 'SetText', Input: input, SelectedName: text.field })}&Value=${encodeURIComponent(text.value ?? '')}`),
        make({ Function: `OverlayInput${overlay}On`, Input: input }),
      ];
    case 'overlay_on':
      return [make({ Function: `OverlayInput${overlay}On`, Input: input })];
    case 'overlay_off':
      return [make({ Function: `OverlayInput${overlay}Off` })];
    case 'send_to_air': {
      const queries: string[] = [];
      if (command.message_data && command.field_names && input) {
        queries.push(make({
          Function: 'SetText',
          Input: input,
          SelectedName: command.field_names.name,
          Value: command.message_data.sender_name,
        }));
        queries.push(make({
          Function: 'SetText',
          Input: input,
          SelectedName: command.field_names.message,
          Value: command.message_data.message_text,
        }));
        // Sem campo de foto configurado, não envia a imagem: o vMix trocaria a arte de fundo da tarja.
        if (command.message_data.profile_photo_url && command.field_names.photo?.trim()) {
          queries.push(make({
            Function: 'SetImage',
            Input: input,
            SelectedName: command.field_names.photo,
            Value: command.message_data.profile_photo_url,
          }));
        }
      }
      queries.push(make({ Function: `OverlayInput${overlay}On`, Input: input }));
      return queries;
    }
    case 'remove_from_air':
      return [make({ Function: `OverlayInput${overlay}Off` })];
    case 'trigger_link':
      if (command.link_type === 'playlist') {
        return [make({ Function: 'SelectPlayList', Value: command.value })];
      }
      if (command.link_type === 'preset') {
        return [make({ Function: 'Preset', Value: command.value })];
      }
      return [make({ Function: 'Cut', Input: command.value })];
    default:
      return [];
  }
}

/** Monta os textos do GC; tarja de uma linha só recebe as duas linhas juntas, para nada se perder. */
export function buildGcTexts(
  mapping: { line1Field: string; line2Field?: string },
  linha1: string,
  linha2: string,
): { field: string; value: string }[] {
  if (mapping.line2Field) {
    return [
      { field: mapping.line1Field, value: linha1 || '' },
      { field: mapping.line2Field, value: linha2 || '' },
    ];
  }
  return [{ field: mapping.line1Field, value: [linha1, linha2].map((l) => (l || '').trim()).filter(Boolean).join(' - ') }];
}
