import type { Metadata } from "next";
import Link from "next/link";
import { ClientAccountForm, DeleteClientAccount, type ManagedAccount } from "@/components/portal/ClientAccountForm";
import { Container } from "@/components/ui/Container";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { CLIENT_AREA, requireClientAdmin } from "@/lib/client-auth";
import { getClientDatabase } from "@/lib/client-database.mjs";

export const metadata: Metadata = {
  title: "Gerenciar contas",
  robots: { index: false, follow: false },
};

export default async function ClientAccountsPage() {
  await requireClientAdmin();
  const db = await getClientDatabase();
  const { rows } = await db.execute(
    "SELECT id, name, email, active FROM client_accounts WHERE role = 'client' ORDER BY name COLLATE NOCASE, email",
  );
  const accounts: ManagedAccount[] = rows.map(({ id, name, email, active }) => ({
    id: String(id), name: String(name), email: String(email), active: active === 1,
  }));

  return (
    <main id="conteudo" className="client-portal flex-1 bg-osso">
      <Container className="py-8 sm:py-12">
        <Link href={CLIENT_AREA} className="link text-sm">Voltar à biblioteca</Link>
        <h1 className="mt-3 text-3xl sm:text-4xl">Gerenciar contas</h1>
        <p className="mt-2 text-sm text-tecido">Cadastre clientes e gerencie o acesso à biblioteca.</p>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <section className="rounded-lg border border-escala bg-radiopaco p-5 sm:p-6">
            <h2 className="text-xl">Nova conta</h2>
            <ClientAccountForm />
          </section>
          <section className="min-w-0 rounded-lg border border-escala bg-radiopaco">
            <h2 className="px-5 pt-5 pb-4 text-xl sm:px-6">Contas de clientes ({accounts.length})</h2>
            {accounts.length === 0 && <p className="px-5 pb-5 text-sm text-tecido sm:px-6">Nenhuma conta cadastrada.</p>}
            <ul>
              {accounts.map((account) => (
                <li key={account.id} className="border-t border-escala">
                  <details className="group">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 marker:content-none sm:px-6">
                      <span className="min-w-0">
                        <span className="block font-semibold wrap-anywhere">{account.name}</span>
                        <span className="block text-sm text-tecido wrap-anywhere">{account.email}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-sm">
                        <span className={account.active ? "text-teal-escuro" : "text-tecido"}>
                          {account.active ? "Ativa" : "Inativa"}
                        </span>
                        <ChevronDownIcon size={17} className="group-open:rotate-180" />
                      </span>
                    </summary>
                    <div className="px-5 pb-5 sm:px-6">
                      <ClientAccountForm account={account} />
                      <DeleteClientAccount id={account.id} />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </main>
  );
}
