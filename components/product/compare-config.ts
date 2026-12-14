/** Tomógrafos com comparativo ativado (briefing v2 §5.4 e §7). Ordem = ordem das colunas. */
export const COMPARABLE_SLUGS = ["veraview-x800", "veraviewepocs-3d", "3d-accuitomo-170"] as const;

export function isComparable(slug: string): boolean {
  return (COMPARABLE_SLUGS as readonly string[]).includes(slug);
}
