"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export type CompareCell = { value: string; mono: boolean; pending: boolean };
export type CompareRow = { label: string; cells: Record<string, CompareCell> };
export type CompareGroup = { title: string; rows: CompareRow[] };
export type CompareModel = {
  slug: string;
  name: string;
  tagline: string;
  image: { src: string; alt: string };
};

type Props = {
  models: CompareModel[];
  groups: CompareGroup[];
  /** slug -> link de WhatsApp já montado no servidor para cada combinação possível */
  whatsappHrefs: Record<string, string>;
};

/**
 * Comparativo lado a lado. A URL guarda a seleção (?m=veraview-x800,3d-accuitomo-170),
 * então o link é compartilhável. Mesmo padrão do CatalogExplorer: a query string é
 * lida como store externa com snapshot vazio no servidor, e o HTML estático traz
 * os três modelos (o padrão).
 */
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("popstate", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("popstate", cb);
  };
}
const getSearch = () => window.location.search;
const getServerSearch = () => "";

function readSelection(search: string, all: string[]): string[] {
  const wanted = (new URLSearchParams(search).get("m") ?? "").split(",").filter((s) => all.includes(s));
  const unique = Array.from(new Set(wanted));
  if (unique.length >= 2) return unique.slice(0, 3);
  // 0 ou 1 modelo na URL (ex.: link vindo da página do produto): mostra os três, com o pedido primeiro.
  return [...unique, ...all.filter((s) => !unique.includes(s))];
}

function writeSelection(selection: string[], all: string[]) {
  const ordered = all.filter((s) => selection.includes(s));
  const qs = ordered.length === all.length ? "" : `?m=${ordered.join(",")}`;
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs}`);
  listeners.forEach((l) => l());
}

export function CompareTable({ models, groups, whatsappHrefs }: Props) {
  const all = models.map((m) => m.slug);
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const selection = readSelection(search, all);
  const shown = selection.map((slug) => models.find((m) => m.slug === slug)!).filter(Boolean);
  const key = all.filter((s) => selection.includes(s)).join(",");

  const toggle = (slug: string) => {
    const on = selection.includes(slug);
    if (on && selection.length <= 2) return;
    writeSelection(on ? selection.filter((s) => s !== slug) : [...selection, slug], all);
  };

  return (
    <div>
      <fieldset className="card p-4 sm:p-5">
        <legend className="sr-only">Modelos no comparativo</legend>
        <p className="text-sm font-medium text-marca">Escolha dois ou três tomógrafos</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {models.map((m) => {
            const on = selection.includes(m.slug);
            const locked = on && selection.length <= 2;
            return (
              <button
                key={m.slug}
                type="button"
                aria-pressed={on}
                aria-disabled={locked}
                title={locked ? "O comparativo precisa de pelo menos dois modelos" : undefined}
                onClick={() => toggle(m.slug)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                  on
                    ? "border-marca bg-marca text-radiopaco"
                    : "border-escala bg-radiopaco text-marca hover:border-marca hover:bg-marca-tint",
                  locked && "cursor-not-allowed",
                )}
              >
                {on && <CheckIcon size={15} />}
                {m.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="no-scrollbar mt-6 overflow-x-auto rounded-xl border border-escala bg-radiopaco shadow-soft">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">Comparativo de especificações técnicas: {shown.map((m) => m.name).join(", ")}</caption>
          <thead>
            <tr className="border-b border-escala align-bottom">
              <th scope="col" className="sticky left-0 z-10 w-44 bg-radiopaco p-4 text-xs font-medium text-tecido sm:w-56">
                Especificação
              </th>
              {shown.map((m) => (
                <th key={m.slug} scope="col" className="min-w-52 p-4 align-bottom">
                  <div className="relative mx-auto aspect-square w-24 overflow-hidden rounded-md bg-osso sm:w-28">
                    {/* eslint-disable-next-line @next/next/no-img-element -- miniatura pequena; variantes já existem no manifesto */}
                    <img src={m.image.src} alt={m.image.alt} className="absolute inset-0 h-full w-full object-contain p-2" loading="lazy" />
                  </div>
                  <Link href={`/produtos/${m.slug}`} className="mt-3 block text-base font-semibold text-marca hover:underline">
                    {m.name}
                  </Link>
                  <span className="mt-1 block text-xs font-normal text-tecido">{m.tagline}</span>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.title}>
              <tr className="bg-osso">
                <th
                  scope="colgroup"
                  colSpan={shown.length + 1}
                  className="sticky left-0 px-4 py-2.5 text-xs font-semibold text-marca"
                >
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="border-t border-escala/70">
                  <th scope="row" className="sticky left-0 z-10 bg-radiopaco p-4 text-xs font-medium text-tecido">
                    {r.label}
                  </th>
                  {shown.map((m) => {
                    const c = r.cells[m.slug];
                    return (
                      <td
                        key={m.slug}
                        className={cn(
                          "p-4 align-top",
                          c?.pending ? "text-tecido italic" : "text-radiolucido",
                          c?.mono && !c.pending && "font-mono",
                        )}
                      >
                        {c?.value ?? "Sob consulta"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-3 text-xs text-tecido">
        Role a tabela para o lado no celular. &ldquo;Sob consulta&rdquo; indica dado que a equipe confirma na proposta, a partir da
        ficha técnica oficial J. Morita.
      </p>

      <div className="card mt-10 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-xl font-semibold text-marca">Ficou em dúvida entre {shown.length === 2 ? "os dois" : "os três"}?</p>
          <p className="mt-1 text-sm text-tecido">
            Um especialista da Scientific Dental indica o modelo certo para o perfil de exames do seu centro.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={whatsappHrefs[key] ?? whatsappHrefs[all.join(",")]} variant="secondary" size="lg" target="_blank">
            <WhatsAppIcon size={18} className="text-sucesso" />
            Conversar com um especialista
          </Button>
          <Button href="/orcamento?categoria=imagem-3d" size="lg">
            Solicitar orçamento
            <ButtonArrow />
          </Button>
        </div>
      </div>
    </div>
  );
}
