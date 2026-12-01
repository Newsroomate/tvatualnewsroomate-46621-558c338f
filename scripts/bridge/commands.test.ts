import { describe, expect, test } from 'bun:test';
import { buildGcTexts, buildVmixQueries } from '../../src/services/vmix-url-builder';

describe('Comandos encaminhados ao Bridge', () => {
  test('preserva o texto do GC, inclusive o separador e caracteres especiais', () => {
    const queries = buildVmixQueries({
      action: 'set_text', input_name: 'TarjaZAP', field_name: 'Mensagem',
      value: 'TV ATUAL | Informação & notícias',
    });
    expect(queries).toHaveLength(1);
    const params = new URLSearchParams(queries[0]);
    expect(params.get('Function')).toBe('SetText');
    expect(params.get('Input')).toBe('TarjaZAP');
    expect(params.get('SelectedName')).toBe('Mensagem');
    expect(params.get('Value')).toBe('TV ATUAL | Informação & notícias');
  });

  test('consulta o estado sem enviar uma ação de exibição', () => {
    expect(buildVmixQueries({ action: 'get_state' })).toEqual(['']);
  });

  test('retira a tarja da sobreposição selecionada', () => {
    expect(buildVmixQueries({ action: 'remove_from_air', overlay_number: 3 }))
      .toEqual(['Function=OverlayInput3Off']);
  });

  test('preenche as duas linhas e depois coloca a tarja no ar', () => {
    const queries = buildVmixQueries({
      action: 'send_gc', input_name: '7294a762', overlay_number: 1,
      texts: [
        { field: 'LINHA CIMA.Text', value: 'CONSCIÊNCIA NEGRA' },
        { field: 'LINHA BAIXO.Text', value: '' },
      ],
    });
    expect(queries).toHaveLength(3);
    const first = new URLSearchParams(queries[0]);
    expect(first.get('Function')).toBe('SetText');
    expect(first.get('SelectedName')).toBe('LINHA CIMA.Text');
    expect(first.get('Value')).toBe('CONSCIÊNCIA NEGRA');
    const second = new URLSearchParams(queries[1]);
    expect(second.get('SelectedName')).toBe('LINHA BAIXO.Text');
    expect(second.has('Value')).toBe(true);
    expect(second.get('Value')).toBe('');
    expect(queries[2]).toBe('Function=OverlayInput1On&Input=7294a762');
  });

  test('tarja de uma linha recebe nome e função juntos', () => {
    expect(buildGcTexts({ line1Field: 'TextBlock1.Text' }, 'MARIA SILVA', 'Repórter'))
      .toEqual([{ field: 'TextBlock1.Text', value: 'MARIA SILVA - Repórter' }]);
    expect(buildGcTexts({ line1Field: 'TextBlock1.Text' }, 'MARIA SILVA', ''))
      .toEqual([{ field: 'TextBlock1.Text', value: 'MARIA SILVA' }]);
  });

  test('sem campo de foto, a mensagem do WhatsApp não troca a imagem da tarja', () => {
    const queries = buildVmixQueries({
      action: 'send_to_air', input_name: 'TARJA WHATSAPP 2.gtzip', overlay_number: 1,
      message_data: { sender_name: 'José', message_text: 'Olá', profile_photo_url: 'https://x/y.jpg' },
      field_names: { name: 'TextBlock1.Text', message: 'TextBlock2.Text', photo: '' },
    });
    expect(queries.some((q) => q.includes('SetImage'))).toBe(false);
    expect(queries).toHaveLength(3);
  });
});