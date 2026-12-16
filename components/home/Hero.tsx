import type { CSSProperties } from "react";
import Link from "next/link";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, PackageIcon, ShieldCheckIcon, TruckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Picture } from "@/components/ui/Picture";
import { WaveLines } from "@/components/ui/WaveLines";
import { AnniversarySeal } from "@/components/site/AnniversarySeal";
import type { SiteConfig } from "@/lib/content";
import { withDimensions } from "@/lib/content";

/**
 * Imagem do hero: o equipamento, recortado em fundo transparente para ficar de
 * pé no palco claro (foto de produto nunca vai em painel escuro). Gerada por
 * scripts/build-hero-machine.mjs. Servida como <picture> estático (AVIF/WebP
 * pré-codificados) para o LCP não depender do otimizador de imagens.
 */
const HERO_IMAGE = withDimensions({
  src: "/images/hero/veraview-x800-recorte.webp",
  alt: "Tomógrafo Veraview X800 da J. Morita em perspectiva: coluna, braço em C com fonte e detector, apoio de cabeça e painel de toque",
  width: 840,
  height: 972,
});

const TRUST = [
  { icon: ShieldCheckIcon, text: "Técnicos próprios treinados pela fabricante" },
  { icon: PackageIcon, text: "Peças originais em estoque no Brasil" },
  { icon: TruckIcon, text: "Cobertura nacional em três territórios" },
];

/**
 * Hero em duas colunas: afirmação central à esquerda, o Veraview X800
 * num palco claro à direita. O fundo tem um gradiente leve e uma grade de pontos
 * que desvanece; os blocos entram com uma animação curta e escalonada.
 */
