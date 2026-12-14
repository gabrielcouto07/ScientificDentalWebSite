import type { Metadata } from "next";
import { CategoryPlate } from "@/components/home/CategoryPlate";
import { ClinicalCases } from "@/components/home/ClinicalCases";
import { CommunitiesCta } from "@/components/home/CommunitiesCta";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { LatestContent } from "@/components/home/LatestContent";
import { LegacyTeaser } from "@/components/home/LegacyTeaser";
import { MoritaNotice } from "@/components/home/MoritaNotice";
import { SupportSection } from "@/components/home/SupportSection";
import { TrustBand } from "@/components/home/TrustBand";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { getArticles, getCategories, getProduct, getProducts, getSite, getUpcomingEvents } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { quoteWhatsappLink, whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/** Recalcula "próximos eventos" uma vez por dia, sem depender de novo deploy. */
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Scientific Dental | Venda e assistência técnica oficial J. Morita e Carestream no Brasil",
  description:
    "Distribuidora indicada pela J. Morita para vendas e assistência técnica no Brasil. Tomógrafos CBCT Veraview X800, panorâmicos, endodontia, filmes Carestream e suporte com técnicos próprios.",
  path: "/",
  image: { url: "/images/products/veraview-x800-perspectiva.jpg", width: 1400, height: 1050, alt: "Veraview X800" },
});

/**
 * Ordem da home: afirmação (hero + selo 20 anos) → prova (comunicado Morita +
 * marcas que representamos) → diferenciais e números → oferta (catálogo) →
 * suporte → prova clínica (cases em destaque) → agenda (próximos eventos) →
 * comunidades → conversão suave (Legacy) → artigos → pedido final.
 */
export default function HomePage() {
  const site = getSite();
  const categories = getCategories();
  const products = getProducts();
  const productsBySlug = Object.fromEntries(products.map((p) => [p.slug, p]));
  const whatsappHref = whatsappLink(whatsappMessages.default);
  const articles = getArticles();
  const x800 = getProduct("veraview-x800");
  // Três painéis que contam a história: detalhe 80 µm, arcada (R100) e panorâmica.
  const caseImages = (x800?.clinicalImages ?? []).filter((img) =>
    ["x800-axial-80um", "x800-r100-arcada", "x800-panoramica"].some((key) => img.src.includes(key)),
  );

  return (
    <main id="conteudo" className="flex-1">
      <Hero whatsappHref={whatsappHref} anniversary={site.anniversary} />
      <MoritaNotice notice={site.moritaNotice} brands={site.brands} />
      <TrustBand site={site} />
      <CategoryPlate
        categories={categories}
        productsBySlug={productsBySlug}
        images={{
          "imagem-3d": {
            src: "/images/products/veraview-x800-perspectiva.jpg",
            alt: "Veraview X800 em perspectiva",
          },
        }}
      />
      <SupportSection site={site} />
      <ClinicalCases
        images={caseImages}
        cases={articles.filter((a) => a.type === "caso").slice(0, 3)}
        productHref="/produtos/veraview-x800"
        productName={x800?.name ?? "Veraview X800"}
      />
      <UpcomingEvents events={getUpcomingEvents(3)} instagram={site.social.instagram} />
      <CommunitiesCta communities={site.communities} />
      <LegacyTeaser site={site} whatsappHref={whatsappLink(whatsappMessages.legacy)} />
      <LatestContent articles={articles.filter((a) => a.type === "artigo").slice(0, 3)} />
      <CtaBand site={site} whatsappHref={quoteWhatsappLink(whatsappMessages.quoteRequest)} />
    </main>
  );
}
