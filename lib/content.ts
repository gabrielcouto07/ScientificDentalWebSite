import "server-only";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import siteJson from "@/content/site.json";
import categoriesJson from "@/content/categories.json";
import articlesJson from "@/content/articles.json";
import eventsJson from "@/content/events.json";
import downloadsJson from "@/content/downloads.json";
import faqJson from "@/content/faq.json";

/**
 * Camada de conteúdo.
 *
 * Fase 1: arquivos JSON em /content. Todos os componentes falam só com estas
 * funções, então trocar por um CMS (Sanity, Payload) depois é reescrever este
 * arquivo, sem tocar em componente nenhum.
 *
 * Tudo passa por schemas zod: um JSON quebrado falha no build, não em produção.
 */

const variantSchema = z.object({ src: z.string(), w: z.number().int().positive() });

const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  /** Opcionais no JSON: preenchidos a partir de public/images/manifest.json */
  width: z.number().int().positive().default(1200),
  height: z.number().int().positive().default(900),
  caption: z.string().optional(),
  /** Variantes estáticas pré-codificadas (geradas por scripts/process-images.mjs) */
  variants: z
    .object({
      avif: z.array(variantSchema).default([]),
      webp: z.array(variantSchema).default([]),
      jpg: z.array(variantSchema).default([]),
    })
    .optional(),
});

export type ImageVariants = NonNullable<z.infer<typeof imageSchema>["variants"]>;

const specSchema = z.object({
  label: z.string(),
  value: z.string(),
  /** Valores numéricos com unidade são renderizados em Plex Mono */
  mono: z.boolean().default(true),
});

const specGroupSchema = z.object({
  title: z.string(),
  items: z.array(specSchema),
});

const fovSchema = z.object({
  /** Diâmetro em mm; para o R100 (Reuleaux) usa 100 e shape "reuleaux" */
  diameter: z.number(),
  height: z.number(),
  shape: z.enum(["cylinder", "reuleaux"]).default("cylinder"),
  voxel: z.number(),
  modes: z.array(z.enum(["180", "360"])),
  models: z.array(z.string()),
  indication: z.string(),
});

const sectionSchema = z.object({
  title: z.string(),
  paragraphs: z.array(z.string()).default([]),
  bullets: z.array(z.string()).default([]),
  verificar: z.array(z.string()).default([]),
});

const downloadSchema = z.object({
  label: z.string(),
  href: z.string(),
  size: z.string().optional(),
  type: z.string().default("PDF"),
});

export const productSchema = z.object({
  slug: z.string(),
  name: z.string(),
  brand: z.string().nullable().default(null),
  model: z.string().optional(),
  category: z.string(),
  tagline: z.string(),
  summary: z.string(),
  image: imageSchema,
  gallery: z.array(imageSchema).default([]),
  clinicalImages: z.array(imageSchema).default([]),
  highlights: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  specGroups: z.array(specGroupSchema).default([]),
  fovs: z.array(fovSchema).default([]),
  sections: z.array(sectionSchema).default([]),
  downloads: z.array(downloadSchema).default([]),
  related: z.array(z.string()).default([]),
  anvisa: z.string().optional(),
  price: z.literal("sob-consulta").default("sob-consulta"),
  order: z.number().default(100),
  verificar: z.array(z.string()).default([]),
});

export const categorySchema = z.object({
  slug: z.string(),
  name: z.string(),
  shortName: z.string(),
  description: z.string(),
  specLine: z.string(),
  order: z.number(),
  flagship: z.array(z.string()).default([]),
  /** Agrupamento do briefing (§5.4): Imagem (J. Morita) x Consumíveis (Carestream). Ver components/product/category-groups.ts */
  group: z.enum(["imagem", "consumiveis"]).optional(),
});

export const articleSchema = z.object({
  slug: z.string(),
  type: z.enum(["caso", "artigo"]),
  title: z.string(),
  excerpt: z.string(),
  archiveNote: z.string(),
  date: z.string(),
  lang: z.enum(["pt-BR", "en"]).default("pt-BR"),
  source: z.string().optional(),
  verificar: z.array(z.string()).default([]),
});

