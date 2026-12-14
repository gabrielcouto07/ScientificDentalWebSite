import Link from "next/link";
import { ChevronDownIcon } from "@/components/ui/Icons";
import type { FaqGroup } from "@/lib/content";

/**
 * FAQ por equipamento (briefing §5.6.1). Disclosure nativo (<details>):
 * funciona sem JavaScript e é anunciado corretamente por leitores de tela.
 *
 * Itens com `verificar: true` no JSON ainda precisam de validação da
 * coordenação de assistência. Não recebem marca visível de propósito:
 * a lista de pendências está em docs/PENDENCIAS-CLIENTE.md.
 */
export function FaqList({ groups }: { groups: FaqGroup[] }) {
  const [general, ...equipment] = groups;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {general && (
        <div className="lg:col-span-5">
          <h3 className="text-xl font-semibold">{general.title}</h3>
          <ul className="mt-4 divide-y divide-escala border-y border-escala">
            {general.items.map((item) => (
              <li key={item.q}>
                <details className="group py-1">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 font-medium text-marca marker:content-none">
                    {item.q}
                    <ChevronDownIcon size={18} className="mt-0.5 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="pb-4 text-sm text-tecido">{item.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="lg:col-span-7">
        <h3 className="text-xl font-semibold">Por equipamento</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {equipment.map((group) => (
            <li key={group.key} className="card">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-semibold text-marca marker:content-none">
                  <span className="flex flex-col">
                    {group.title}
                    <span className="text-xs font-normal text-tecido">
                      {group.items.length ? `${group.items.length} perguntas` : "Em preparação"}
                    </span>
                  </span>
                  <ChevronDownIcon size={18} className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="border-t border-escala px-4 pb-4 pt-3 text-sm">
                  {group.items.length ? (
                    <dl className="space-y-3">
                      {group.items.map((item) => (
                        <div key={item.q}>
                          <dt className="font-medium text-marca">{item.q}</dt>
                          <dd className="mt-1 text-tecido">{item.a}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="text-tecido">
                      Perguntas deste equipamento em preparação.{" "}
                      <Link href="/suporte#chamado" className="link text-marca">
                        Fale com o suporte
                      </Link>{" "}
                      enquanto isso.
                    </p>
                  )}
                  {group.product && (
                    <Link href={`/produtos/${group.product}`} className="link mt-3 inline-block text-xs text-tecido">
                      Ver página do produto
                    </Link>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
