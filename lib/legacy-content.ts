import "server-only";

import videoData from "@/content/legacy-videos.json";
import type { LegacyItem, LegacyTopic } from "@/components/portal/legacy-types";

export const legacySource = "https://sd-hit.com/legacysd";
const interest = "https://materiais.radiologia.digital/maisinformacao";

export const legacyTopics: LegacyTopic[] = [
  { id: "programa", label: "O programa" },
  { id: "centros", label: "Centros de radiologia" },
  { id: "depoimentos", label: "Depoimentos Morita" },
  { id: "tecnologia", label: "Diagnóstico e tecnologia" },
  { id: "gestao", label: "Gestão e mentoria" },
  { id: "suporte", label: "Equipe e suporte" },
  { id: "sudeste", label: "Sudeste", region: true },
  { id: "sul", label: "Sul", region: true },
  { id: "nordeste", label: "Nordeste", region: true },
  { id: "centro-oeste", label: "Centro-Oeste", region: true },
];

const videos: LegacyItem[] = videoData.map(({ id, title, topics }) => ({
  id,
  title,
  topics,
  kind: "video",
}));

const guides: LegacyItem[] = [
  {
    kind: "guide", id: "sobre", title: "Conheça o Legacy SD", topics: ["programa", "gestao"],
    summary: "A proposta da comunidade, seu público e como participar.",
    sections: [
      { title: "A proposta", text: "O Legacy SD reúne proprietários de centros de radiologia odontológica. A Scientific Dental apoia profissionais que buscam melhorar a precisão, a eficiência e a segurança dos diagnósticos em seus mercados." },
      { title: "Para quem é", text: "O projeto é voltado a radiologistas que querem elevar o padrão de trabalho em suas clínicas. A página apresenta a comunidade a profissionais experientes, inclusive quem já trabalhou com diferentes marcas de imagem e quer liderar a próxima etapa de evolução do seu centro." },
      { title: "Como participar", text: "Use o formulário do programa para conversar com a equipe ou consulte o canal de conteúdo para proprietários de centros." },
    ],
    links: [{ label: "Falar sobre a comunidade", href: interest }, { label: "Canal de conteúdo para proprietários", href: "https://sd-hit.com/canal-conteudo/" }],
  },
  {
    kind: "guide", id: "lideranca", title: "Pioneirismo, comunidade e desenvolvimento", topics: ["programa", "gestao"],
    summary: "Quatro dos 12 motivos apresentados pelo Legacy SD para participar da comunidade.",
    sections: [
      { title: "Deixar um legado", text: "A proposta é contribuir para o desenvolvimento da odontologia elevando a qualidade do diagnóstico na sua região." },
      { title: "Estar entre os primeiros do mercado", text: "O programa cita o reconhecimento conquistado por centros que adotaram cedo a tomografia Cone Beam e a panorâmica digital." },
      { title: "Fazer parte da comunidade", text: "A troca entre proprietários de centros é parte da proposta de desenvolver uma cultura de qualidade em diagnóstico." },
      { title: "Mentoria e estudo continuado", text: "O grupo de estudos ajuda a aprofundar o trabalho com imagens de alta resolução. O canal do programa divulga aulas gratuitas voltadas a proprietários de centros." },
    ],
    links: [{ label: "Consultar o canal de aulas", href: "https://sd-hit.com/canal-conteudo/" }],
  },
  {
    kind: "guide", id: "padrao-de-imagem", title: "Alta resolução na prática diagnóstica", topics: ["tecnologia", "programa"],
    summary: "Quatro motivos ligados ao desempenho e à demanda por exames.",
    sections: [
      { title: "Equipamento robusto", text: "O Legacy apresenta os equipamentos japoneses Morita como adequados à rotina de trabalho intenso de centros de radiologia, com foco na disponibilidade do equipamento." },
      { title: "Elevar o padrão de diagnóstico", text: "A adoção de tecnologia de alta resolução faz parte da proposta de aumentar a precisão das imagens usadas no diagnóstico." },
      { title: "Amplitude de atributos", text: "A formação da imagem depende de um conjunto de parâmetros: escala de cinza, ampola e ponto focal, número de projeções, reconstrução, sensores, campo de visão, kV, mA, tamanho do voxel e protocolo de aquisição." },
      { title: "Expansão da demanda em endodontia", text: "O Legacy cita uma pesquisa com centros brasileiros em que casos de endodontia representavam 53% das solicitações de tomografia Cone Beam. O dado é uma referência histórica da página original." },
    ],
  },
  {
    kind: "guide", id: "crescimento", title: "Investimento e crescimento da clínica", topics: ["gestao", "programa", "suporte"],
    summary: "Quatro motivos relacionados a pós-venda, planejamento e evolução da demanda.",
    sections: [
      { title: "Segurança no pós-venda", text: "A equipe Scientific apresenta o suporte e a assistência como recursos para reduzir interrupções e preservar o retorno do investimento." },
      { title: "Foco no resultado", text: "O gerente regional pode orientar um plano de crescimento para ampliar a visibilidade da clínica e o volume de exames." },
      { title: "Acesso aos equipamentos Morita", text: "A parceria entre a Scientific Dental e a J. Morita Corporation trouxe ao Brasil opções de alta resolução para centros que querem investir nesses equipamentos." },
      { title: "Evolução do portfólio de exames", text: "O texto original aponta menor demanda por exames 2D e crescimento na procura por tomografia. A página cita uma projeção histórica em que a tomografia poderia chegar a 75% do faturamento de alguns centros." },
    ],
  },
  {
    kind: "guide", id: "equipamentos-morita", title: "Tomografia e diagnóstico por imagem Morita", topics: ["tecnologia"],
    summary: "Conheça o 3D Accuitomo 170, o Veraview X800 e o Veraviewepocs 3D.",
    sections: [
      { title: "3D Accuitomo 170", text: "Tomografia Cone Beam de alta resolução." },
      { title: "Veraview X800", text: "Equipamento de imagem versátil para centros radiológicos, com foco em alta resolução e acurácia." },
      { title: "Veraviewepocs 3D", text: "Opção de alta resolução com flexibilidade de investimento." },
      { title: "J. Morita Corporation", text: "Fundada em 1916 no Japão, a fabricante desenvolve equipamentos para odontologia e tecnologias de diagnóstico por imagem, incluindo Cone Beam." },
    ],
    links: [
      { label: "3D Accuitomo 170", href: "/produtos/3d-accuitomo-170" },
      { label: "Veraview X800", href: "/produtos/veraview-x800" },
      { label: "Veraviewepocs 3D", href: "/produtos/veraviewepocs-3d" },
    ],
  },
  {
    kind: "guide", id: "carestream", title: "Impressoras DryView Carestream", topics: ["tecnologia"],
    summary: "Compare as opções de impressão a laser 5700 e 5950.",
    sections: [
      { title: "Impressora 5700", text: "Opção de uma bandeja, com foco em contraste e definição na impressão de imagens." },
      { title: "Impressora 5950", text: "Modelo de duas bandejas para demandas com mais de um formato de filme." },
    ],
    links: [
      { label: "DryView 5700", href: "/produtos/impressora-5700" },
      { label: "DryView 5950", href: "/produtos/impressora-5950" },
    ],
  },
  {
    kind: "guide", id: "scientific", title: "Scientific Dental e a comunidade de radiologia", topics: ["programa", "suporte"],
    summary: "A atuação da Scientific Dental, as marcas representadas e os canais oficiais.",
    sections: [
      { title: "Scientific Dental", text: "A Scientific Dental atua na distribuição de produtos Morita e Carestream e no apoio a centros de radiologia odontológica no Brasil. A participação em congressos e jornadas da ABRO faz parte da trajetória apresentada no Legacy." },
    ],
    links: [
      { label: "Sobre a Scientific Dental", href: "/a-scientific" },
      { label: "Instagram", href: "https://www.instagram.com/scientificdental/" },
      { label: "Facebook", href: "https://www.facebook.com/scientificdentalbr" },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCw7p2Eb9xEQBL1u7qrMSlPg" },
    ],
  },
  {
    kind: "guide", id: "equipe-comercial", title: "Equipe regional e contato comercial", topics: ["suporte", "gestao"],
    summary: "Os responsáveis regionais listados no Legacy e os canais para falar sobre equipamentos.",
    sections: [
      { title: "Mateus Balieiro", text: "Gerente de região · Sul." },
      { title: "Bruno Alvaro", text: "Gerente de região · Minas Gerais, Rio de Janeiro e Nordeste." },
      { title: "Luiz Henrique", text: "Gerente de região · São Paulo, Centro-Oeste, Espírito Santo e Norte." },
    ],
    links: [
      { label: "Contato de Mateus Balieiro", href: "https://wa.me/31992640883" },
      { label: "Contato de Bruno Alvaro", href: "https://sd-hit.com/bruno-alvaro/" },
      { label: "Contato de Luiz Henrique", href: "https://sd-hit.com/luiz-henrique/" },
      { label: "Solicitar informações sobre equipamentos", href: interest },
    ],
  },
  {
    kind: "guide", id: "equipe-suporte", title: "Relacionamento e assistência técnica", topics: ["suporte"],
    summary: "A equipe de relacionamento, imagem e serviços apresentada no Legacy.",
    sections: [
      { title: "Juliana Werlang", text: "Customer Success." },
      { title: "Jirrés Edmundo", text: "Gerente de Imagem." },
      { title: "Katsumi Teshima", text: "Diretor de Serviços." },
      { title: "Alzira Costa", text: "Coordenação de Assistência." },
    ],
    links: [
      { label: "Contato de Juliana Werlang", href: "https://api.whatsapp.com/send?phone=5531971229418" },
      { label: "Contato de Jirrés Edmundo", href: "https://sd-hit.com/jirres-edmundo/" },
      { label: "Central de suporte Scientific", href: "/suporte" },
    ],
  },
];

export const legacyItems = [...videos, ...guides];
