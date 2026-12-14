import type { Metadata } from "next";
import { EventCard } from "@/components/events/EventCard";
import { EventsEmpty } from "@/components/events/EventsEmpty";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { getEvents, getSite, getUpcomingEvents } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/** Recalcula "próximos eventos" uma vez por dia, sem depender de novo deploy. */
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Eventos: congressos, aulas abertas e Morita Day",
  description:
    "Agenda dos eventos em que a Scientific Dental participa: congressos de radiologia e odontologia, aulas abertas e Morita Day, com data, local e inscrição.",
  path: "/eventos",
});

/**
 * Agenda de eventos (briefing §5.5). Fonte: content/events.json, editável pela
 * equipe. Cada item segue o formato abaixo (datas em AAAA-MM-DD; endDate, venue,
 * description e url são opcionais; sem url, o botão abre o WhatsApp com o nome
 * do evento):
 *
 *   {
 *     "slug": "morita-day-bh-2027",
 *     "title": "Morita Day Belo Horizonte",
 *     "type": "morita-day",            // congresso | aula | morita-day | feira | webinar | outro
 *     "startDate": "2027-03-12",
 *     "endDate": "2027-03-13",
 *     "city": "Belo Horizonte/MG",
 *     "venue": "Sede Scientific Dental",
 *     "description": "Demonstração do Veraview X800 e aula aberta de CBCT.",
 *     "url": "https://exemplo.com.br/inscricao",
 *     "urlLabel": "Inscrição"
 *   }
 *
 * O exemplo acima é só a forma do dado: o arquivo fica vazio até o time
 * publicar eventos reais. Eventos terminados descem para "Eventos anteriores".
 */
export default function EventosPage() {
  const site = getSite();
  const upcoming = getUpcomingEvents();
  const upcomingSlugs = new Set(upcoming.map((e) => e.slug));
  const past = getEvents()
    .filter((e) => !upcomingSlugs.has(e.slug))
    .reverse()
    .slice(0, 6);

  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        eyebrow="Agenda"
        title="Eventos"
        lead="Congressos, aulas abertas e Morita Day em que a Scientific Dental estará presente. Venha conhecer os equipamentos de perto e conversar com a nossa equipe."
        actions={
          <Button href={whatsappLink(whatsappMessages.events)} variant="secondary" size="lg" target="_blank">
            <WhatsAppIcon size={18} className="text-sucesso" />
            Receber a agenda pelo WhatsApp
          </Button>
        }
      />

      <Section id="proximos" eyebrow="Próximos eventos" title={upcoming.length ? "Agenda confirmada" : "Em breve"}>
        {upcoming.length ? (
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {upcoming.map((event, i) => (
              <li key={event.slug} className={cn("reveal", i % 3 === 1 && "reveal-delay-1", i % 3 === 2 && "reveal-delay-2")}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        ) : (
          <EventsEmpty instagram={site.social.instagram} className="reveal" />
        )}
      </Section>

      {past.length > 0 && (
        <Section id="anteriores" tone="osso" eyebrow="Arquivo" title="Eventos anteriores" compact>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {past.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} past />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </main>
  );
}
