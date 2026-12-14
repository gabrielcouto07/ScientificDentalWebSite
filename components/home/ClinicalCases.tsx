import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/content/ArticleCard";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import type { Article, ContentImage } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Cases clínicos em destaque (briefing §5.1). Duas camadas de prova:
 * imagens reais de exames (painéis escuros, como no negatoscópio, com a
 * legenda técnica em Mono) e os casos clínicos publicados.
 *
 * As imagens vêm da página do Veraview X800 (clinicalImages), onde já têm
 * legenda e texto alternativo validados. VERIFICAR: substituir por exames de
 * clientes brasileiros, com autorização, quando o time enviar.
 */
export function ClinicalCases({
  images,
  cases,
  productHref,
  productName,
}: {
  images: ContentImage[];
  cases: Article[];
  productHref: string;
  productName: string;
}) {
  return (
    <Section
      id="cases"
      tone="osso"
      eyebrow="Cases clínicos"
      title="Cases clínicos em destaque"
      lead="Imagens de exames reais e casos que mostram o que a alta resolução muda no diagnóstico."
      aside={
        <Link href="/conteudo" className="inline-flex items-center gap-1.5 text-sm font-medium text-marca hover:underline">
          Todos os casos e artigos
          <ArrowRightIcon size={16} />
        </Link>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src} className={cn("reveal", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
            <Link href={productHref} className="viewer group block overflow-hidden rounded-xl shadow-soft">
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="font-mono text-xs text-escala">{img.caption}</span>
                <span className="shrink-0 text-xs text-radiopaco/70">{productName}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {cases.length > 0 && (
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {cases.map((a, i) => (
            <li key={a.slug} className={cn("reveal", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
