"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChatIcon, ChevronDownIcon, CloseIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { quoteWhatsappLink, whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/**
 * Assistente do site (briefing §6). Fluxo FIXO, sem IA e sem envio de dados:
 * boas-vindas → intenção (chamado, orçamento, dúvida) → nome → equipamento ou
 * assunto → (dúvida: respostas do FAQ) → passagem para o WhatsApp com todo o
 * contexto já escrito na mensagem. Funciona 24/7 porque não depende de
 * ninguém online; informa se há atendimento humano agora.
 *
 * Nada do que a pessoa digita sai do navegador até ela tocar no botão do
 * WhatsApp (o texto vai na própria mensagem pré-preenchida).
 */

type Faq = { q: string; a: string };
type Props = {
  products: Array<{ slug: string; name: string }>;
  generalFaq: Faq[];
  /** FAQ por produto (slug → perguntas); só grupos com itens */
  productFaq: Record<string, Faq[]>;
  hoursLabel: string;
};

type Intent = "chamado" | "orcamento" | "duvida";
type Step = "intent" | "name" | "subject" | "faq" | "resolved" | "handoff";

const INTENTS: Array<{ key: Intent; label: string }> = [
  { key: "chamado", label: "Abrir chamado técnico" },
  { key: "orcamento", label: "Solicitar orçamento" },
  { key: "duvida", label: "Tirar uma dúvida" },
];

const OTHER = "__outro";

/** Seg–qui 08:00–18:00, sex 08:00–17:30, horário de Brasília. */
export function isHumanOnline(now = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = get("weekday");
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  if (["Mon", "Tue", "Wed", "Thu"].includes(day)) return minutes >= 480 && minutes < 1080;
  if (day === "Fri") return minutes >= 480 && minutes < 1050;
  return false;
}