export function Hero({ whatsappHref, anniversary }: { whatsappHref: string; anniversary: SiteConfig["anniversary"] }) {
  return (
    <section aria-labelledby="hero-title" className="surface-hero relative overflow-hidden">
      <div aria-hidden className="grid-dots pointer-events-none absolute inset-x-0 top-0 h-[38rem] opacity-70" />
      <WaveLines className="absolute -right-24 top-0 h-full w-[70rem] max-w-none opacity-70 sm:-right-10" />
      <Container className="relative grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-28">
        <div className="lg:col-span-6">
          <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-escala bg-radiopaco/80 py-1.5 pl-2 pr-4 text-sm font-medium text-marca shadow-soft backdrop-blur">
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-sucesso/15">
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-sucesso" aria-hidden />
            </span>
            Empresa indicada pela J. Morita no Brasil
          </p>
          <h1
            id="hero-title"
            className="animate-rise mt-6 text-[2.5rem] leading-[1.05] sm:text-5xl 2xl:text-6xl"
            style={{ animationDelay: "60ms" }}
          >
            Venda e assistência técnica{" "}
            <span className="relative inline-block whitespace-nowrap">
              oficial
              <svg
                aria-hidden
                focusable={false}
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2 w-full overflow-visible sm:-bottom-1.5"
              >
                <path
                  d="M1 0V8M1 4H99M99 0V8"
                  fill="none"
                  stroke="var(--color-marcador)"
                  strokeWidth={1.75}
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="square"
                />
              </svg>
            </span>{" "}
            J. Morita e Carestream no Brasil
          </h1>
          <p className="animate-rise prose-measure mt-6 text-lg text-tecido sm:text-xl" style={{ animationDelay: "120ms" }}>
            A J. Morita encerrou a operação própria no país e indica a Scientific Dental para venda, peças e suporte
            de raios X e endodontia. Tomógrafos com voxel de 80 µm, técnicos próprios e cobertura nacional para
            centros de radiologia.
          </p>
          <div className="animate-rise mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "180ms" }}>
            <Button href="/orcamento" size="lg">
              Solicitar orçamento
              <ButtonArrow />
            </Button>
            <Button href={whatsappHref} variant="secondary" size="lg" target="_blank">
              <WhatsAppIcon size={18} className="text-sucesso" />
              Falar com um especialista
            </Button>
          </div>
          <ul className="animate-rise mt-10 grid gap-3 text-sm text-tecido sm:grid-cols-3 sm:gap-6" style={{ animationDelay: "240ms" }}>
            {TRUST.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                  <Icon size={15} />
                </span>
                <span className="leading-snug">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <MachineStage anniversary={anniversary} />
        </div>
      </Container>
    </section>
  );
}

/**
 * Palco do equipamento: painel Osso com luz Teal; a máquina sai pelo topo do
 * painel e a coluna termina atrás da faixa Naval. O volume em Teal entre fonte
 * e detector marca onde o exame acontece (ilustrativo, não está em escala).
 */
function MachineStage({ anniversary }: { anniversary: SiteConfig["anniversary"] }) {
  return (
    <div className="animate-rise relative mx-auto max-w-[36rem] pt-4 sm:pt-6 lg:max-w-none" style={{ animationDelay: "160ms" }}>
      <div className="relative flow-root rounded-xl shadow-lift">
        <div aria-hidden className="surface-stage absolute inset-0 overflow-hidden rounded-xl ring-1 ring-escala">
          <WaveLines lines={22} className="absolute -bottom-10 -right-40 h-full w-[46rem] max-w-none -scale-x-100 opacity-45" />
        </div>

        {/* Margem negativa: só a coluna ultrapassa o topo; o braço branco fica dentro, sobre o tom do painel */}
        <div className="relative -mt-[4%] ml-[4%] w-[86%]">
          <Picture
            image={HERO_IMAGE}
            priority
            sizes="(min-width: 1280px) 490px, (min-width: 1024px) 38vw, (min-width: 640px) 495px, 80vw"
            className="block h-auto w-full drop-shadow-[0_22px_26px_rgb(20_21_46/0.2)]"
          />
          <ScanVolume />
        </div>

        <AnniversarySeal
          anniversary={anniversary}
          size={96}
          className="absolute -right-3 -top-9 hidden drop-shadow-[0_10px_24px_rgb(20_21_46/0.3)] sm:block lg:-right-5"
        />

        {/* Ficha flutuante: dado real, na área livre ao lado da coluna */}
        <div className="card absolute bottom-[5.5rem] right-4 p-3.5 sm:right-6 sm:w-56 sm:p-4">
          <p className="font-mono text-2xl font-medium text-marca sm:text-3xl">80 µm</p>
          <p className="mt-1 text-xs leading-snug text-tecido">
            Voxel mínimo
            <span className="max-sm:sr-only"> do Veraview X800, o menor da categoria para diagnóstico endodôntico.</span>
          </p>
        </div>

        <Link
          href="/produtos/veraview-x800"
          className="on-dark group relative flex min-h-14 items-center justify-between gap-4 rounded-b-xl bg-marca px-5 py-3.5 text-radiopaco transition-colors hover:bg-marca-claro focus-visible:-outline-offset-4"
        >
          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5">
            <span className="font-semibold">Veraview X800</span>
            <span className="text-sm text-escala">Panorâmica, cefalométrica e CBCT</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium">
            <span>
              Ver<span className="max-sm:sr-only"> equipamento</span>
            </span>
            <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}

/** Volume de exame entre fonte e detector, nas coordenadas da foto (840 × 972). */
function ScanVolume() {
  const total = 1200;
  const draw = {
    pathLength: total,
    strokeDasharray: total,
    style: { "--draw-length": total, animationDelay: "500ms" } as CSSProperties,
    className: "animate-draw",
  };
  return (
    <>
      <svg aria-hidden focusable={false} viewBox="0 0 840 972" className="pointer-events-none absolute inset-0 h-full w-full">
        <path
          d="M503 268a80 17 0 0 1 160 0V400a80 17 0 0 1 -160 0Z"
          fill="var(--color-teal)"
          fillOpacity={0.12}
          className="animate-fade"
          style={{ animationDelay: "900ms" }}
        />
        <g fill="none" stroke="var(--color-teal)" strokeWidth={1.5} strokeLinecap="round">
          <path d="M503 268a80 17 0 0 1 160 0a80 17 0 0 1 -160 0" vectorEffect="non-scaling-stroke" {...draw} />
          <path d="M503 268V400a80 17 0 0 0 160 0V268" vectorEffect="non-scaling-stroke" {...draw} />
          <path d="M663 400L700 470H832" vectorEffect="non-scaling-stroke" {...draw} className="animate-draw max-sm:hidden" />
        </g>
      </svg>
      <p className="absolute -right-[8%] max-sm:hidden top-[49.5%] whitespace-nowrap text-xs font-medium text-marca">11 campos de visão</p>
    </>
  );
}
