import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { COMPARABLE_SLUGS } from "@/components/product/compare-config";
import { CompareTable, type CompareCell, type CompareGroup, type CompareModel } from "@/components/product/CompareTable";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getProduct, type Product } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { quoteWhatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Comparar tomógrafos: Veraview X800, Veraviewepocs 3D R100 e 3D Accuitomo 170",
  description:
    "Compare lado a lado as especificações dos tomógrafos CBCT J. Morita vendidos e atendidos pela Scientific Dental: voxel, campos de visão, configurações e mais.",
  path: "/produtos/comparar",
});

const PENDING: CompareCell = { value: "Sob consulta", mono: false, pending: true };
const HIDDEN_LABELS = new Set(["Nome comercial"]);

/** Linhas derivadas dos FOVs declarados no produto (quando existem). */
function fovRows(products: Product[]): CompareGroup {
  const cell = (p: Product, fn: (p: Product) => string): CompareCell =>
    p.fovs.length ? { value: fn(p), mono: true, pending: false } : PENDING;
  const row = (label: string, fn: (p: Product) => string) => ({
    label,
    cells: Object.fromEntries(products.map((p) => [p.slug, cell(p, fn)])),
  });
  return {
    title: "Campos de visão (FOV)",
    rows: [
      row("FOV disponíveis", (p) => `${p.fovs.length}`),
      row("Menor voxel", (p) => `${Math.min(...p.fovs.map((f) => f.voxel))} µm`),
      row("Menor FOV", (p) => {
        const f = [...p.fovs].sort((a, b) => a.diameter * a.height - b.diameter * b.height)[0];
        return `Ø${f.diameter} × H${f.height} mm`;
      }),
      row("Maior FOV", (p) => {
        const f = [...p.fovs].sort((a, b) => b.diameter * b.height - a.diameter * a.height)[0];
        return `Ø${f.diameter} × H${f.height} mm`;
      }),
      row("Rotação", (p) => Array.from(new Set(p.fovs.flatMap((f) => f.modes))).sort().map((m) => `${m}°`).join(" e ")),
    ],
  };
}

/**
 * Alinha as fichas técnicas por grupo e rótulo, na ordem em que aparecem
 * (o X800, mais completo, dá a ordem). Rótulo ausente num modelo = "Sob consulta".
 */
function specRows(products: Product[]): CompareGroup[] {
  const groups: Array<{ title: string; labels: string[] }> = [];
  for (const p of products) {
    for (const g of p.specGroups) {
      let target = groups.find((x) => x.title === g.title);
      if (!target) groups.push((target = { title: g.title, labels: [] }));
      for (const item of g.items) {
        if (!HIDDEN_LABELS.has(item.label) && !target.labels.includes(item.label)) target.labels.push(item.label);
      }
    }
  }
  return groups
    .map((g) => ({
      title: g.title,
      rows: g.labels.map((label) => ({
        label,
        cells: Object.fromEntries(
          products.map((p) => {
            const item = p.specGroups.find((x) => x.title === g.title)?.items.find((i) => i.label === label);
            const pending = !item || /^sob consulta$/i.test(item.value.trim());
            return [p.slug, item && !pending ? { value: item.value, mono: item.mono, pending: false } : PENDING];
          }),
        ),
      })),
    }))
    .filter((g) => g.rows.length > 0);
}

function combos(list: string[]): string[][] {
  const out: string[][] = [list];
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) out.push([list[i], list[j]]);
  return out;
}

export default function CompararPage() {
  const products = COMPARABLE_SLUGS.map((slug) => getProduct(slug)).filter((p): p is Product => Boolean(p));
  const models: CompareModel[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    image: { src: p.image.variants?.jpg[0]?.src ?? p.image.src, alt: p.image.alt },
  }));
  const [general, ...rest] = specRows(products);
  const groups = [general, fovRows(products), ...rest].filter(Boolean);
  const names = Object.fromEntries(products.map((p) => [p.slug, p.name]));
  const whatsappHrefs = Object.fromEntries(
    combos(products.map((p) => p.slug)).map((c) => [c.join(","), quoteWhatsappLink(whatsappMessages.compare(c.map((s) => names[s])))]),
  );

  return (
    <main id="conteudo" className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Produtos", path: "/produtos" },
          { name: "Imagem 3D e panorâmica", path: "/produtos/imagem-3d" },
          { name: "Comparar tomógrafos", path: "/produtos/comparar" },
        ])}
      />
      <PageHero
        compact
        breadcrumb={
          <Breadcrumb
            items={[
              { name: "Produtos", href: "/produtos" },
              { name: "Imagem 3D e panorâmica", href: "/produtos/imagem-3d" },
              { name: "Comparar tomógrafos" },
            ]}
          />
        }
        eyebrow="Comparativo"
        title="Comparar tomógrafos"
        lead="Veraview X800, Veraviewepocs 3D R100 e 3D Accuitomo 170 lado a lado. Escolha dois ou três modelos e veja as especificações técnicas na mesma linha."
      />
      <Container className="py-10 sm:py-14">
        <CompareTable models={models} groups={groups} whatsappHrefs={whatsappHrefs} />
      </Container>
    </main>
  );
}