export function Assistant({ products, generalFaq, productFaq, hoursLabel }: Props) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("intent");
  const [intent, setIntent] = useState<Intent | null>(null);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [subjectSlug, setSubjectSlug] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");
  const [choice, setChoice] = useState("");
  const [other, setOther] = useState("");
  const [online, setOnline] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const panelId = useId();

  const reset = () => {
    setStep("intent");
    setIntent(null);
    setName("");
    setSubject("");
    setSubjectSlug(null);
    setDraftName("");
    setChoice("");
    setOther("");
  };

  const openPanel = () => {
    setOnline(isHumanOnline());
    setOpen(true);
  };
  const closePanel = () => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  // Escape fecha e devolve o foco ao botão que abriu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => launcherRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // A cada passo: rola o histórico até o fim e foca o primeiro controle novo.
  useEffect(() => {
    if (!open) return;
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
    panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, [open, step, choice]);

  const chooseIntent = (key: Intent) => {
    setIntent(key);
    setStep("name");
  };

  const submitName = (e: React.FormEvent) => {
    e.preventDefault();
    const value = draftName.trim();
    if (value.length < 2) return;
    setName(value);
    setStep("subject");
  };

  const submitSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const product = products.find((p) => p.slug === choice);
    const value = product ? product.name : other.trim();
    if (!value) return;
    setSubject(value);
    setSubjectSlug(product?.slug ?? null);
    setStep(intent === "duvida" ? "faq" : "handoff");
  };

  const handoffHref = (() => {
    const who = name ? `\nNome: ${name}` : "";
    if (intent === "chamado") return whatsappLink(`${whatsappMessages.support}${who}\nEquipamento: ${subject}`);
    if (intent === "orcamento") return quoteWhatsappLink(`${whatsappMessages.product(subject)}${who}`);
    return whatsappLink(`Olá, vim pelo site da Scientific Dental e tenho uma dúvida sobre ${subject}.${who}`);
  })();

  const faqForSubject = [...(subjectSlug ? productFaq[subjectSlug] ?? [] : []), ...generalFaq];
  const subjectQuestion =
    intent === "chamado"
      ? "Qual equipamento precisa de assistência?"
      : intent === "orcamento"
        ? "Qual equipamento ou produto você quer orçar?"
        : "Sobre qual equipamento ou assunto é a sua dúvida?";

  return (
    <>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={openPanel}
          aria-haspopup="dialog"
          aria-controls={panelId}
          aria-label="Abrir assistente: chamado técnico, orçamento ou dúvida"
          className="assistant-launcher group fixed bottom-[5.25rem] right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-marca text-radiopaco shadow-lift ring-2 ring-teal/0 transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-marca-claro hover:ring-teal/60 sm:bottom-[5.75rem] sm:right-7"
        >
          <ChatIcon size={22} />
          <span aria-hidden className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-marca bg-teal" />
        </button>
      )}

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="assistant-panel animate-fade-scale fixed inset-x-3 bottom-3 z-40 flex max-h-[min(38rem,calc(100svh-5.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-escala bg-radiopaco shadow-panel sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[23.5rem]"
        >
          <div className="surface-marca flex items-start justify-between gap-3 px-5 py-4">
            <div>
              <p id={titleId} className="text-base font-semibold text-radiopaco">
                Assistente Scientific Dental
              </p>
              <p className="mt-0.5 flex items-center gap-2 text-xs text-escala">
                <span aria-hidden className={cn("h-2 w-2 rounded-full", online ? "bg-teal" : "bg-salvia")} />
                {online ? "Equipe disponível agora no WhatsApp" : `Atendimento humano: ${hoursLabel}`}
              </p>
            </div>
            <button
              type="button"
              onClick={closePanel}
              className="-mr-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-radiopaco/80 transition-colors hover:bg-radiopaco/10 hover:text-radiopaco"
              aria-label="Fechar assistente"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto bg-osso px-4 py-4" aria-live="polite">
            <Bot>Olá! Sou o assistente da Scientific Dental. Como posso te ajudar hoje?</Bot>
            {intent && <User>{INTENTS.find((i) => i.key === intent)?.label}</User>}
            {intent && <Bot>Certo. Para encaminhar à pessoa certa, qual é o seu nome?</Bot>}
            {name && <User>{name}</User>}
            {name && <Bot>{subjectQuestion}</Bot>}
            {subject && <User>{subject}</User>}
            {(step === "faq" || step === "resolved" || (intent === "duvida" && step === "handoff")) && (
              <Bot>
                Veja se uma destas respostas ajuda:
                <ul className="mt-2 space-y-1.5">
                  {faqForSubject.slice(0, 5).map((f) => (
                    <li key={f.q}>
                      <details className="group rounded-md bg-osso px-3 py-2">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-2 text-sm font-medium text-marca marker:content-none">
                          {f.q}
                          <ChevronDownIcon size={15} className="mt-0.5 shrink-0 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="mt-1.5 text-sm text-tecido">{f.a}</p>
                      </details>
                    </li>
                  ))}
                </ul>
                <span className="mt-2 block">Resolveu?</span>
              </Bot>
            )}
            {step === "resolved" && <User>Resolveu, obrigado</User>}
            {step === "resolved" && <Bot>Que bom! Se precisar de mais alguma coisa, é só chamar.</Bot>}
            {intent === "duvida" && step === "handoff" && <User>Quero falar com uma pessoa</User>}
            {step === "handoff" && (
              <Bot>
                Pronto, {name.split(" ")[0]}. Toque no botão abaixo: a conversa abre no WhatsApp com o seu pedido já
                escrito.{" "}
                {online
                  ? "A equipe está disponível agora."
                  : `Estamos fora do horário de atendimento (${hoursLabel}); a equipe responde no próximo período.`}
              </Bot>
            )}
          </div>

          <div className="border-t border-escala bg-radiopaco p-4">
            {step === "intent" && (
              <div className="flex flex-col gap-2">
                {INTENTS.map((i, idx) => (
                  <button
                    key={i.key}
                    type="button"
                    data-autofocus={idx === 0 ? "" : undefined}
                    onClick={() => chooseIntent(i.key)}
                    className="rounded-md border border-marca/25 px-4 py-2.5 text-left text-sm font-medium text-marca transition-colors hover:border-teal hover:bg-teal-claro"
                  >
                    {i.label}
                  </button>
                ))}
              </div>
            )}

            {step === "name" && (
              <form onSubmit={submitName} className="flex gap-2">
                <label htmlFor={`${panelId}-name`} className="sr-only">
                  Seu nome
                </label>
                <input
                  id={`${panelId}-name`}
                  data-autofocus=""
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  autoComplete="name"
                  placeholder="Seu nome"
                  maxLength={80}
                  className="h-11 min-w-0 flex-1 rounded-md border border-tecido px-3 text-base focus:border-marca focus:shadow-focus focus:outline-none"
                />
                <SendButton disabled={draftName.trim().length < 2} />
              </form>
            )}

            {step === "subject" && (
              <form onSubmit={submitSubject} className="flex flex-col gap-2">
                <label htmlFor={`${panelId}-subject`} className="sr-only">
                  Equipamento ou assunto
                </label>
                <select
                  id={`${panelId}-subject`}
                  data-autofocus={choice === OTHER ? undefined : ""}
                  value={choice}
                  onChange={(e) => setChoice(e.target.value)}
                  className="h-11 w-full rounded-md border border-tecido bg-radiopaco px-3 text-base focus:border-marca focus:shadow-focus focus:outline-none"
                >
                  <option value="" disabled>
                    Escolha o equipamento
                  </option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                  <option value={OTHER}>Outro equipamento ou assunto</option>
                </select>
                <div className="flex gap-2">
                  {choice === OTHER && (
                    <>
                      <label htmlFor={`${panelId}-other`} className="sr-only">
                        Descreva o equipamento ou assunto
                      </label>
                      <input
                        id={`${panelId}-other`}
                        data-autofocus=""
                        value={other}
                        onChange={(e) => setOther(e.target.value)}
                        placeholder="Descreva em poucas palavras"
                        maxLength={120}
                        className="h-11 min-w-0 flex-1 rounded-md border border-tecido px-3 text-base focus:border-marca focus:shadow-focus focus:outline-none"
                      />
                    </>
                  )}
                  <SendButton
                    className={choice === OTHER ? undefined : "w-full"}
                    disabled={!choice || (choice === OTHER && !other.trim())}
                  />
                </div>
              </form>
            )}

            {step === "faq" && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-autofocus=""
                  onClick={() => setStep("resolved")}
                  className="rounded-md border border-marca/25 px-3 py-2.5 text-sm font-medium text-marca transition-colors hover:border-teal hover:bg-teal-claro"
                >
                  Resolveu, obrigado
                </button>
                <button
                  type="button"
                  onClick={() => setStep("handoff")}
                  className="rounded-md bg-marca px-3 py-2.5 text-sm font-medium text-radiopaco transition-colors hover:bg-marca-claro"
                >
                  Falar com uma pessoa
                </button>
              </div>
            )}

            {step === "handoff" && (
              <a
                href={handoffHref}
                target="_blank"
                rel="noopener"
                data-autofocus=""
                className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-4 text-sm font-semibold text-whatsapp-ink transition-[filter] hover:brightness-95"
              >
                <WhatsAppIcon size={19} />
                Continuar no WhatsApp
              </a>
            )}

            {step !== "intent" && (
              <button
                type="button"
                data-autofocus={step === "resolved" ? "" : undefined}
                onClick={reset}
                className="mt-3 text-xs font-medium text-tecido underline decoration-escala underline-offset-[0.2em] hover:text-marca"
              >
                Recomeçar
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Bot({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marca text-radiopaco">
        <ChatIcon size={14} />
      </span>
      <div className="max-w-[85%] rounded-xl rounded-bl-sm bg-radiopaco px-3.5 py-2.5 text-sm text-radiolucido shadow-soft">
        <span className="sr-only">Assistente: </span>
        {children}
      </div>
    </div>
  );
}

function User({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] rounded-xl rounded-br-sm bg-teal px-3.5 py-2.5 text-sm font-medium text-naval">
        <span className="sr-only">Você: </span>
        {children}
      </p>
    </div>
  );
}

function SendButton({ disabled, className }: { disabled: boolean; className?: string }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={cn(
        "h-11 shrink-0 rounded-md bg-marcador px-4 text-sm font-semibold text-marcador-ink transition-colors hover:bg-marcador-hover disabled:opacity-50",
        className,
      )}
    >
      Enviar
    </button>
  );
}
