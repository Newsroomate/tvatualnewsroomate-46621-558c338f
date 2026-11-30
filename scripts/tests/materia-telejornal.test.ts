import { describe, expect, test } from 'bun:test';
import { resolveMateriaTelejornal } from '../../src/services/materia-telejornal';

describe('telejornal do disparo de GC', () => {
  test('usa o bloco da matéria, inclusive no espelho secundário', async () => {
    const calls: string[] = [];
    const id = await resolveMateriaTelejornal('bloco-secundario', async (blocoId) => {
      calls.push(blocoId);
      return blocoId === 'bloco-secundario' ? 'telejornal-secundario' : 'telejornal-principal';
    });
    expect(calls).toEqual(['bloco-secundario']);
    expect(id).toBe('telejornal-secundario');
  });

  test('sem bloco não escolhe um telejornal arbitrário', async () => {
    let called = false;
    expect(await resolveMateriaTelejornal(undefined, async () => {
      called = true;
      return 'telejornal-principal';
    })).toBeNull();
    expect(called).toBe(false);
  });

  test('bloco indisponível não usa configuração de outro telejornal', async () => {
    expect(await resolveMateriaTelejornal('bloco-removido', async () => null)).toBeNull();
  });
});