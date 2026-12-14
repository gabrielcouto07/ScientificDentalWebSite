import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { DownloadsExplorer, type DownloadRow } from "@/components/downloads/DownloadsExplorer";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LockIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { getAllDownloads, getProducts } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Downloads: catálogos, manuais, casos clínicos e treinamentos",
  description:
    "Área centralizada de downloads da Scientific Dental: catálogos, folders, manuais e materiais de treinamento dos equipamentos J. Morita e Carestream.",
  path: "/downloads",
});

/**
 * Downloads centralizados (briefing v2 §5.7). Junta os materiais avulsos de
 * content/downloads.json com os downloads declarados em cada produto. Os
 * filtros rodam no cliente; o HTML estático traz a lista inteira.
 */
export default function DownloadsPage() {
  const items: DownloadRow[] = getAllDownloads();
  const equipment = getProducts()
    .filter((p) => p.brand === "J. Morita" || items.some((d) => d.product === p.slug))
    .map((p) => ({ slug: p.slug, name: p.name }));

  return (
    <main id="conteudo" className="flex-1">
      <JsonLd data={breadcrumbJsonLd([{ name: "Downloads", path: "/downloads" }])} />
      <PageHero
        compact
        eyebrow="Materiais"
        title="Downloads"
        lead="Catálogos, folders, manuais, casos clínicos e treinamentos em um só lugar, sem precisar abrir cada produto. Filtre por tipo de material e por equipamento."
      />
      <Container className="py-10 sm:py-14">
        <DownloadsExplorer items={items} equipment={equipment} supportWhatsappHref={whatsappLink(whatsappMessages.support)} />

        <div className="card reveal mt-12 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-marca text-radiopaco">
              <LockIcon size={20} />
            </span>
            <div>
              <p className="text-lg font-semibold text-marca">Materiais restritos ficam na Área do Cliente</p>
              <p className="mt-1 max-w-xl text-sm text-tecido">
                Manuais técnicos completos, firmware, drivers e aulas do Legacy SD são liberados para clientes com
                equipamento Scientific Dental, com acesso individual.
              </p>
            </div>
          </div>
          <Button href="/area-do-cliente" variant="secondary" size="lg" className="shrink-0">
            Ir para a Área do Cliente
            <ButtonArrow />
          </Button>
        </div>
      </Container>
    </main>
  );
}
