import type { Metadata } from "next";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AnniversarySeal } from "@/components/site/AnniversarySeal";
import {
  ArrowUpRightIcon,
  ClockIcon,
  HeadsetIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparkIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { WaveLines } from "@/components/ui/WaveLines";
import { PageHero } from "@/components/ui/PageHero";
import { YearsSince } from "@/components/ui/CurrentTime";
import { Section } from "@/components/ui/Section";
import { getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Sobre nós: Scientific Dental, distribuidora oficial J. Morita e Carestream",
  description:
    "Desde 2005 no segmento odontológico, a Scientific Dental é a empresa indicada pela J. Morita no Brasil e reconhecida pela Carestream Health como maior distribuidor da América Latina.",
  path: "/a-scientific",
});

/**
 * "Sobre nós" no menu (briefing §4 e §5.2); a URL /a-scientific foi mantida.
 * Ordem: quem somos → trajetória → linha do tempo → premiações → missão,
 * visão e valores → marcas representadas → sede (mapa e horário) → contato.
 */
export default function AScientificPage() {
  const site = getSite();
  const stats = [
    { value: <YearsSince key="group-years" year={site.foundedYear} />, unit: "anos", label: "de Scientific no mercado" },
    { value: <YearsSince key="dental-years" year={site.dentalSinceYear} />, unit: "anos", label: "no segmento odontológico" },
    { value: "1º", unit: "", label: "distribuidor Carestream da América Latina" },
  ];

  const facts = [
    { icon: MapPinIcon, title: "Presença nacional", text: "Filiais e equipe regional atendendo centros de radiologia em todos os estados." },
    { icon: ShieldCheckIcon, title: "Indicada pela J. Morita", text: "Contato oficial no Brasil para vendas e assistência técnica de raios X e endodontia." },
    { icon: HeadsetIcon, title: "Pós-venda próprio", text: `${site.team.technicians} técnicos treinados pela fabricante e ${site.team.radiologists} radiologistas de aplicação.` },
  ];

  const values = [
    { icon: SparkIcon, title: "Missão", text: site.mission.mission },
    { icon: ShieldCheckIcon, title: "Visão", text: site.mission.vision },
    { icon: UsersIcon, title: "Valores", list: site.mission.values },
  ];
  const [featuredAward, ...otherAwards] = [...site.awards].sort((a, b) => Number(b.highlight) - Number(a.highlight));

  return (
    <main id="conteudo" className="flex-1">
      <PageHero
        eyebrow="A Scientific Dental"
        title="Sobre nós"
        lead={<>Em {site.dentalSinceYear}, a Scientific, grupo líder de mercado há <YearsSince year={site.foundedYear} /> anos, entrou no segmento odontológico ao adquirir a maior empresa de equipamentos e filmes dentais do Brasil.</>}
        aside={
          <ul className="card grid divide-y divide-escala sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <li key={s.label} className="p-5">
                <p className="flex items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-medium text-marca">{s.value}</span>
                  {s.unit && <span className="text-sm font-medium text-marca">{s.unit}</span>}
                </p>
                <p className="mt-1 text-xs leading-snug text-tecido">{s.label}</p>
              </li>
            ))}
          </ul>
        }
      />

      <Section id="trajetoria" eyebrow="Trajetória" title="Do filme dental ao CBCT de alta resolução">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="reveal prose-measure space-y-4 text-base sm:text-lg lg:col-span-7">
            <p>
              A Scientific Dental atende centros de radiologia odontológica em todos os estados, por meio de filiais e
              equipe regional, e é reconhecida pela Carestream Health como o maior distribuidor da marca odontológica
              na América Latina.
            </p>
            <p>
              Com o encerramento da J. Morita Brasil, a fabricante japonesa passou a indicar a Scientific Dental para
              vendas e assistência técnica de raios X e endodontia no país.
            </p>
          </div>
          <ul className="reveal reveal-delay-1 grid gap-3 lg:col-span-5">
            {facts.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card flex items-start gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                  <Icon size={19} />
                </span>
                <span>
                  <span className="block font-semibold text-marca">{title}</span>
                  <span className="mt-0.5 block text-sm text-tecido">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="linha-do-tempo"
        tone="osso"
        eyebrow="Linha do tempo"
        title={`${site.anniversary.label} de história na radiologia odontológica`}
        aside={<AnniversarySeal anniversary={site.anniversary} size={96} className="hidden sm:block" />}
      >
        {/* VERIFICAR: marcos com "a confirmar" dependem de dados do cliente (site.json > timeline) */}
        <ol className="relative grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] md:gap-4">
          <span aria-hidden className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-escala md:left-0 md:right-0 md:top-[0.6875rem] md:bottom-auto md:h-px md:w-auto" />
          {site.timeline.map((m, i) => (
            <li key={`${m.title}-${i}`} className={cn("reveal relative pl-10 md:pl-0 md:pt-10", i % 3 === 1 && "reveal-delay-1", i % 3 === 2 && "reveal-delay-2")}>
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-0.5 flex h-[1.375rem] w-[1.375rem] items-center justify-center rounded-full border-2 bg-radiopaco md:top-0",
                  m.verificar ? "border-escala" : "border-teal",
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", m.verificar ? "bg-escala" : "bg-teal")} />
              </span>
              <p className="font-mono text-2xl font-medium text-marca">{m.year ?? "—"}</p>
              <p className="mt-1 font-semibold text-marca">{m.title}</p>
              <p className="mt-1.5 text-sm text-tecido">{m.text}</p>
              {m.verificar && <p className="mt-2 text-xs text-tecido/80 italic">Data a confirmar</p>}
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="premiacoes"
        eyebrow="Premiações"
        title="Reconhecimento de quem fabrica"
        lead="Prêmios concedidos pelas próprias fabricantes que representamos, pelo desempenho em vendas e pela parceria."
      >
        <div className="grid gap-5 lg:grid-cols-12">
          {featuredAward && (
            <article className="reveal surface-marca on-dark relative overflow-hidden rounded-2xl lg:col-span-8">
              <WaveLines tone="dark" lines={26} className="absolute -right-32 -top-10 h-[30rem] w-[56rem] max-w-none opacity-50" />
              <div className="relative flex flex-col gap-8 p-7 sm:flex-row sm:items-center sm:p-10">
                {/* VERIFICAR: trocar o ícone pela foto do troféu/certificado quando o cliente enviar (site.json > awards[].image) */}
                <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-teal/60 bg-radiopaco/[0.06] text-teal">
                  <TrophyIcon size={52} strokeWidth={1.25} />
                </span>
                <div>
                  <p className="text-sm font-medium text-salvia">
                    {featuredAward.issuer}
                    {featuredAward.year && <span className="font-mono"> · {featuredAward.year}</span>}
                  </p>
                  <h3 className="mt-2 text-3xl text-radiopaco sm:text-4xl">{featuredAward.title}</h3>
                  <p className="mt-4 max-w-xl text-escala">{featuredAward.description}</p>
                </div>
              </div>
            </article>
          )}
          <div className="grid gap-5 lg:col-span-4">
            {otherAwards.map((a) => (
              <article key={a.title} className="card reveal reveal-delay-1 flex flex-col p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-claro text-teal-escuro">
                  <TrophyIcon size={21} />
                </span>
                <p className="mt-5 text-sm font-medium text-tecido">
                  {a.issuer}
                  {a.year && <span className="font-mono"> · {a.year}</span>}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-marca">{a.title}</h3>
                <p className="mt-2 text-sm text-tecido">{a.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="missao" tone="osso" eyebrow="Princípios" title="Missão, visão e valores">
        <dl className="grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text, list }, i) => (
            <div key={title} className={cn("card reveal p-6", i === 1 && "reveal-delay-1", i === 2 && "reveal-delay-2")}>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-marca text-radiopaco">
                <Icon size={21} />
              </span>
              <dt className="mt-5 text-xl font-semibold text-marca">{title}</dt>
              <dd className="mt-2 text-tecido">
                {list ? (
                  <ul className="space-y-1.5">
                    {list.map((v) => (
                      <li key={v} className="flex items-start gap-2">
                        <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        {v}
                      </li>
                    ))}
                  </ul>
                ) : (
                  text
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="marcas" eyebrow="Marcas representadas" title="J. Morita e Carestream" lead="Duas fabricantes de referência mundial, um único ponto de venda e assistência no Brasil.">
        <div className="grid gap-5 lg:grid-cols-2">
          <article id="morita" className="card reveal scroll-mt-36 flex flex-col p-6 sm:p-8">
            <p className="text-xs font-medium text-tecido">Kyoto, Japão · desde 1916</p>
            <h3 className="mt-2 text-2xl font-semibold text-marca sm:text-3xl">J. Morita</h3>
            <p className="mt-4 text-tecido">
              Fundada em 1916, a J. Morita Corporation desenvolve produtos com o máximo de qualidade e precisão que a
              engenharia permite. Há décadas lidera a inovação em diagnóstico odontológico por imagem e é reconhecida
              mundialmente pela tecnologia de geração de imagem cone beam mais avançada do mercado.
            </p>
            <p className="mt-3 text-tecido">
              A J. Morita Brasil encerrou suas operações. A página oficial da fabricante lista a Scientific Dental
              como contato no Brasil para vendas e assistência técnica de raios X e endodontia.
            </p>
            <a
              href={site.moritaNotice.sourceUrl}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-marca underline decoration-escala underline-offset-[0.2em] hover:decoration-marca"
              target="_blank"
              rel="noopener"
            >
              Ver o comunicado na página da Morita
              <ArrowUpRightIcon size={15} />
            </a>
            <a
              href="https://www.morita.com/"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-teal-escuro hover:underline"
              target="_blank"
              rel="noopener"
            >
              Site oficial da J. Morita
              <ArrowUpRightIcon size={15} />
            </a>
          </article>
          <article id="carestream" className="card reveal reveal-delay-1 scroll-mt-36 flex flex-col p-6 sm:p-8">
            <p className="text-xs font-medium text-tecido">Carestream Health</p>
            <h3 className="mt-2 text-2xl font-semibold text-marca sm:text-3xl">Carestream</h3>
            <p className="mt-4 text-tecido">
              A Carestream é reconhecida internacionalmente por sistemas de imagem e radiologia digital. A Scientific
              Dental distribui filmes intraorais, filme dry e impressoras a laser DryView da Carestream Health, e é
              considerada pela fabricante o maior distribuidor da marca odontológica na América Latina.
              {/* VERIFICAR: quais linhas Carestream (Health x Dental) estão em comercialização */}
            </p>
            {/* VERIFICAR: confirmar o site oficial a indicar (Carestream Health x Carestream Dental) */}
            <a
              href="https://www.carestream.com/"
              className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium text-teal-escuro hover:underline"
              target="_blank"
              rel="noopener"
            >
              Site oficial da Carestream
              <ArrowUpRightIcon size={15} />
            </a>
            <Button href="/produtos/insumos-e-impressao" variant="secondary" className="mt-auto self-start">
              Ver insumos e impressão
              <ButtonArrow />
            </Button>
          </article>
        </div>
      </Section>

      <Section id="sede" tone="osso" eyebrow="Onde estamos" title="Sede em Belo Horizonte">
        {/*
          ESPAÇO RESERVADO: fotos da sede e da equipe (briefing §5.2, "talvez somente da sede").
          Nenhuma foto real foi enviada; não usar banco de imagens. Quando chegarem, entram
          aqui como uma faixa de 2–3 fotos acima do mapa.
        */}
        <div className="grid gap-5 lg:grid-cols-12">
          <MapEmbed address={site.address} className="reveal h-80 lg:col-span-8 lg:h-auto lg:min-h-96" />
          <div className="card reveal reveal-delay-1 flex flex-col gap-6 p-6 sm:p-8 lg:col-span-4">
            <address className="flex items-start gap-3 not-italic">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                <MapPinIcon size={19} />
              </span>
              <span className="text-sm text-tecido">
                <span className="block font-semibold text-marca">{site.legalName}</span>
                {site.address.street}
                <br />
                {site.address.district}, {site.address.city}/{site.address.state}
                <span className="block font-mono text-xs">CEP {site.address.postalCode}</span>
              </span>
            </address>
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-marca-tint text-marca">
                <ClockIcon size={19} />
              </span>
              <div className="flex-1 text-sm">
                <p className="font-semibold text-marca">Horário de atendimento</p>
                <dl className="mt-1 space-y-1">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-3">
                      <dt className="text-tecido">{h.days}</dt>
                      <dd className="font-mono text-marca">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <Button href={site.address.mapsUrl} variant="secondary" target="_blank" className="mt-auto self-start">
              Como chegar
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>
        </div>
      </Section>

      <Container className="py-16 sm:py-20">
        <div className="card reveal flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xl font-semibold text-marca">Quer conhecer a equipe da sua região?</p>
            <p className="mt-1 text-sm text-tecido">Gerentes regionais nos três territórios e sede técnica em Belo Horizonte.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contato" variant="secondary" size="lg">
              Falar com a equipe
            </Button>
            <Button href="/orcamento" size="lg">
              Solicitar orçamento
              <ButtonArrow />
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
