import type { Metadata } from "next";
import { MoritaForm } from "@/components/forms/MoritaForm";
import { Container } from "@/components/ui/Container";
import { MailIcon, MapPinIcon, ShieldCheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Encontre um Morita perto de você",
  description:
    "Quer fazer um exame com tecnologia J. Morita? Informe seu CEP e receba por WhatsApp ou e-mail a lista de clínicas e centros de radiologia com equipamentos Morita perto de você.",
  path: "/encontre-um-morita",
});

/**
 * Briefing §5.8: captação de lead. A lista de clínicas NÃO é pública e não
 * existe neste repositório: a equipe envia manualmente depois do pedido.
 */
export default function EncontreUmMoritaPage() {
  const whatsappHref = whatsappLink(whatsappMessages.morita);
  const steps = [
    { icon: MapPinIcon, title: "Informe o seu CEP", text: "E, se quiser, a especialidade ou o tipo de exame que procura." },
    { icon: MailIcon, title: "Receba a lista", text: "A equipe da Scientific Dental envia as clínicas mais próximas por WhatsApp ou e-mail." },
    { icon: ShieldCheckIcon, title: "Escolha com segurança", text: "Clínicas e centros com tomógrafos e equipamentos J. Morita, com assistência oficial." },
  ];
  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        eyebrow="Encontre um Morita"
        title="Encontre um Morita perto de você"
        lead="Procurando um centro de radiologia ou clínica com tecnologia J. Morita? Deixe seus dados e enviamos a lista dos mais próximos de você."
      />
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl">Como funciona</h2>
            <ol className="mt-6 space-y-5">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-teal-claro text-teal-escuro">
                    <Icon size={20} />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-marca font-mono text-[0.6875rem] text-radiopaco">
                      {i + 1}
                    </span>
                  </span>
                  <span>
                    <span className="block font-semibold text-marca">{title}</span>
                    <span className="mt-0.5 block text-sm text-tecido">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-8 rounded-md bg-osso p-4 text-sm text-tecido">
              A lista não fica publicada no site: ela é enviada individualmente para quem pede, para que a indicação
              seja feita pela equipe e esteja sempre atualizada.
            </p>
            <a href={whatsappHref} className="link mt-6 inline-flex items-center gap-2 text-sm" target="_blank" rel="noopener">
              <WhatsAppIcon size={16} className="text-sucesso" />
              Prefere pedir direto pelo WhatsApp?
            </a>
          </div>
          <div className="reveal reveal-delay-1 lg:col-span-7">
            <MoritaForm whatsappHref={whatsappHref} />
          </div>
        </div>
      </Container>
    </main>
  );
}
