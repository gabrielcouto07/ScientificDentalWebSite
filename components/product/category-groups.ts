/**
 * Agrupamento do catálogo pedido no briefing v2 (§5.4): duas grandes famílias
 * acima das categorias. Módulo sem "server-only": usado no hub (cliente) e nas
 * páginas de categoria (servidor).
 *
 * VERIFICAR: "Intraoral" mistura o sensor iX (J. Morita) com filmes Carestream;
 * ficou em Consumíveis porque a maior parte dos itens é consumível.
 */
export type CategoryGroupKey = "imagem" | "consumiveis";

export const CATEGORY_GROUPS: Record<CategoryGroupKey, { key: CategoryGroupKey; title: string; brandNote: string; description: string }> = {
  imagem: {
    key: "imagem",
    title: "Imagem e equipamentos",
    brandNote: "J. Morita",
    description: "Tomógrafos, panorâmicos, software de imagem, endodontia e laser.",
  },
  consumiveis: {
    key: "consumiveis",
    title: "Consumíveis",
    brandNote: "Carestream e linha Scientific",
    description: "Filmes, químicos, impressão a laser e proteção radiológica.",
  },
};

export const CATEGORY_GROUP_ORDER: CategoryGroupKey[] = ["imagem", "consumiveis"];
