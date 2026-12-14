import { cn } from "@/lib/utils";

/**
 * Grafismo de marca (Brandbook V1): feixe de linhas finas que se torce e se
 * estreita, como uma fita. Gerado por interpolação entre duas curvas de Bézier
 * que se cruzam num ponto de "estreitamento"; cada linha é um passo da
 * interpolação. É decorativo: aria-hidden, sem interação, atrás do conteúdo.
 *
 * tone="dark"  → linhas claras (sobre Azul Naval: rodapé, faixas escuras)
 * tone="light" → linhas em Naval/Cinza (sobre fundo claro: heros)
 */
type Props = {
  tone?: "light" | "dark";
  /** Quantidade de linhas do feixe */
  lines?: number;
  className?: string;
};

type Pt = [number, number];
// Curvas-guia (viewBox 1200 × 800). Mesmo nº de pontos nas duas.
const A: Pt[] = [[60, -20], [220, 180], [180, 420], [560, 520], [860, 600], [1000, 640], [1240, 840]];
const B: Pt[] = [[360, -20], [300, 260], [420, 360], [560, 520], [700, 700], [1120, 560], [1240, 700]];

function lerp(a: Pt, b: Pt, t: number): string {
  return `${(a[0] + (b[0] - a[0]) * t).toFixed(1)} ${(a[1] + (b[1] - a[1]) * t).toFixed(1)}`;
}

function pathAt(t: number): string {
  const p = A.map((a, i) => lerp(a, B[i], t));
  return `M${p[0]} C${p[1]} ${p[2]} ${p[3]} C${p[4]} ${p[5]} ${p[6]}`;
}

export function WaveLines({ tone = "light", lines = 34, className }: Props) {
  const id = `wl-${tone}`;
  const [from, to] = tone === "dark" ? ["#ffffff", "#bfc1b7"] : ["#14152e", "#494748"];
  return (
    <svg
      aria-hidden
      focusable={false}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} stopOpacity={tone === "dark" ? 0.55 : 0.32} />
          <stop offset="55%" stopColor={to} stopOpacity={tone === "dark" ? 0.4 : 0.26} />
          <stop offset="100%" stopColor={to} stopOpacity={0.12} />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth={1} vectorEffect="non-scaling-stroke">
        {Array.from({ length: lines }, (_, i) => (
          <path key={i} d={pathAt(i / (lines - 1))} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
