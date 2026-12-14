import { Button, ButtonArrow } from "@/components/ui/Button";
import { UsersIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { WaveLines } from "@/components/ui/WaveLines";
import type { SiteConfig } from "@/lib/content";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/**
 * Chamada para as comunidades de WhatsApp (briefing §5.1 e §5.6.4).
 * Painel Naval com o grafismo de linhas da marca. Sem link de convite
 * (url null), o botão abre conversa no WhatsApp comercial pedindo a entrada.
 */
export function CommunitiesCta({ communities }: { communities: SiteConfig["communities"] }) {
  return (
    <section aria-labelledby="comunidades-title" className="bg-radiopaco">
      <Container className="pb-16 sm:pb-20">
        <div className="reveal surface-marca on-dark relative overflow-hidden rounded-2xl">
          <WaveLines tone="dark" lines={28} className="absolute -right-40 -top-16 h-[34rem] w-[64rem] max-w-none opacity-50" />
          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
            <div className="lg:col-span-5">
              <Eyebrow dark>Comunidades</Eyebrow>
              <h2 id="comunidades-title" className="mt-4 text-3xl text-radiopaco sm:text-4xl">
                Faça parte das nossas comunidades
              </h2>
              <p className="mt-4 text-lg text-escala">
                Grupos no WhatsApp para radiologistas e especialidades odontológicas: troca de experiências, casos,
                novidades e convites para aulas e eventos.
              </p>
              <Button href="/suporte/comunidades" variant="inverse" size="lg" className="mt-8">
                Conhecer as comunidades
                <ButtonArrow />
              </Button>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {communities.map((c) => (
                <li key={c.slug} className="flex flex-col rounded-xl border border-radiopaco/15 bg-radiopaco/[0.05] p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal/20 text-radiopaco">
                    <UsersIcon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-radiopaco">{c.name}</h3>
                  <p className="mt-1 text-xs text-salvia">{c.audience}</p>
                  <p className="mt-3 text-sm text-escala">{c.text}</p>
                  <a
                    href={c.url ?? whatsappLink(whatsappMessages.community(c.name))}
                    target="_blank"
                    rel="noopener"
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-radiopaco underline decoration-radiopaco/30 underline-offset-[0.2em] hover:decoration-radiopaco"
                  >
                    <WhatsAppIcon size={16} />
                    {c.url ? "Entrar na comunidade" : "Pedir para participar"}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
