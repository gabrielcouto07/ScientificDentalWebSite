import type { Metadata } from "next";
import Link from "next/link";
import { logoutClient } from "./actions";
import { AccessForm } from "@/components/forms/AccessForm";
import { LegacyLibrary } from "@/components/portal/LegacyLibrary";
import { PortalLogin } from "@/components/portal/PortalLogin";
import styles from "@/components/portal/portal.module.css";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowUpRightIcon, ChevronDownIcon, LockIcon } from "@/components/ui/Icons";
import { getClientAccount } from "@/lib/client-auth";
import { legacyItems, legacySource, legacyTopics } from "@/lib/legacy-content";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Área do Cliente",
  description: "Acesse a biblioteca Legacy SD da Scientific Dental.",
  path: "/area-do-cliente",
});

export default async function AreaDoClientePage() {
  const account = await getClientAccount();
  const helpHref = whatsappLink(whatsappMessages.clientArea);

  if (account) {
    return (
      <main id="conteudo" className="client-portal flex-1 bg-osso">
        <Container className="py-5 sm:py-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2 font-medium">
              <LockIcon size={15} className="text-teal-escuro" />
              Área do Cliente
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {account.isAdmin && <Link href="/area-do-cliente/contas" className="link">Gerenciar contas</Link>}
              <form action={logoutClient}>
                <Button type="submit" variant="secondary" size="sm">Sair</Button>
              </form>
            </div>
          </div>
          <section className={`${styles.libraryHero} on-dark`}>
            <div className="relative max-w-3xl px-6 py-7 sm:px-10 sm:py-11 lg:px-13">
              <h1 className="text-3xl text-radiopaco sm:text-5xl">Biblioteca Legacy SD</h1>
              <p className="mt-3 max-w-md text-sm text-marca-tint sm:text-base">
                Experiências de centros de radiologia, depoimentos de profissionais e materiais da comunidade Scientific Dental.
              </p>
            </div>
          </section>
          <LegacyLibrary items={legacyItems} topics={legacyTopics} />
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-escala py-5 text-sm">
            <a href={legacySource} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
              Página original do Legacy SD <ArrowUpRightIcon size={14} />
            </a>
            <a href={helpHref} target="_blank" rel="noreferrer" className="link">Ajuda com o acesso</a>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main id="conteudo" className="client-portal flex-1 bg-osso">
      <Container className="py-7 sm:py-12 lg:py-16">
        <div className={styles.loginShell}>
          <div className={`${styles.loginCover} on-dark`}>
            <div className="relative max-w-lg">
              <p className="text-4xl leading-tight font-semibold tracking-tight text-radiopaco sm:text-5xl">
                Legacy SD
              </p>
              <p className="mt-2 max-w-xs text-base text-marca-tint">
                Vídeos, depoimentos e materiais da comunidade de radiologia odontológica.
              </p>
            </div>
          </div>
          <section aria-labelledby="portal-title" className="min-w-0 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
            <div className="mb-4 flex size-11 items-center justify-center rounded-md bg-teal-claro text-teal-escuro">
              <LockIcon size={21} />
            </div>
            <h1 id="portal-title" className="text-3xl">Área do Cliente</h1>
            <p className="mt-2 text-sm text-tecido">Entre com o e-mail e a senha fornecidos pela Scientific Dental.</p>
            <PortalLogin />
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-escala pt-4 text-sm">
              <a href={helpHref} target="_blank" rel="noreferrer" className="link">Preciso de ajuda</a>
              <a href={legacySource} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
                Acessar o Legacy original <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </section>
        </div>
        <details id="solicitar-acesso" className="group mx-auto mt-6 max-w-3xl scroll-mt-28 rounded-lg border border-escala bg-radiopaco">
          <summary className="flex min-h-14 cursor-pointer list-none flex-wrap items-center justify-between gap-2 px-5 py-3 marker:content-none sm:px-6">
            <span className="text-sm text-tecido">Ainda precisa de uma conta?</span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-marca">
              Solicitar acesso <ChevronDownIcon size={16} className="group-open:rotate-180" />
            </span>
          </summary>
          <div className="border-t border-escala px-4 pt-4 pb-5 sm:px-6">
            <p className="mb-4 text-sm text-tecido">Envie os dados da clínica para a equipe Scientific Dental avaliar seu pedido.</p>
            <AccessForm whatsappHref={helpHref} />
          </div>
        </details>
      </Container>
    </main>
  );
}
