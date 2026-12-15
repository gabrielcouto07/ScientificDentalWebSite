"use client";

import { useActionState, useState } from "react";
import { loginClient } from "@/app/area-do-cliente/actions";
import { TextField } from "@/components/forms/Field";
import { Button, ButtonArrow } from "@/components/ui/Button";

export function PortalLogin() {
  const [state, action, pending] = useActionState(loginClient, {});
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="mt-6 grid gap-4">
      <TextField
        id="client-email" name="email" label="E-mail" type="email" autoComplete="username"
        placeholder="voce@clinica.com.br" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)}
      />
      <TextField
        id="client-password" name="password" label="Senha" type="password"
        autoComplete="current-password" maxLength={128}
      />
      {state.error && <p className="text-sm text-erro" role="alert">{state.error}</p>}
      <Button type="submit" size="lg" className="mt-1 w-full" disabled={pending}>
        {pending ? "Entrando…" : "Entrar na biblioteca"} <ButtonArrow />
      </Button>
    </form>
  );
}
