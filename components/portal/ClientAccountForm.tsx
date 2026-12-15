"use client";

import { useActionState, useState } from "react";
import { deleteClientAccount, saveClientAccount, type PortalFormState } from "@/app/area-do-cliente/actions";
import { SelectField, TextField } from "@/components/forms/Field";
import { Button } from "@/components/ui/Button";

export type ManagedAccount = { id: string; name: string; email: string; active: boolean };

const defaultValues = { name: "", email: "", active: "1" };
const statuses = [{ label: "Ativa", value: "1" }, { label: "Inativa", value: "0" }];

export function ClientAccountForm({ account }: { account?: ManagedAccount }) {
  const id = account?.id ?? "new-account";
  const [values, setValues] = useState(account
    ? { name: account.name, email: account.email, active: account.active ? "1" : "0" }
    : defaultValues);
  const [state, action, pending] = useActionState(async (previous: PortalFormState, data: FormData) => {
    const result = await saveClientAccount(account?.id ?? null, previous, data);
    if (result.success && !account) setValues(defaultValues);
    return result;
  }, {});

  function update(field: keyof typeof defaultValues, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  return (
    <form action={action} className="mt-4 grid gap-3" autoComplete="off">
      <TextField
        id={`${id}-name`} name="name" label="Nome" minLength={2} maxLength={100}
        value={values.name} onChange={(event) => update("name", event.target.value)}
      />
      <TextField
        id={`${id}-email`} name="email" label="E-mail" type="email" maxLength={254}
        value={values.email} onChange={(event) => update("email", event.target.value)}
      />
      <TextField
        id={`${id}-password`} name="password" label={account ? "Nova senha" : "Senha"}
        type="password" autoComplete="new-password" minLength={12} maxLength={128} optional={Boolean(account)}
        hint={account ? "Mantenha em branco para usar a senha atual. Use pelo menos 12 caracteres ao alterar." : "Use pelo menos 12 caracteres."}
      />
      <SelectField
        id={`${id}-active`} name="active" label="Situação" options={statuses}
        value={values.active} onChange={(event) => update("active", event.target.value)}
      />
      {state.error && <p className="text-sm text-erro" role="alert">{state.error}</p>}
      {state.success && <p className="text-sm font-medium text-sucesso" role="status">{state.success}</p>}
      <Button type="submit" variant={account ? "contrast" : "primary"} className="mt-2 justify-self-start" disabled={pending}>
        {pending ? "Salvando…" : account ? "Salvar alterações" : "Criar conta"}
      </Button>
    </form>
  );
}

export function DeleteClientAccount({ id }: { id: string }) {
  const [state, action, pending] = useActionState(deleteClientAccount.bind(null, id), {});
  return (
    <details className="mt-5 border-t border-escala pt-4">
      <summary className="w-fit cursor-pointer text-sm font-medium underline underline-offset-4">Excluir conta</summary>
      <form action={action} className="mt-2">
        <p className="mb-3 text-sm text-tecido">A exclusão remove a conta e encerra o acesso do cliente.</p>
        {state.error && <p className="mb-2 text-sm text-erro" role="alert">{state.error}</p>}
        <Button type="submit" variant="secondary" size="sm" disabled={pending}>
          {pending ? "Excluindo…" : "Confirmar exclusão"}
        </Button>
      </form>
    </details>
  );
}
