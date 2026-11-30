/** Resolve by the material's block, never by the primary rundown in dual view. */
export async function resolveMateriaTelejornal(
  blocoId: string | null | undefined,
  lookup: (id: string) => Promise<string | null>,
): Promise<string | null> {
  if (!blocoId) return null;
  return lookup(blocoId);
}