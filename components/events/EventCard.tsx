import { ArrowUpRightIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import type { SiteEvent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";
import { EVENT_TYPE_LABEL, eventDateLabel, eventDateParts } from "./format";

/**
 * Cartão de evento: bloco de data em Mono à esquerda (como uma folha de
 * calendário), tipo, título, local e a ação. Sem link de inscrição, a ação
 * vira uma conversa no WhatsApp com o nome do evento.
 */
export function EventCard({ event, past = false, className }: { event: SiteEvent; past?: boolean; className?: string }) {
  const { day, month, year } = eventDateParts(event);
  const href = event.url ?? whatsappLink(whatsappMessages.event(event.title));
  return (
    <article className={cn("card flex h-full gap-5 p-5 sm:p-6", past && "opacity-75", className)}>
      <time
        dateTime={event.startDate}
        aria-label={eventDateLabel(event)}
        className={cn(
          "flex w-20 shrink-0 flex-col items-center justify-center self-start rounded-lg border py-3 text-center",
          past ? "border-escala bg-osso text-tecido" : "border-teal/40 bg-teal-claro text-marca",
        )}
      >
        <span className="font-mono text-xl font-medium leading-none">{day}</span>
        <span className="mt-1.5 text-xs font-semibold uppercase">{month}</span>
        <span className="font-mono text-xs text-tecido">{year}</span>
      </time>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-xs font-medium text-teal-escuro">{EVENT_TYPE_LABEL[event.type]}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug">{event.title}</h3>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-tecido">
          <MapPinIcon size={15} className="mt-0.5 shrink-0" />
          <span>
            {event.venue ? `${event.venue}, ` : ""}
            {event.city}
          </span>
        </p>
        {event.description && <p className="mt-2 line-clamp-3 text-sm text-tecido">{event.description}</p>}
        {!past && (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="link mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-medium text-marca"
          >
            {event.url ? (
              <>
                {event.urlLabel}
                <ArrowUpRightIcon size={15} />
              </>
            ) : (
              <>
                <WhatsAppIcon size={15} className="text-sucesso" />
                Quero participar
              </>
            )}
          </a>
        )}
      </div>
    </article>
  );
}
