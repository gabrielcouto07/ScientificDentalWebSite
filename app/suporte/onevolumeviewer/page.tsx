import type { Metadata } from "next";
import Link from "next/link";
import { SupportNav } from "@/components/support/SupportNav";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { ArrowRightIcon, BookIcon, DownloadIcon, PlayIcon, SparkIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "OneVolumeViewer: visualizador de exames 3D",
  description:
    "Baixe o OneVolumeViewer, acesse cases para visualização e conheça o Hub ConnectTech. Suporte técnico da Scientific Dental para softwares J. Morita.",
  path: "/suporte/onevolumeviewer",
});

/**
 * Subitem do Suporte Técnico (briefing §5.6.1). Conteúdo editável no CMS
 * futuro: hoje vem de content/site.json → oneVolumeViewer.
 */
export default function OneVolumeViewerPage() {
  const site = getSite();
  const ovv = site.oneVolumeViewer;
  const helpHref = whatsappLink(whatsappMessages.oneVolumeViewer);

  const steps = [
    "Baixe e instale o visualizador no computador que vai abrir os exames.",
    "Receba o exame do centro de radiologia (pasta ou mídia com o volume tomográfico).",
    "Abra o volume no OneVolumeViewer para navegar pelos cortes e reconstruções.",
  ];

  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        breadcrumb={
          <Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Suporte", href: "/suporte" }, { name: ovv.name }]} />
        }
        eyebrow="Suporte técnico · Software"
        title={ovv.name}
        lead={ovv.summary}
        actions={
          <>
            {ovv.downloadUrl ? (
              <Button href={ovv.downloadUrl} size="lg" target="_blank">
                <DownloadIcon size={18} />
                Baixar o visualizador
              </Button>
            ) : (
              <Button href="#download" size="lg">
                Como obter o visualizador
                <ButtonArrow />
              </Button>
            )}
            <Button href={helpHref} variant="secondary" size="lg" target="_blank">
              <WhatsAppIcon size={18} className="text-sucesso" />
              Ajuda com o visualizador
            </Button>
          </>
        }
      />
      <SupportNav current="/suporte/onevolumeviewer" />

      <Section id="download" eyebrow="Download" title="Baixar o visualizador">
        <div className="grid gap-8 lg:grid-cols-12">
          {ovv.downloadUrl ? (
            <a href={ovv.downloadUrl} className="card card-hover reveal flex items-center gap-5 p-6 lg:col-span-7" target="_blank" rel="noopener">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-marcador text-marcador-ink">
                <DownloadIcon size={22} />
              </span>
              <span>
                <span className="block text-lg font-semibold text-marca">{ovv.name} para Windows</span>
                <span className="text-sm text-tecido">Instalador oficial</span>
              </span>
            </a>
          ) : (
            <div className="reveal flex items-center gap-5 rounded-lg border border-dashed border-escala bg-osso p-6 lg:col-span-7" aria-disabled>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-escala/60 text-tecido">
                <DownloadIcon size={22} />
              </span>
              <span>
                <span className="block text-lg font-semibold text-marca">Link de download em preparação</span>
                <span className="text-sm text-tecido">
                  Enquanto isso, a equipe de suporte envia o instalador e orienta a instalação.{" "}
                  <a href={helpHref} className="link text-marca" target="_blank" rel="noopener">
                    Pedir pelo WhatsApp
                  </a>
                </span>
              </span>
            </div>
          )}
          <ol className="reveal reveal-delay-1 space-y-4 lg:col-span-5">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-marca font-mono text-sm text-radiopaco">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm text-tecido">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="cases" eyebrow="Cases" title="Cases para visualização" tone="osso">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/downloads?tipo=case" className="card card-hover reveal flex flex-col p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-claro text-teal-escuro">
              <PlayIcon size={20} />
            </span>
            <span className="mt-5 text-lg font-semibold text-marca">Volumes de demonstração</span>
            <span className="mt-2 text-sm text-tecido">Cases clínicos disponíveis para baixar e abrir no visualizador.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal-escuro">
              Ver cases em Downloads <ArrowRightIcon size={15} />
            </span>
          </Link>
          <Link href="/conteudo" className="card card-hover reveal reveal-delay-1 flex flex-col p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca-tint text-marca">
              <BookIcon size={20} />
            </span>
            <span className="mt-5 text-lg font-semibold text-marca">Casos clínicos comentados</span>
            <span className="mt-2 text-sm text-tecido">Artigos e casos com imagens obtidas em equipamentos J. Morita.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal-escuro">
              Ir para Conteúdo <ArrowRightIcon size={15} />
            </span>
          </Link>
        </div>
      </Section>

      <Section id="hub" eyebrow={ovv.hubName} title={`Sobre o ${ovv.hubName}`}>
        {/* VERIFICAR: texto oficial sobre o Hub ConnectTech (o que é, quem acessa, como contratar). Abaixo, texto genérico provisório. */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="reveal prose-measure space-y-4 text-base text-tecido sm:text-lg lg:col-span-7">
            <p>
              O {ovv.hubName} reúne conteúdos e serviços digitais da Scientific Dental para quem trabalha com os
              equipamentos e softwares J. Morita: orientação de uso, materiais de apoio e conexão com a equipe técnica.
            </p>
            <p>
              Clientes acessam os conteúdos dedicados pela Área do Cliente. Para saber se o seu equipamento está
              incluído, fale com o suporte.
            </p>
          </div>
          <div className="reveal reveal-delay-1 flex flex-col items-start gap-3 lg:col-span-5">
            <Button href="/area-do-cliente" variant="secondary" size="lg">
              Área do Cliente
              <ButtonArrow />
            </Button>
            <Button href="/suporte#chamado" variant="quiet" size="md">
              Falar com o suporte técnico
            </Button>
          </div>
        </div>
      </Section>

      <Section id="publicos" eyebrow="Conteúdos públicos" title="Materiais abertos" tone="osso">
        {/* Área que a equipe alimenta pelo CMS (fase de CMS a definir). Por ora aponta para as áreas existentes. */}
        <ul className="grid gap-4 sm:grid-cols-3">
          {[
            { href: "/downloads", title: "Downloads", text: "Folders, catálogos e manuais públicos." },
            { href: "/conteudo", title: "Conteúdo", text: "Artigos e casos clínicos." },
            { href: "/eventos", title: "Eventos e aulas", text: "Agenda de aulas abertas e congressos." },
          ].map((item, i) => (
            <li key={item.href}>
              <Link href={item.href} className={cn("card card-hover reveal flex h-full items-start gap-4 p-5", i > 0 && "reveal-delay-1")}>
                <SparkIcon size={18} className="mt-1 shrink-0 text-teal-escuro" />
                <span>
                  <span className="block font-semibold text-marca">{item.title}</span>
                  <span className="mt-1 block text-sm text-tecido">{item.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
