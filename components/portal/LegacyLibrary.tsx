"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, ArrowUpRightIcon, BookIcon, CloseIcon, PlayIcon, SearchIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { LegacyItem, LegacyTopic } from "./legacy-types";
import styles from "./portal.module.css";

type Kind = "all" | LegacyItem["kind"];
const pageSize = 12;
const types: { id: Kind; label: string }[] = [
  { id: "all", label: "Tudo" },
  { id: "video", label: "Vídeos" },
  { id: "guide", label: "Materiais" },
];

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

export function LegacyLibrary({ items, topics }: { items: LegacyItem[]; topics: LegacyTopic[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [kind, setKind] = useState<Kind>("all");
  const [limit, setLimit] = useState(pageSize);
  const [selected, setSelected] = useState<LegacyItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const labels = Object.fromEntries(topics.map(({ id, label }) => [id, label]));

  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const matches = items.filter((item) => {
    if ((topic && !item.topics.includes(topic)) || (kind !== "all" && item.kind !== kind)) return false;
    if (!words.length) return true;
    const parts = [item.title, ...item.topics.map((id) => labels[id])];
    if (item.kind === "guide") parts.push(item.summary, ...item.sections.flatMap(({ title, text }) => [title, text]));
    const searchable = normalize(parts.join(" "));
    return words.every((word) => searchable.includes(word));
  });

  function selectTopic(value: string) {
    setTopic(value);
    setLimit(pageSize);
  }

  return (
    <div className="grid gap-6 pt-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8 lg:pt-8">
      <aside aria-label="Filtros por assunto" className="hidden min-w-0 lg:block">
        <h2 className="mb-3 text-base font-semibold">Explore por tema</h2>
        <ul className="grid gap-1">
          {[{ id: "", label: "Todos os temas" }, ...topics.filter((entry) => !entry.region)].map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                aria-pressed={entry.id === topic}
                onClick={() => selectTopic(entry.id)}
                className={cn(
                  "min-h-10 w-full cursor-pointer rounded-sm border px-3 py-2 text-left text-sm font-medium",
                  entry.id === topic
                    ? "border-marca bg-marca text-radiopaco"
                    : "border-transparent text-marca hover:border-tecido hover:bg-marca-tint",
                )}
              >
                {entry.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <label htmlFor="legacy-region" className="block text-sm font-medium">Vídeos por região</label>
          <select
            id="legacy-region"
            value={topics.some((entry) => entry.region && entry.id === topic) ? topic : ""}
            onChange={(event) => selectTopic(event.target.value)}
            className="mt-1.5 min-h-10 w-full max-w-60 rounded-sm border border-tecido bg-radiopaco px-2.5 text-sm"
          >
            <option value="">Todas as regiões</option>
            {topics.filter((entry) => entry.region).map((entry) => (
              <option key={entry.id} value={entry.id}>{entry.label}</option>
            ))}
          </select>
        </div>
      </aside>

      <section aria-label="Resultados da biblioteca" className="min-w-0">
        <div className="relative">
          <label htmlFor="legacy-search" className="sr-only">Buscar na biblioteca</label>
          <SearchIcon size={19} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-teal-escuro" />
          <input
            id="legacy-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(pageSize);
            }}
            placeholder="Buscar por clínica, profissional ou assunto"
            className="min-h-13 w-full rounded-md border border-tecido bg-radiopaco pr-4 pl-11 text-sm placeholder:text-tecido focus-visible:outline-marca"
          />
        </div>
        <div className="mt-3 lg:hidden">
          <label htmlFor="legacy-topic-mobile" className="sr-only">Filtrar por tema ou região</label>
          <select
            id="legacy-topic-mobile"
            value={topic}
            onChange={(event) => selectTopic(event.target.value)}
            className="min-h-11 w-full rounded-sm border border-tecido bg-radiopaco px-3 text-sm"
          >
            <option value="">Todos os temas e regiões</option>
            <optgroup label="Temas">
              {topics.filter((entry) => !entry.region).map((entry) => (
                <option key={entry.id} value={entry.id}>{entry.label}</option>
              ))}
            </optgroup>
            <optgroup label="Vídeos por região">
              {topics.filter((entry) => entry.region).map((entry) => (
                <option key={entry.id} value={entry.id}>{entry.label}</option>
              ))}
            </optgroup>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-escala pb-4">
          <div role="group" aria-label="Tipo de conteúdo" className="flex flex-wrap gap-1">
            {types.map(({ id, label }) => (
              <button
                type="button"
                key={id}
                aria-pressed={kind === id}
                onClick={() => {
                  setKind(id);
                  setLimit(pageSize);
                }}
                className={cn(
                  "min-h-10 cursor-pointer rounded-sm px-3 py-2 text-sm font-medium",
                  kind === id ? "bg-teal-claro text-teal-escuro" : "text-marca hover:bg-marca-tint",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm text-tecido">
            {matches.length} {matches.length === 1 ? "resultado" : "resultados"}
          </p>
        </div>
        {matches.length === 0 ? (
          <div className="py-10">
            <h2 className="text-xl">Nenhum conteúdo encontrado</h2>
            <p className="mt-2 text-sm text-tecido">Tente outro termo ou limpe os filtros para voltar ao acervo completo.</p>
            <Button
              variant="secondary" className="mt-4"
              onClick={() => {
                setQuery("");
                setKind("all");
                selectTopic("");
              }}
            >
              Limpar filtros
            </Button>
          </div>
        ) : (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {matches.slice(0, limit).map((item) => (
              <li key={item.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    dialog.current?.showModal();
                  }}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-escala bg-radiopaco text-left hover:border-teal-escuro"
                >
                  {item.kind === "video" && (
                    <span className="relative isolate flex aspect-video w-full items-center justify-center overflow-hidden bg-naval">
                      {/* A miniatura é solicitada após autenticação, direto ao provedor do vídeo. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`}
                        alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"
                        width={480} height={360}
                        className="absolute inset-0 -z-10 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
                      />
                      <span className="flex size-11 items-center justify-center rounded-full bg-naval/90 text-radiopaco group-hover:bg-naval">
                        <PlayIcon size={20} />
                      </span>
                    </span>
                  )}
                  <span className="flex w-full flex-1 flex-col p-4">
                    <span className="flex items-center gap-2 text-xs font-semibold text-teal-escuro">
                      {item.kind === "guide" && <BookIcon size={16} />}
                      {labels[item.topics[0]]}
                    </span>
                    <span className="mt-1.5 line-clamp-3 text-base leading-snug font-semibold text-marca">{item.title}</span>
                    {item.kind === "guide" && (
                      <>
                        <span className="mt-2 grow text-sm text-tecido">{item.summary}</span>
                        <span className="mt-4 inline-flex items-center gap-2 self-start text-sm font-medium text-teal-escuro">
                          Ler material <ArrowRightIcon size={16} />
                        </span>
                      </>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {limit < matches.length && (
          <div className="mt-6 flex justify-center">
            <Button variant="secondary" onClick={() => setLimit(limit + pageSize)}>
              Mostrar mais conteúdos
            </Button>
          </div>
        )}
      </section>
      <dialog
        ref={dialog}
        className={styles.entryDialog}
        aria-labelledby="legacy-entry-title"
        onClose={() => setSelected(null)}
      >
        <div className="flex items-start justify-between gap-3 px-5 py-4 sm:px-7">
          <div>
            <p className="mb-1 text-xs font-semibold text-teal-escuro">
              {selected?.topics.map((id) => labels[id]).join(" · ")}
            </p>
            <h2 id="legacy-entry-title" className="text-xl">{selected?.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md bg-osso hover:bg-marca-tint"
            aria-label="Fechar conteúdo"
          >
            <CloseIcon size={20} />
          </button>
        </div>
        {selected?.kind === "video" && (
          <>
            <iframe
              className="aspect-video w-full bg-naval"
              src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1`}
              title={selected.title}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="px-5 py-4 sm:px-7">
              <a
                className="link inline-flex items-center gap-1 text-sm"
                href={`https://www.youtube.com/watch?v=${selected.id}`}
                target="_blank" rel="noreferrer"
              >
                Abrir no YouTube <ArrowUpRightIcon size={15} />
              </a>
            </div>
          </>
        )}
        {selected?.kind === "guide" && (
          <div className="border-t border-escala px-5 pt-5 pb-6 sm:px-7">
            {selected.sections.map(({ title, text }) => (
              <section key={title} className="mb-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-tecido">{text}</p>
              </section>
            ))}
            {selected.links && (
              <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-escala pt-4 text-sm">
                {selected.links.map(({ href, label }) => (
                  <li key={href}>
                    {href.startsWith("/") ? (
                      <Link href={href} className="link">{label}</Link>
                    ) : (
                      <a href={href} className="link inline-flex items-center gap-1" target="_blank" rel="noreferrer">
                        {label} <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
