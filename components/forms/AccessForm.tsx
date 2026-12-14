"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { ConsentField, Honeypot, TextField } from "./Field";

const initial: LeadState = { status: "idle" };

const PROFILES = [
  { value: "Cliente", label: "Cliente", hint: "Clínica ou centro que usa o equipamento" },
  { value: "Técnico", label: "Técnico", hint: "Profissional técnico ou de TI que dá suporte ao equipamento" },
];

/** Máscara 00.000.000/0000-00. A validação dos dígitos verificadores fica no servidor (lib/lead-schema.ts). */
export function maskCnpj(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

/**
 * Pedido de acesso à Área do Cliente (Especificação Funcional §10).
 * Não cria conta nem faz login: registra o pedido para aprovação manual da
 * Scientific Dental (cadastro com CNPJ). A validação do nº de série depende de
 * uma base de séries vendidas ainda não definida (Dimensionamento §6.2).
 */
export function AccessForm({ whatsappHref, className }: { whatsappHref: string; className?: string }) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<string, string>>({ profile: "Cliente" });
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
        <p className="mt-5 text-xl font-semibold text-marca">Pedido de acesso registrado</p>
        <p className="mt-2 text-tecido">
          Protocolo <span className="font-mono text-marca">{state.id}</span>. A equipe da Scientific Dental confere os dados da
          empresa e do equipamento e envia as instruções de acesso para o e-mail informado.
        </p>
        <a href={whatsappHref} className="link mt-5 inline-flex items-center gap-2 text-marca" target="_blank" rel="noopener">
          <WhatsAppIcon size={18} className="text-sucesso" />
          Dúvidas sobre o acesso? Fale pelo WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form ref={formRef} onReset={(event) => event.preventDefault()} action={action} className={cn("card p-6 sm:p-8", className)} noValidate>
      <input type="hidden" name="kind" value="acesso" />
      <input type="hidden" name="sourcePath" value="/area-do-cliente" />
      <Honeypot id="acesso-website" />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="acesso-name" name="name" {...fieldValue("name")} label="Nome completo" autoComplete="name" error={errors.name} />
        <TextField
          id="acesso-phone"
          name="phone"
          {...fieldValue("phone")}
          label="Telefone ou WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(31) 99999-9999"
          error={errors.phone}
        />
        <div className="sm:col-span-2">
          <TextField id="acesso-email" name="email" {...fieldValue("email")} label="E-mail" type="email" autoComplete="email" error={errors.email} />
        </div>
        <TextField
          id="acesso-company"
          name="company"
          {...fieldValue("company")}
          label="Empresa ou clínica"
          autoComplete="organization"
          error={errors.company}
        />
        <TextField
          id="acesso-cnpj"
          name="cnpj"
          {...fieldValue("cnpj", maskCnpj)}
          label="CNPJ"
          inputMode="numeric"
          placeholder="00.000.000/0000-00"
          error={errors.cnpj}
        />
        <div className="sm:col-span-2">
          <TextField
            id="acesso-serial"
            name="serial"
            {...fieldValue("serial")}
            label="Número de série do equipamento"
            optional
            hint="Na etiqueta do aparelho. Ajuda a liberar os conteúdos do seu equipamento."
            error={errors.serial}
          />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-marca">Perfil de acesso</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {PROFILES.map((p) => (
              <label
                key={p.value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors",
                  values.profile === p.value ? "border-marca bg-marca-tint" : "border-escala hover:border-tecido",
                )}
              >
                <input
                  type="radio"
                  name="profile"
                  value={p.value}
                  checked={values.profile === p.value}
                  onChange={() => setValues((prev) => ({ ...prev, profile: p.value }))}
                  className="mt-1 h-4 w-4 accent-marca"
                />
                <span>
                  <span className="block text-sm font-semibold text-marca">{p.label}</span>
                  <span className="block text-xs text-tecido">{p.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="mt-5">
        <ConsentField
          id="acesso-consent"
          purpose="avaliar o meu pedido de acesso à Área do Cliente"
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
          {pending ? "Enviando…" : "Solicitar acesso"}
          {!pending && <ButtonArrow />}
        </Button>
        <a href={whatsappHref} className="link inline-flex items-center gap-2 text-sm" target="_blank" rel="noopener">
          <WhatsAppIcon size={16} className="text-sucesso" />
          Ajuda pelo WhatsApp
        </a>
      </div>
    </form>
  );
}
