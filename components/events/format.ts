import type { SiteEvent } from "@/lib/content";

export const EVENT_TYPE_LABEL: Record<SiteEvent["type"], string> = {
  congresso: "Congresso",
  aula: "Aula aberta",
  "morita-day": "Morita Day",
  feira: "Feira",
  webinar: "Webinar",
  outro: "Evento",
};

const TZ = "America/Sao_Paulo";
const at = (iso: string) => new Date(`${iso}T12:00:00-03:00`);
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, ...opts }).format(at(iso)).replace(".", "");

/** Partes da data para o "bloco de calendário" do cartão: dia(s), mês e ano. */
export function eventDateParts(event: SiteEvent): { day: string; month: string; year: string } {
  const startDay = fmt(event.startDate, { day: "2-digit" });
  const month = fmt(event.startDate, { month: "short" });
  const year = fmt(event.startDate, { year: "numeric" });
  if (!event.endDate || event.endDate === event.startDate) return { day: startDay, month, year };
  const endDay = fmt(event.endDate, { day: "2-digit" });
  const endMonth = fmt(event.endDate, { month: "short" });
  return { day: `${startDay}–${endDay}`, month: endMonth === month ? month : `${month}–${endMonth}`, year };
}

/** Data por extenso para leitores de tela e para o texto corrido. */
export function eventDateLabel(event: SiteEvent): string {
  const long = (iso: string) => fmt(iso, { day: "numeric", month: "long", year: "numeric" });
  return event.endDate && event.endDate !== event.startDate
    ? `${long(event.startDate)} a ${long(event.endDate)}`
    : long(event.startDate);
}
