import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/forms/LeadForm";
import { FaqList } from "@/components/support/FaqList";
import { SupportNav } from "@/components/support/SupportNav";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { ArrowRightIcon, BookIcon, ClockIcon, DownloadIcon, HeadsetIcon, LockIcon, MailIcon, PackageIcon, PhoneIcon, ShieldCheckIcon, SparkIcon, UsersIcon, WrenchIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getFaq, getProduct, getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Suporte e assistência técnica",
  description:
    "Assistência técnica oficial J. Morita no Brasil: como abrir um chamado, prazos de resposta, peças originais, suporte remoto e contratos de manutenção para centros de radiologia.",
  path: "/suporte",
});

/**
 * Fase 1: estrutura e compromissos. Mapa real e SLA contratual entram na fase 2,
 * quando o cliente confirmar os números marcados com VERIFICAR.
 */
export default function SuportePage() {
  const site = getSite();
  // Grupos cujo produto ainda não existe no catálogo perdem o link (evita 404).
  const faq = getFaq().map((g) => (g.product && !getProduct(g.product) ? { ...g, product: undefined } : g));
  const serviceIcons = { instalacao: PackageIcon, preventiva: ShieldCheckIcon, corretiva: WrenchIcon, calibracao: SparkIcon } as const;
  const whatsappHref = whatsappLink(whatsappMessages.support);

  const steps = [
    { title: "Descreva o problema", text: "Equipamento, número de série, mensagem de erro e desde quando ocorre. Uma foto da tela ajuda." },
    { title: "Diagnóstico remoto", text: "Um técnico entra em contato, orienta os primeiros testes e acessa o software remotamente quando é o caso." },
    { title: "Visita com a peça provável", text: "Se a solução exige presença, o técnico vai com a peça indicada pelo diagnóstico, para resolver em uma visita." },
  ];

  /* VERIFICAR: todos os prazos e condições abaixo são propostas para validação da coordenação de assistência */
  const commitments = [
    { icon: ClockIcon, label: "Primeira resposta ao chamado", value: site.supportCopy.response },
    { icon: HeadsetIcon, label: "Diagnóstico remoto", value: site.hours.map((h) => `${h.days}: ${h.time}`).join("; ") },
    { icon: UsersIcon, label: "Técnicos em campo", value: `${site.team.technicians} em ${site.territories.length} regiões` },
    { icon: PackageIcon, label: "Peças originais J. Morita", value: site.supportCopy.parts },
    { icon: ShieldCheckIcon, label: "Radiologistas de aplicação", value: String(site.team.radiologists) },
  ];

  const contracts = [
    { icon: ShieldCheckIcon, title: "Garantia de fábrica", text: "Administrada pela Scientific Dental, com peças originais e mão de obra da fabricante." },
    { icon: WrenchIcon, title: "Manutenção preventiva", text: "Visitas programadas, calibração e testes de constância para manter a qualidade da imagem e o licenciamento em dia." },
    { icon: ClockIcon, title: "Contrato com prioridade", text: "Para centros que não podem parar: tempo de resposta contratual, peças reservadas e suporte remoto estendido." },
  ];

  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        eyebrow="Assistência técnica"
        title="Quem atende o seu equipamento"
        lead="A Scientific Dental é a empresa indicada pela J. Morita para assistência técnica de raios X e endodontia no Brasil. Técnicos próprios treinados pela fabricante, peças originais e suporte remoto em horário comercial."
        actions={
          <>
            <Button href="#chamado" size="lg">
              Abrir chamado técnico
              <ButtonArrow />
            </Button>
            <a href={`tel:${site.phones.support.tel}`} className="inline-flex items-center gap-2 text-sm text-tecido hover:text-marca">
              <PhoneIcon size={16} />
              Urgente? Ligue <span className="font-mono text-marca">{site.phones.support.display}</span>
            </a>
          </>
        }
        aside={
          <ul className="card divide-y divide-escala">
            {commitments.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-4 px-5 py-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                  <Icon size={17} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-sm text-tecido">{label}</span>
                  <span className="text-sm text-marca">{value}</span>
                </div>
              </li>
            ))}
          </ul>
        }
      />
      <SupportNav current="/suporte" />

      <Section
        id="tecnico"
        eyebrow="Suporte técnico"
        title="Serviços de assistência"
        lead="Do primeiro dia de uso à rotina de manutenção, a mesma equipe técnica treinada pela fabricante acompanha o seu equipamento."
      >
        {/* VERIFICAR: escopo e condições de cada serviço (site.json → services) */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((svc, i) => {
            const Icon = serviceIcons[svc.key as keyof typeof serviceIcons] ?? WrenchIcon;
            return (
              <li key={svc.key} className={cn("card reveal p-6", i % 2 === 1 && "reveal-delay-1")}>
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-claro text-teal-escuro">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{svc.title}</h3>
                <p className="mt-2 text-sm text-tecido">{svc.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="como-abrir" eyebrow="Passo a passo" title="Como abrir um chamado" tone="osso">
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={cn("card reveal relative p-6", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-marca font-mono text-base text-radiopaco">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-tecido">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="cobertura"
        eyebrow="Território"
        title="Cobertura nacional"
        lead="Gerente regional e técnicos por território, com sede técnica em Belo Horizonte."
      >
        {/* VERIFICAR: territórios de sd-hit.com; bases físicas a confirmar para um mapa real */}
        <ul className="grid gap-5 sm:grid-cols-3">
          {site.territories.map((t, i) => (
            <li key={t.name} className={cn("card reveal flex flex-col p-6", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <span className="text-xs text-tecido">Território {String(i + 1).padStart(2, "0")}</span>
              <span className="mt-2 text-lg font-semibold leading-snug text-marca">{t.name}</span>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Estados atendidos">
                {t.states.map((s) => (
                  <li key={s} className="rounded-sm bg-marca-tint px-1.5 py-0.5 font-mono text-xs text-marca">
                    {s}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-5 text-xs text-tecido">Gerente regional dedicado</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contratos" eyebrow="Pós-venda" title="Garantia e contratos" tone="osso">
        <ul className="grid gap-5 md:grid-cols-3">
          {contracts.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={cn("card reveal p-6", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca-tint text-marca">
                <Icon size={21} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-tecido">{text}</p>
            </li>
          ))}
        </ul>
        {/* VERIFICAR: nomes e condições dos contratos oferecidos */}
      </Section>

      <Section
        id="faq"
        eyebrow="Dúvidas frequentes"
        title="Perguntas frequentes"
        lead="Respostas rápidas sobre o atendimento e sobre cada equipamento. Não encontrou? O assistente do site e a equipe de suporte ajudam."
      >
        <FaqList groups={faq} />
      </Section>

      <Section id="manuais" eyebrow="Documentação" title="Manuais e documentos técnicos" tone="osso">
        <div className="grid gap-5 md:grid-cols-3">
          <Link href="/downloads?tipo=manual" className="card card-hover reveal flex flex-col p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca-tint text-marca">
              <DownloadIcon size={21} />
            </span>
            <span className="mt-5 text-lg font-semibold text-marca">Manuais públicos</span>
            <span className="mt-2 text-sm text-tecido">Manuais do operador, folders e catálogos liberados para download na área centralizada.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal-escuro">
              Ir para downloads <ArrowRightIcon size={15} />
            </span>
          </Link>
          <Link href="/area-do-cliente" className="card card-hover reveal reveal-delay-1 flex flex-col p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca text-radiopaco">
              <LockIcon size={20} />
            </span>
            <span className="mt-5 text-lg font-semibold text-marca">Material restrito a clientes</span>
            <span className="mt-2 text-sm text-tecido">Treinamentos, guias técnicos e vídeos por equipamento, na Área do Cliente (Legacy SD e Hub ConnectTech).</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal-escuro">
              Acessar a Área do Cliente <ArrowRightIcon size={15} />
            </span>
          </Link>
          <Link href="/suporte/onevolumeviewer" className="card card-hover reveal reveal-delay-2 flex flex-col p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-claro text-teal-escuro">
              <BookIcon size={20} />
            </span>
            <span className="mt-5 text-lg font-semibold text-marca">OneVolumeViewer</span>
            <span className="mt-2 text-sm text-tecido">Visualizador de exames 3D, cases para visualização e informações sobre o Hub ConnectTech.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal-escuro">
              Ver OneVolumeViewer <ArrowRightIcon size={15} />
            </span>
          </Link>
        </div>
      </Section>

      <Section id="chamado" eyebrow="Chamado" title="Abrir chamado técnico" lead={site.supportCopy.requestLead}>
        <div className="grid gap-8 lg:grid-cols-12">
          <LeadForm
            kind="suporte"
            sourcePath="/suporte"
            whatsappHref={whatsappHref}
            submitLabel="Abrir chamado"
            withMessage
            messageLabel="Equipamento, número de série e descrição do problema"
            className="reveal lg:col-span-7"
          />
          <aside className="reveal reveal-delay-1 flex flex-col gap-3 lg:col-span-5">
            <p className="text-base font-semibold text-marca">Canais diretos</p>
            <a href={`tel:${site.phones.support.tel}`} className="card card-hover flex items-center gap-4 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                <PhoneIcon size={18} />
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-base text-marca">{site.phones.support.display}</span>
                <span className="text-xs text-tecido">Telefone da assistência</span>
              </span>
            </a>
            <a href={`mailto:${site.emails.support}`} className="card card-hover flex items-center gap-4 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                <MailIcon size={18} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-base font-medium text-marca">{site.emails.support}</span>
                <span className="text-xs text-tecido">E-mail para chamados</span>
              </span>
            </a>
            <p className="mt-2 text-sm text-tecido">
              Horário: {site.hours.map((h) => `${h.days.toLowerCase()} ${h.time}`).join("; ")}.
            </p>
          </aside>
        </div>
      </Section>
    </main>
  );
}
