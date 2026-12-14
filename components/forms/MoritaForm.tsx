"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { ConsentField, Honeypot, TextField } from "./Field";

const initial: LeadState = { status: "idle" };

/** Sugestões do campo de especialidade (o campo aceita texto livre). */
const SPECIALTIES = [
  "Endodontia",
  "Implantodontia",
  "Ortodontia",
  "Periodontia",
  "Cirurgia bucomaxilofacial",
  "Clínica geral",
  "Harmonização orofacial",
];

/** Máscara 00000-000, aplicada enquanto a pessoa digita. */
export function maskCep(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

/**
 * "Encontre um Morita perto de você" (briefing §5.8). Captação de lead:
 * a lista de clínicas com tecnologia Morita NUNCA é exibida no site. A pessoa
 * deixa os dados e recebe a lista depois, por WhatsApp ou e-mail, enviada pela
 * equipe. O lead segue o mesmo caminho dos demais (lib/leads.ts → CRM/e-mail).
 */
export function MoritaForm({ whatsappHref, className }: { whatsappHref: string; className?: string }) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const fieldValue = (name: string, transform?: (v: string) => string) => ({
    value: values[name] ?? "",
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      setValues((previous) => ({ ...previous, [name]: transform ? transform(event.target.value) : event.target.value })),
  });
  useEffect(() => {
    if (state.status === "error") formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};

  if (state.status === "success") {
    return (
      <div className={cn("card p-6 sm:p-8", className)} role="status" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sucesso/15 text-sucesso">
          <CheckIcon size={24} />
        </span>
        <p className="mt-5 text-xl font-semibold text-marca">Pedido recebido</p>
        <p className="mt-2 text-tecido">
          Protocolo <span className="font-mono text-marca">{state.id}</span>. Você receberá em breve a lista de clínicas com
          tecnologia Morita perto do CEP informado, pelo WhatsApp ou pelo e-mail que você deixou.
        </p>
        <a href={whatsappHref} className="link mt-5 inline-flex items-center gap-2 text-marca" target="_blank" rel="noopener">
          <WhatsAppIcon size={18} className="text-sucesso" />
          Prefere falar agora pelo WhatsApp?
        </a>
      </div>
    );
  }

  return (
    <form ref={formRef} onReset={(event) => event.preventDefault()} action={action} className={cn("card p-6 sm:p-8", className)} noValidate>
      <input type="hidden" name="kind" value="morita" />
      <input type="hidden" name="sourcePath" value="/encontre-um-morita" />
      <Honeypot id="morita-website" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextField id="morita-name" name="name" {...fieldValue("name")} label="Nome completo" autoComplete="name" error={errors.name} />
        </div>
        <TextField
          id="morita-phone"
          name="phone"
          {...fieldValue("phone")}
          label="Telefone ou WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(31) 99999-9999"
          error={errors.phone}
        />
        <TextField id="morita-email" name="email" {...fieldValue("email")} label="E-mail" type="email" autoComplete="email" error={errors.email} />
        <TextField
          id="morita-cep"
          name="cep"
          {...fieldValue("cep", maskCep)}
          label="CEP"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="00000-000"
          hint="Usamos o CEP para indicar as clínicas mais próximas."
          error={errors.cep}
        />
        <TextField
          id="morita-specialty"
          name="specialty"
          {...fieldValue("specialty")}
          label="Especialidade ou interesse"
          list="morita-specialty-options"
          optional
          hint="Ex.: endodontia, implantodontia."
          error={errors.specialty}
        />
        <datalist id="morita-specialty-options">
          {SPECIALTIES.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </div>
      <div className="mt-5">
        <ConsentField
          id="morita-consent"
          purpose="enviar a lista de clínicas e entrar em contato sobre o meu pedido"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          error={errors.consent}
        />
      </div>
      {state.status === "error" && (
        <p role="alert" className="mt-4 rounded-md bg-erro-tint px-3.5 py-2.5 text-sm text-erro">
          {state.message}
        </p>
      )}
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={pending} aria-busy={pending}>
          {pending ? "Enviando…" : "Receber a lista"}
          {!pending && <ButtonArrow />}
        </Button>
        <a href={whatsappHref} className="link inline-flex items-center gap-2 text-sm" target="_blank" rel="noopener">
          <WhatsAppIcon size={16} className="text-sucesso" />
          Ou peça pelo WhatsApp
        </a>
      </div>
    </form>
  );
}
