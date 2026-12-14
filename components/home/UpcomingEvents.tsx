import Link from "next/link";
import { EventCard } from "@/components/events/EventCard";
import { EventsEmpty } from "@/components/events/EventsEmpty";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import type { SiteEvent } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Prévia da agenda (briefing §5.1 e §5.5): até três próximos eventos, ou o estado vazio. */
export function UpcomingEvents({ events, instagram }: { events: SiteEvent[]; instagram?: string }) {
  return (
    <Section
      id="eventos"
      eyebrow="Agenda"
      title="Próximos eventos"
      lead="Encontre a Scientific Dental em congressos, aulas abertas e no Morita Day."
      aside={
        <Link href="/eventos" className="inline-flex items-center gap-1.5 text-sm font-medium text-marca hover:underline">
          Ver agenda completa
          <ArrowRightIcon size={16} />
        </Link>
      }
    >
      {events.length ? (
        <ul className="grid gap-5 md:grid-cols-3">
          {events.map((event, i) => (
            <li key={event.slug} className={cn("reveal", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      ) : (
        <EventsEmpty instagram={instagram} compact className="reveal" />
      )}
    </Section>
  );
}
