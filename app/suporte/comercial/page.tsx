import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { CommunityCards } from "@/components/support/CommunityCards";
import { SupportNav } from "@/components/support/SupportNav";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { quoteWhatsappLink, whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Suporte comercial",
  description:
    "Fale com a equipe comercial da Scientific Dental: telefone, WhatsApp, e-mail e pedido de orçamento de equipamentos J. Morita e insumos Carestream.",
  path: "/suporte/comercial",
});

/** Suporte comercial (briefing §5.6.2). */
export default function SuporteComercialPage() {
  const site = getSite();
  const whatsappHref = whatsappLink(whatsappMessages.commercial);
  const channels = [
    { icon: PhoneIcon, label: "Comercial", value: site.phones.main.display, href: `tel:${site.phones.main.tel}`, mono: true },
    { icon: PhoneIcon, label: "Vendas", value: site.phones.sales.display, href: `tel:${site.phones.sales.tel}`, mono: true },
    { icon: PhoneIcon, label: "Orçamentos", value: site.phones.quote.display, href: `tel:${site.phones.quote.tel}`, mono: true },
    { icon: WhatsAppIcon, label: "WhatsApp comercial", value: site.whatsapp.display, href: whatsappHref, mono: true, external: true },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp de orçamentos",
      value: site.whatsappQuote.display,
      href: quoteWhatsappLink(whatsappMessages.quoteRequest),
      mono: true,
      external: true,
    },
    { icon: MailIcon, label: "E-mail", value: site.emails.contact, href: `mailto:${site.emails.contact}`, mono: false },
  ];

  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        breadcrumb={<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Suporte", href: "/suporte" }, { name: "Comercial" }]} />}
        eyebrow="Suporte comercial"
        title="Fale com a equipe comercial"
        lead="Especialistas em imagem odontológica para ajudar a escolher o equipamento, montar a proposta e planejar a instalação. Sem pressão: primeiro entendemos a sua operação."
        actions={
          <>
            <Button href="/orcamento" size="lg">
              Solicitar orçamento
              <ButtonArrow />
            </Button>
            <Button href={whatsappHref} variant="secondary" size="lg" target="_blank">
              <WhatsAppIcon size={18} className="text-sucesso" />
              WhatsApp comercial
            </Button>
          </>
        }
      />
      <SupportNav current="/suporte/comercial" />

      <Section id="contato-comercial" eyebrow="Canais diretos" title="Contato comercial">
        <div className="grid gap-8 lg:grid-cols-12">
          <ul className="reveal grid content-start gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {channels.map(({ icon: Icon, label, value, href, mono, external }) => (
              <li key={label}>
                <a
                  href={href}
                  className="card card-hover flex items-center gap-4 p-4"
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                    <Icon size={18} />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className={mono ? "font-mono text-base text-marca" : "truncate text-base font-medium text-marca"}>{value}</span>
                    <span className="text-xs text-tecido">{label}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="pt-2 text-sm text-tecido">
              Horário: {site.hours.map((h) => `${h.days.toLowerCase()} ${h.time}`).join("; ")}.
            </li>
          </ul>
          <div className="reveal reveal-delay-1 lg:col-span-7">
            <h3 className="text-2xl font-semibold">Contato rápido</h3>
            <p className="mt-2 text-tecido">Deixe seus dados e o assunto. Um especialista retorna pelo telefone ou e-mail.</p>
            <LeadForm
              kind="contato"
              sourcePath="/suporte/comercial"
              whatsappHref={whatsappHref}
              submitLabel="Enviar para o comercial"
              withMessage
              messageLabel="Equipamento de interesse ou assunto"
              className="mt-6"
            />
          </div>
        </div>
      </Section>

      <Section
        id="comunidades"
        tone="osso"
        eyebrow="Comunidades e programas"
        title="Participe das comunidades no WhatsApp"
        lead="Radiologistas e especialidades odontológicas em contato direto com a equipe da Scientific Dental."
      >
        <CommunityCards communities={site.communities} compact />
      </Section>
    </main>
  );
}
