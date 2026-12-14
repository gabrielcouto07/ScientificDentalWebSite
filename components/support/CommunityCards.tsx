import { Button, ButtonArrow } from "@/components/ui/Button";
import { UsersIcon, WhatsAppIcon } from "@/components/ui/Icons";
import type { SiteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/**
 * Comunidades de WhatsApp por especialidade (briefing §5.6.4).
 * url null = convite ainda não enviado pelo cliente: o botão abre uma
 * conversa no WhatsApp comercial pedindo a entrada na comunidade.
 */
export function CommunityCards({ communities, compact = false }: { communities: SiteConfig["communities"]; compact?: boolean }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {communities.map((c, i) => {
        const href = c.url ?? whatsappLink(whatsappMessages.community(c.name));
        return (
          <li
            key={c.slug}
            className={cn(
              "surface-marca on-dark reveal relative flex flex-col overflow-hidden rounded-2xl",
              compact ? "p-6" : "p-7 sm:p-8",
              i === 1 && "reveal-delay-1",
            )}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal text-naval">
              <UsersIcon size={21} />
            </span>
            <p className="mt-5 text-sm font-medium text-salvia">{c.audience}</p>
            <h3 className="mt-1.5 text-xl font-semibold text-radiopaco sm:text-2xl">{c.name}</h3>
            {!compact && <p className="mt-3 text-sm text-escala">{c.text}</p>}
            <div className="mt-auto pt-6">
              <Button href={href} variant="inverse-solid" size="md" target="_blank">
                <WhatsAppIcon size={17} className="text-sucesso" />
                {c.url ? "Entrar na comunidade" : "Pedir para participar"}
                <ButtonArrow />
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
