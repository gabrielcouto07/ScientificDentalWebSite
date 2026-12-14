import type { Metadata } from "next";
import Link from "next/link";
import { AccessForm } from "@/components/forms/AccessForm";
import { Button, ButtonArrow } from "@/components/ui/Button";
import {
  ArrowUpRightIcon,
  BookIcon,
  BriefcaseIcon,
  GraduationIcon,
  LockIcon,
  PlayIcon,
  SearchIcon,
  UsersIcon,
  WhatsAppIcon,
  WrenchIcon,
} from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Área do Cliente: Legacy SD e Hub ConnectTech",
  description:
    "Área exclusiva para clientes Scientific Dental: aulas, vídeos, manuais e treinamentos por equipamento. Solicite o seu acesso com o CNPJ da clínica.",
  path: "/area-do-cliente",
});

/**
 * Área do Cliente (briefing §5.9, Especificação Funcional, Dimensionamento técnico).
 *
 * O portal com login é um PRODUTO SEPARADO, ainda não construído: exige
 * autenticação, banco de dados, hospedagem de vídeo protegida e CMS, decisões
 * pendentes do cliente (ver docs/PENDENCIAS-CLIENTE.md). Esta página NÃO simula
 * login nem esconde conteúdo no navegador: apresenta o portal, mantém o acesso
 * atual ao Legacy SD e recebe pedidos de acesso para aprovação manual.
 */