export const siteSchema = z.object({
  name: z.string(),
  legalName: z.string(),
  url: z.string().url(),
  locale: z.string(),
  description: z.string(),
  address: z.object({
    street: z.string(),
    district: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string(),
    mapsUrl: z.string(),
  }),
  phones: z.record(z.string(), z.object({ display: z.string(), tel: z.string() })),
  whatsapp: z.object({ display: z.string(), e164: z.string() }),
  /** WhatsApp da pessoa responsável por orçamentos (produto, /orcamento, CTAs de proposta). */
  whatsappQuote: z.object({ display: z.string(), e164: z.string() }),
  emails: z.record(z.string(), z.string()),
  hours: z.array(z.object({ days: z.string(), time: z.string() })),
  foundedYear: z.number(),
  dentalSinceYear: z.number(),
  social: z.record(z.string(), z.string()),
  brands: z.array(z.string()),
  moritaNotice: z.object({
    quote: z.string(),
    summary: z.string(),
    sourceLabel: z.string(),
    sourceUrl: z.string(),
  }),
  territories: z.array(z.object({ name: z.string(), states: z.array(z.string()) })),
  team: z.object({ technicians: z.number(), radiologists: z.number() }),
  legacy: z.object({ name: z.string(), url: z.string(), action: z.string(), entry: z.string() }),
  supportCopy: z.object({ response: z.string(), parts: z.string(), requestLead: z.string() }),
  /** Selo comemorativo (briefing §5.1): home, rodapé. */
  anniversary: z.object({ years: z.number(), label: z.string(), since: z.number(), caption: z.string() }),
  mission: z.object({ mission: z.string(), vision: z.string(), values: z.array(z.string()) }),
  awards: z.array(
    z.object({
      title: z.string(),
      issuer: z.string(),
      year: z.number().nullable(),
      highlight: z.boolean().default(false),
      description: z.string(),
      image: z.string().nullable().default(null),
    }),
  ),
  /** Linha do tempo. `verificar: true` = marco ainda não confirmado pelo cliente (exibido com aviso discreto). */
  timeline: z.array(z.object({ year: z.number().nullable(), title: z.string(), text: z.string(), verificar: z.boolean().default(false) })),
  services: z.array(z.object({ key: z.string(), title: z.string(), text: z.string() })),
  /** Comunidades de WhatsApp. url null = link ainda não enviado; o botão abre conversa no WhatsApp comercial. */
  communities: z.array(z.object({ slug: z.string(), name: z.string(), audience: z.string(), text: z.string(), url: z.string().nullable() })),
  oneVolumeViewer: z.object({ name: z.string(), downloadUrl: z.string().nullable(), summary: z.string(), hubName: z.string() }),
  portal: z.object({ name: z.string(), programs: z.array(z.string()), status: z.enum(["em-implantacao", "ativo"]) }),
  verificar: z.array(z.string()).default([]),
});

/** Eventos (congressos, aulas abertas, Morita Day). Datas em ISO (AAAA-MM-DD). */
export const eventSchema = z.object({
  slug: z.string(),
  title: z.string(),
  type: z.enum(["congresso", "aula", "morita-day", "feira", "webinar", "outro"]),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  city: z.string(),
  venue: z.string().optional(),
  description: z.string().optional(),
  url: z.string().url().optional(),
  urlLabel: z.string().default("Inscrição e informações"),
});

/** Materiais avulsos (não ligados a um produto). Os downloads dos produtos entram automaticamente. */
export const downloadItemSchema = z.object({
  title: z.string(),
  href: z.string(),
  type: z.enum(["case", "manual", "folder", "treinamento", "software", "institucional"]),
  brand: z.string().nullable().default(null),
  /** slug do produto relacionado, quando houver */
  product: z.string().optional(),
  size: z.string().optional(),
  format: z.string().default("PDF"),
});

export const faqGroupSchema = z.object({
  key: z.string(),
  title: z.string(),
  /** slug do produto, quando o grupo for de um equipamento */
  product: z.string().optional(),
  items: z.array(z.object({ q: z.string(), a: z.string(), verificar: z.boolean().default(false) })).default([]),
});

export type Product = z.infer<typeof productSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Article = z.infer<typeof articleSchema>;
export type SiteConfig = z.infer<typeof siteSchema>;
export type Fov = z.infer<typeof fovSchema>;
export type SpecGroup = z.infer<typeof specGroupSchema>;
export type ContentImage = z.infer<typeof imageSchema>;
export type SiteEvent = z.infer<typeof eventSchema>;
export type DownloadItem = z.infer<typeof downloadItemSchema>;
export type FaqGroup = z.infer<typeof faqGroupSchema>;

const CONTENT_DIR = path.join(process.cwd(), "content");

type Manifest = Record<string, { width: number; height: number; variants?: ImageVariants }>;
let manifestCache: Manifest | null = null;

