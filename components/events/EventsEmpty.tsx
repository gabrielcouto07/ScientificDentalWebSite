import { Button } from "@/components/ui/Button";
import { ArrowUpRightIcon, CalendarIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/**
 * Estado vazio da agenda. Nunca inventamos evento: enquanto o time não
 * publica a agenda, a pessoa pode pedir para receber as datas.
 */
export function EventsEmpty({ instagram, className, compact = false }: { instagram?: string; className?: string; compact?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-dashed border-escala bg-radiopaco",
        compact ? "p-6 sm:p-8" : "p-8 sm:p-12",
        className,
      )}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-claro text-teal-escuro">
            <CalendarIcon size={22} />
          </span>
          <div>
            <p className="text-xl font-semibold text-marca">Agenda em atualização</p>
            <p className="mt-1.5 max-w-xl text-tecido">
              Congressos, aulas abertas e Morita Day em que a Scientific Dental estará presente entram aqui assim que
              forem confirmados. Quer receber as datas em primeira mão?
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:items-end">
          <Button href={whatsappLink(whatsappMessages.events)} variant="secondary" target="_blank">
            <WhatsAppIcon size={17} className="text-sucesso" />
            Receber a agenda
          </Button>
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 text-sm text-tecido">
              Acompanhar no Instagram
              <ArrowUpRightIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
