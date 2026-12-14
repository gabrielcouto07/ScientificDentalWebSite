import site from "@/content/site.json";

/**
 * Monta um deep link wa.me com mensagem pré-preenchida.
 * Cada página passa o próprio contexto (produto, seção) para que o
 * atendimento já saiba de onde a pessoa veio.
 */
export function whatsappLink(message: string, number: string = site.whatsapp.e164): string {
  const text = encodeURIComponent(message.trim());
  return `https://wa.me/${number}?text=${text}`;
}

/** Mesmo deep link, direcionado ao WhatsApp de orçamentos. */
export function quoteWhatsappLink(message: string): string {
  return whatsappLink(message, site.whatsappQuote.e164);
}

export const whatsappMessages = {
  default: "Olá, vim pelo site da Scientific Dental e gostaria de falar com um especialista.",
  product: (name: string) =>
    `Olá, vim pelo site da Scientific Dental e gostaria de um orçamento do ${name}.`,
  quoteRequest: "Olá, vim pelo site da Scientific Dental e gostaria de solicitar um orçamento.",
  quote: (step?: string) =>
    `Olá, estava preenchendo o pedido de orçamento no site${step ? ` (etapa: ${step})` : ""} e prefiro continuar por aqui.`,
  support: "Olá, preciso de assistência técnica para um equipamento. Vim pelo site da Scientific Dental.",
  legacy: "Olá, quero saber mais sobre o Legacy SD.",
  commercial: "Olá, vim pelo site da Scientific Dental e gostaria de falar com a equipe comercial.",
  morita: "Olá, vim pelo site da Scientific Dental e gostaria de encontrar uma clínica com tecnologia Morita perto de mim.",
  community: (name: string) => `Olá, vim pelo site da Scientific Dental e gostaria de participar da ${name}.`,
  event: (title: string) => `Olá, vim pelo site da Scientific Dental e gostaria de informações sobre o evento ${title}.`,
  events: "Olá, vim pelo site da Scientific Dental e gostaria de receber a agenda de eventos.",
  clientArea: "Olá, sou cliente Scientific Dental e preciso de ajuda com o acesso à Área do Cliente.",
  compare: (names: string[]) =>
    `Olá, comparei ${names.join(", ")} no site da Scientific Dental e gostaria de ajuda para escolher.`,
  oneVolumeViewer: "Olá, preciso de ajuda com o OneVolumeViewer. Vim pelo site da Scientific Dental.",
};
