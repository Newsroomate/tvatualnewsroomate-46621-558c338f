import { describe, expect, test } from 'bun:test';
import { buildVmixQueries } from '../../src/services/vmix-url-builder';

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
});