import type { Metadata } from "next";
import { CommunityCards } from "@/components/support/CommunityCards";
import { SupportNav } from "@/components/support/SupportNav";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { CalendarIcon, GraduationIcon, SparkIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Comunidades e programas da Scientific Dental",
  description:
    "Comunidades no WhatsApp para radiologistas e especialidades odontológicas: troca de experiências, conteúdo sobre diagnóstico por imagem e agenda de eventos.",
  path: "/suporte/comunidades",
});

/** Marketing e comunidades (briefing §5.6.4). Links de convite: content/site.json → communities. */
export default function ComunidadesPage() {
  const site = getSite();
  const perks = [
    { icon: SparkIcon, title: "Novidades em primeira mão", text: "Lançamentos, atualizações de software e boas práticas de imagem." },
    { icon: GraduationIcon, title: "Aulas e conteúdo", text: "Convites para aulas abertas, webinars e materiais de estudo." },
    { icon: CalendarIcon, title: "Agenda de eventos", text: "Congressos, Morita Day e encontros com a equipe Scientific Dental." },
  ];
  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        breadcrumb={<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Suporte", href: "/suporte" }, { name: "Comunidades" }]} />}
        eyebrow="Marketing e comunidades"
        title="Comunidades Scientific Dental"
        lead="Grupos no WhatsApp para quem vive o diagnóstico por imagem no dia a dia: radiologistas e especialidades odontológicas trocando experiência com a equipe da Scientific Dental."
      />
      <SupportNav current="/suporte/comunidades" />

      <Section id="comunidades" eyebrow="Escolha a sua" title="Duas comunidades, um propósito">
        <CommunityCards communities={site.communities} />
      </Section>

      <Section id="o-que-acontece" eyebrow="Por dentro" title="O que você encontra nas comunidades" tone="osso">
        <ul className="grid gap-5 md:grid-cols-3">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={cn("card reveal p-6", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-claro text-teal-escuro">
                <Icon size={21} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-tecido">{text}</p>
            </li>
          ))}
        </ul>
        <div className="reveal mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button href="/legacy-sd" variant="secondary" size="lg">
            Conhecer o Legacy SD
            <ButtonArrow />
          </Button>
          <Button href="/eventos" variant="quiet" size="md">
            Ver a agenda de eventos
          </Button>
        </div>
      </Section>
    </main>
  );
}