/** Dimensões geradas por scripts/process-images.mjs; evita digitar largura/altura nos JSON. */
function loadManifest(): Manifest {
  if (manifestCache) return manifestCache;
  try {
    manifestCache = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "public", "images", "manifest.json"), "utf8"),
    ) as Manifest;
  } catch {
    manifestCache = {};
  }
  return manifestCache;
}

export function withDimensions<T extends { src: string; width: number; height: number; variants?: ImageVariants }>(
  img: T,
): T {
  const key = img.src.replace(/^\/images\//, "").replace(/\.[a-z]+$/i, "");
  const m = loadManifest()[key];
  return m ? { ...img, width: m.width, height: m.height, variants: m.variants ?? img.variants } : img;
}

let productCache: Product[] | null = null;

function loadProducts(): Product[] {
  if (productCache) return productCache;
  const dir = path.join(CONTENT_DIR, "products");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  const products = files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    const parsed = productSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error(`Produto inválido em content/products/${file}: ${parsed.error.message}`);
    }
    const p = parsed.data;
    return {
      ...p,
      image: withDimensions(p.image),
      gallery: p.gallery.map(withDimensions),
      clinicalImages: p.clinicalImages.map(withDimensions),
    };
  });
  products.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "pt-BR"));
  productCache = products;
  return products;
}

export function getSite(): SiteConfig {
  return siteSchema.parse(siteJson);
}

export function getCategories(): Category[] {
  return z.array(categorySchema).parse(categoriesJson).sort((a, b) => a.order - b.order);
}

export function getCategory(slug: string): Category | undefined {
  return getCategories().find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  return loadProducts();
}

export function getProduct(slug: string): Product | undefined {
  return loadProducts().find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return loadProducts().filter((p) => p.category === categorySlug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const explicit = product.related
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p));
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const sameCategory = getProductsByCategory(product.category).filter(
    (p) => p.slug !== product.slug && !explicit.some((e) => e.slug === p.slug),
  );
  return [...explicit, ...sameCategory].slice(0, limit);
}

export function getArticles(): Article[] {
  return z
    .array(articleSchema)
    .parse(articlesJson)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function getLatestArticles(limit = 3): Article[] {
  return getArticles().slice(0, limit);
}

/** Resolve "/produtos/[slug]": categoria tem prioridade sobre produto. */
export function resolveProductRoute(
  slug: string,
): { kind: "category"; category: Category } | { kind: "product"; product: Product } | null {
  const category = getCategory(slug);
  if (category) return { kind: "category", category };
  const product = getProduct(slug);
  if (product) return { kind: "product", product };
  return null;
}

/* ---------- Eventos ---------- */

export function getEvents(): SiteEvent[] {
  return z.array(eventSchema).parse(eventsJson).sort((a, b) => (a.startDate < b.startDate ? -1 : 1));
}

/** Eventos que ainda não terminaram, na data de hoje (fuso de Brasília). */
export function getUpcomingEvents(limit?: number, today = new Date()): SiteEvent[] {
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(today);
  const upcoming = getEvents().filter((e) => (e.endDate ?? e.startDate) >= iso);
  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

/* ---------- Downloads ---------- */

export type DownloadEntry = DownloadItem & { productName?: string };

/**
 * Área centralizada de downloads: materiais avulsos (content/downloads.json)
 * + downloads declarados em cada produto, sem duplicar o mesmo arquivo.
 */
export function getAllDownloads(): DownloadEntry[] {
  const extras = z.array(downloadItemSchema).parse(downloadsJson);
  const seen = new Set(extras.map((d) => d.href));
  const fromProducts: DownloadEntry[] = [];
  for (const p of loadProducts()) {
    for (const d of p.downloads) {
      if (seen.has(d.href)) continue;
      seen.add(d.href);
      const lower = d.label.toLowerCase();
      const type: DownloadItem["type"] = lower.includes("manual")
        ? "manual"
        : lower.includes("caso") || lower.includes("case")
          ? "case"
          : lower.includes("treinamento")
            ? "treinamento"
            : "folder";
      fromProducts.push({ title: d.label, href: d.href, type, brand: p.brand, product: p.slug, productName: p.name, size: d.size, format: d.type });
    }
  }
  const named = extras.map((d) => ({ ...d, productName: d.product ? getProduct(d.product)?.name : undefined }));
  return [...named, ...fromProducts];
}

/* ---------- FAQ ---------- */

export function getFaq(): FaqGroup[] {
  return z.array(faqGroupSchema).parse(faqJson);
}
