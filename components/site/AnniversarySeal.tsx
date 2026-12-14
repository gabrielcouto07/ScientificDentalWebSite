import type { SiteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

type Props = {
  anniversary: SiteConfig["anniversary"];
  /** light = selo Naval preenchido (sobre fundo claro); dark = selo vazado, linhas claras (sobre Naval) */
  tone?: "light" | "dark";
  /** Diâmetro em px */
  size?: number;
  className?: string;
};

/**
 * Selo comemorativo de aniversário (briefing §5.1: banner da home e rodapé).
 * Desenhado em SVG, dentro da paleta do brandbook: Naval, Teal e branco.
 * O número vem de site.anniversary (marco comemorativo fixo, não calculado):
 * o selo celebra "20 anos" mesmo que a contagem pelo ano corrente já seja outra.
 *
 * O texto circular usa textLength para fechar a volta exata em qualquer fonte.
 */
export function AnniversarySeal({ anniversary, tone = "light", size = 112, className }: Props) {
  const dark = tone === "dark";
  const arcId = `seal-arc-${tone}`;
  const ring = "#2c9296";
  const fill = dark ? "transparent" : "#14152e";
  const ink = "#ffffff";
  const sub = dark ? "#bfc1b7" : "#d3d3d3";
  const circular = `SCIENTIFIC DENTAL · DESDE ${anniversary.since} · `;
  const [number, ...rest] = anniversary.label.split(" ");
  const unit = rest.join(" ");

  return (
    <svg
      role="img"
      aria-label={`Selo ${anniversary.label} de Scientific Dental, desde ${anniversary.since}`}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={cn("shrink-0 select-none font-sans", className)}
    >
      <defs>
        <path id={arcId} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill={fill} stroke={dark ? "rgb(255 255 255 / 0.35)" : "none"} strokeWidth={1} />
      <circle cx="60" cy="60" r="54" fill="none" stroke={ring} strokeWidth={1.5} />
      <circle cx="60" cy="60" r="36" fill="none" stroke={ring} strokeWidth={1} strokeDasharray="2 3" />
      <text fill={sub} fontSize="8.4" fontWeight={600} letterSpacing="1">
        <textPath href={`#${arcId}`} textLength={280} lengthAdjust="spacing">
          {circular}
        </textPath>
      </text>
      <text x="60" y="64" textAnchor="middle" fill={ink} fontSize="30" fontWeight={700} letterSpacing="-1">
        {number}
      </text>
      <text x="60" y="78" textAnchor="middle" fill={ring} fontSize="10" fontWeight={600} letterSpacing="1.5">
        {unit.toUpperCase()}
      </text>
    </svg>
  );
}
