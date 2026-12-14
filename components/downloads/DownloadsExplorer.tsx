"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CloseIcon, DownloadIcon, FileIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export type DownloadType = "case" | "manual" | "folder" | "treinamento" | "software" | "institucional";

export type DownloadRow = {
  title: string;
  href: string;
  type: DownloadType;
  brand: string | null;
  product?: string;
  productName?: string;
  size?: string;
  format: string;
};

export const TYPE_LABEL: Record<DownloadType, string> = {
  case: "Casos clínicos",
  manual: "Manuais",
  folder: "Folders e catálogos",
  treinamento: "Treinamentos",
  software: "Software",
  institucional: "Institucional",
};
const TYPE_ORDER: DownloadType[] = ["case", "manual", "folder", "treinamento", "software", "institucional"];

type Props = {
  items: DownloadRow[];
  /** Equipamentos com material ou relevantes para filtrar (slug -> nome) */
  equipment: Array<{ slug: string; name: string }>;
  supportWhatsappHref: string;
};

/** Mesmo padrão do catálogo: a URL (?tipo=manual&equipamento=veraview-x800) é a fonte de verdade. */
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

function isType(v: string | null): v is DownloadType {
  return TYPE_ORDER.includes(v as DownloadType);
}

function write(tipo: string, equipamento: string) {
  const q = new URLSearchParams();
  if (tipo !== "all") q.set("tipo", tipo);
  if (equipamento !== "all") q.set("equipamento", equipamento);
  const qs = q.toString();
  window.history.pushState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  listeners.forEach((l) => l());
}

export function DownloadsExplorer({ items, equipment, supportWhatsappHref }: Props) {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const q = new URLSearchParams(search);
  const tipoParam = q.get("tipo");
  const tipo = isType(tipoParam) ? tipoParam : "all";
  const equipParam = q.get("equipamento");
  const equip = equipParam && equipment.some((e) => e.slug === equipParam) ? equipParam : "all";
  const filtering = tipo !== "all" || equip !== "all";

  const visible = items.filter((d) => (tipo === "all" || d.type === tipo) && (equip === "all" || d.product === equip));
  const typeCount = (t: DownloadType) => items.filter((d) => d.type === t && (equip === "all" || d.product === equip)).length;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <div className="card space-y-6 p-5 lg:sticky lg:top-24">
          <FilterGroup label="Tipo de material">
            <Option active={tipo === "all"} onClick={() => write("all", equip)}>
              Todos
            </Option>
            {TYPE_ORDER.map((t) => (
              <Option key={t} active={tipo === t} count={typeCount(t)} onClick={() => write(tipo === t ? "all" : t, equip)}>
                {TYPE_LABEL[t]}
              </Option>
            ))}
          </FilterGroup>
          <div>
            <label htmlFor="dl-equip" className="text-xs font-medium text-tecido">
              Equipamento
            </label>
            <select
              id="dl-equip"
              value={equip}
              onChange={(e) => write(tipo, e.target.value)}
              className="mt-2 h-11 w-full rounded-md border border-escala bg-radiopaco px-3 text-sm text-marca focus:border-marca focus:outline-none focus:shadow-focus"
            >
              <option value="all">Todos os equipamentos</option>
              {equipment.map((e) => (
                <option key={e.slug} value={e.slug}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          {filtering && (
            <button type="button" onClick={() => write("all", "all")} className="link inline-flex items-center gap-1 text-sm text-marca">
              <CloseIcon size={14} />
              Limpar filtros
            </button>
          )}
        </div>
      </aside>

      <div className="lg:col-span-8" aria-live="polite">
        <p className="font-mono text-xs text-tecido">
          {visible.length} {visible.length === 1 ? "material" : "materiais"}
        </p>
        {visible.length === 0 ? (
          <div className="card mt-4 p-8 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-claro text-teal-escuro">
              <FileIcon size={22} />
            </span>
            <p className="mt-4 text-lg font-semibold text-marca">Materiais em preparação</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-tecido">
              Ainda não publicamos {tipo !== "all" ? TYPE_LABEL[tipo].toLowerCase() : "materiais"} para este filtro. Fale com o
              suporte e enviamos o arquivo que você precisa.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={supportWhatsappHref} variant="secondary" target="_blank">
                <WhatsAppIcon size={18} className="text-sucesso" />
                Pedir ao suporte
              </Button>
              {filtering && (
                <Button variant="quiet" onClick={() => write("all", "all")}>
                  Ver todos os materiais
                </Button>
              )}
            </div>
          </div>
        ) : (
          <ul className="mt-4 grid gap-3">
            {visible.map((d) => (
              <li key={d.href} className="card card-hover flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                    <FileIcon size={20} />
                  </span>
                  <span>
                    <span className="block font-semibold text-marca">{d.title}</span>
                    <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-tecido">
                      <span>{TYPE_LABEL[d.type]}</span>
                      {d.productName && d.product && (
                        <Link href={`/produtos/${d.product}`} className="link">
                          {d.productName}
                        </Link>
                      )}
                      {d.brand && <span>{d.brand}</span>}
                      <span className="font-mono">
                        {d.format}
                        {d.size ? ` · ${d.size}` : ""}
                      </span>
                    </span>
                  </span>
                </div>
                <Button href={d.href} variant="secondary" size="sm" download className="shrink-0 self-start sm:self-center">
                  <DownloadIcon size={16} />
                  Baixar
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="text-xs font-medium text-tecido">{label}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Option({ active, count, onClick, children }: { active: boolean; count?: number; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors",
        active ? "border-marca bg-marca text-radiopaco" : "border-escala bg-radiopaco text-marca hover:border-marca hover:bg-marca-tint",
      )}
    >
      {children}
      {count !== undefined && <span className={cn("font-mono text-xs", active ? "text-radiopaco/70" : "text-tecido")}>{count}</span>}
    </button>
  );
}