export default function AreaDoClientePage() {
  const site = getSite();
  const helpHref = whatsappLink(whatsappMessages.clientArea);

  const library = [
    {
      icon: WrenchIcon,
      title: "Diagnóstico por imagem",
      items: ["Veraview X800", "Veraviewepocs", "3D Accuitomo", "Impressoras DRY"],
      text: "Primeiros passos, instalação, operação, panorâmica, tomografia, cefalometria, limpeza, manutenção e solução de problemas.",
    },
    {
      icon: BookIcon,
      title: "Softwares",
      items: ["i-Dixel", "i-Dixel Web", "DICOM", "Capture Box"],
      text: "Instalação, configuração e operação, com vídeos, PDFs e perguntas frequentes.",
    },
    {
      icon: SearchIcon,
      title: "Endodontia",
      items: ["Tri Auto ZX2", "Root ZX", "Root ZX3"],
      text: "Conhecendo o equipamento, configuração, aplicação clínica, limpeza e solução de problemas.",
    },
    {
      icon: BriefcaseIcon,
      title: "Biblioteca técnica",
      items: ["Manuais", "Guias rápidos", "Checklists", "Requisitos de instalação"],
      text: "Documentação organizada por equipamento e por assunto, sempre na versão mais recente.",
    },
    {
      icon: GraduationIcon,
      title: "Treinamentos clínicos",
      items: ["Protocolos", "Casos clínicos", "Aplicações"],
      text: "Conteúdo do Legacy SD para evoluir a produção de diagnóstico do centro.",
    },
    {
      icon: PlayIcon,
      title: "Webinars",
      items: ["Ao vivo", "Gravados"],
      text: "Aulas com a equipe de aplicação e convidados, com acesso às gravações.",
    },
  ];

  const profiles = [
    { icon: UsersIcon, title: "Cliente", text: "Vídeos, treinamentos, guias e manuais do operador dos equipamentos da sua empresa." },
    { icon: WrenchIcon, title: "Técnico", text: "Materiais técnicos, drivers, firmware e requisitos de instalação." },
    { icon: LockIcon, title: "Equipe Scientific", text: "Acesso completo para publicar, organizar e acompanhar os conteúdos." },
  ];

  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        eyebrow={site.portal.programs.join(" e ")}
        title="Área do Cliente"
        lead="Conteúdos exclusivos para quem tem equipamentos Scientific Dental: aulas, vídeos, manuais e treinamentos organizados por equipamento, liberados no momento da compra."
        actions={
          <>
            <Button href="#solicitar-acesso" size="lg">
              Solicitar acesso
              <ButtonArrow />
            </Button>
            <Button href={site.legacy.url} variant="secondary" size="lg" target="_blank">
              Já sou aluno do Legacy SD
              <ArrowUpRightIcon size={16} />
            </Button>
          </>
        }
        aside={
          <div className="surface-marca on-dark relative overflow-hidden rounded-2xl p-7 sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal px-3 py-1 text-xs font-semibold text-naval">
              <span className="h-1.5 w-1.5 rounded-full bg-naval" aria-hidden />
              {site.portal.status === "ativo" ? "Disponível" : "Novo portal em implantação"}
            </span>
            <p className="mt-5 text-xl font-medium text-radiopaco">
              Um só lugar para aprender, consultar e resolver: busca em vídeos, PDFs e perguntas frequentes.
            </p>
            <p className="mt-3 text-sm text-escala">
              Enquanto o novo portal é implantado, o acesso às aulas continua pela plataforma atual do Legacy SD.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href={site.legacy.url} className="link text-radiopaco" target="_blank" rel="noopener">
                Plataforma atual
              </a>
              <Link href="/legacy-sd" className="link text-radiopaco">
                Sobre o Legacy SD
              </Link>
            </div>
          </div>
        }
      />

      <Section
        id="conteudos"
        eyebrow="Central de conhecimento"
        title="O que você vai encontrar"
        lead="Conteúdo organizado por equipamento e por assunto, com busca inteligente e materiais relacionados."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {library.map(({ icon: Icon, title, items, text }, i) => (
            <li key={title} className={cn("card reveal flex flex-col p-6", i % 3 === 1 && "reveal-delay-1", i % 3 === 2 && "reveal-delay-2")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca-tint text-marca">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-tecido">{text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Itens de ${title}`}>
                {items.map((item) => (
                  <li key={item} className="rounded-sm bg-teal-claro px-2 py-0.5 text-xs font-medium text-teal-escuro">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="reveal mt-8 flex items-center gap-4 rounded-xl border border-escala bg-osso p-5">
          <SearchIcon size={22} className="shrink-0 text-teal-escuro" />
          <p className="text-sm text-tecido">
            <span className="font-semibold text-marca">Busca inteligente.</span> Uma pesquisa encontra a resposta em títulos,
            descrições, conteúdo dos PDFs e perguntas frequentes, com filtros por equipamento, software, tipo de conteúdo e assunto.
          </p>
        </div>
      </Section>

      <Section id="perfis" eyebrow="Perfis de acesso" title="Cada pessoa vê o que precisa" tone="osso">
        <ul className="grid gap-5 md:grid-cols-3">
          {profiles.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={cn("card reveal p-6", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca text-radiopaco">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-tecido">{text}</p>
            </li>
          ))}
        </ul>
        <p className="reveal mt-6 text-sm text-tecido">
          O cadastro é vinculado ao CNPJ da empresa e aprovado manualmente pela Scientific Dental. Uma empresa pode ter
          vários usuários e vários equipamentos.
        </p>
      </Section>

      <Section
        id="solicitar-acesso"
        eyebrow="Cadastro"
        title="Solicitar acesso"
        lead="Comprou um equipamento ou já é cliente? Envie os dados da empresa. A equipe confere o cadastro e libera o acesso pelo e-mail informado."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <AccessForm whatsappHref={helpHref} className="reveal lg:col-span-7" />
          <aside className="reveal reveal-delay-1 flex flex-col gap-4 lg:col-span-5">
            <div className="card p-6">
              <p className="font-semibold text-marca">Já tem acesso ao Legacy SD?</p>
              <p className="mt-1.5 text-sm text-tecido">As aulas seguem disponíveis na plataforma atual até a migração para o novo portal.</p>
              <Button href={site.legacy.url} variant="secondary" size="md" target="_blank" className="mt-4">
                Entrar na plataforma atual
                <ArrowUpRightIcon size={15} />
              </Button>
            </div>
            <div className="card p-6">
              <p className="font-semibold text-marca">Problemas com o acesso?</p>
              <p className="mt-1.5 text-sm text-tecido">Fale com a equipe pelo WhatsApp informando o nome da empresa.</p>
              <Button href={helpHref} variant="secondary" size="md" target="_blank" className="mt-4">
                <WhatsAppIcon size={17} className="text-sucesso" />
                Ajuda com o acesso
              </Button>
            </div>
          </aside>
        </div>
      </Section>
    </main>
  );
}
