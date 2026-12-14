import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Subseções do Suporte (briefing §5.6): Técnico (com OneVolumeViewer),
 * Comercial, Recursos Humanos e Marketing/comunidades. Faixa horizontal
 * rolável no celular, logo abaixo do cabeçalho da página.
 */
export const SUPPORT_SECTIONS = [
  { href: "/suporte", label: "Suporte técnico" },
  { href: "/suporte/onevolumeviewer", label: "OneVolumeViewer" },
  { href: "/suporte/comercial", label: "Comercial" },
  { href: "/trabalhe-conosco", label: "Recursos humanos" },
  { href: "/suporte/comunidades", label: "Marketing e comunidades" },
] as const;

export function SupportNav({ current }: { current: (typeof SUPPORT_SECTIONS)[number]["href"] }) {
  return (
    <nav aria-label="Seções do suporte" className="border-b border-escala bg-radiopaco">
      <Container>
        <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-2">
          {SUPPORT_SECTIONS.map((s) => {
            const active = s.href === current;
            return (
              <li key={s.href} className="shrink-0">
                <Link
                  href={s.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center whitespace-nowrap rounded-md px-3.5 text-sm font-medium transition-colors",
                    active ? "bg-marca text-radiopaco" : "text-tecido hover:bg-osso hover:text-marca",
                  )}
                >
                  {s.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
