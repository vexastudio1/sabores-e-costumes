import azeitesVinhos from "@/assets/sabores-costumes/categoria-azeites-vinhos-v2.webp";
import bacalhau from "@/assets/sabores-costumes/categoria-bacalhau-v2.webp";
import frutaLegumes from "@/assets/sabores-costumes/categoria-fruta-legumes-v2.webp";
import granel from "@/assets/sabores-costumes/categoria-granel-v2.webp";
import mercearia from "@/assets/sabores-costumes/categoria-mercearia-v2.webp";
import queijosCharcutaria from "@/assets/sabores-costumes/categoria-queijos-charcutaria-v2.webp";

export const loja = {
  nome: "Sabores E Costumes",
  nomeCompleto: "Sabores E Costumes - Luis Miguel Santos Gomes",
  categoria: "Mercearia",
  resumo:
    "Mercearia local com bacalhau, fruta, legumes, vinhos, azeites, frutos secos, produtos a granel e essenciais para o dia a dia.",
  morada: "Estrada Nacional 9, 16, Gibraltar, 2560-122 Ponte do Rol, Portugal",
  moradaCurta: "Estrada Nacional 9, 16 · Gibraltar",
  codigoPostal: "2560-122",
  localidade: "Ponte do Rol",
  distrito: "Lisboa",
  telefone: "261 331 159",
  whatsapp: {
    numero: "351966031091",
    apresentacao: "966 031 091",
    url: "https://wa.me/351966031091",
    temporario: true,
  },
  plusCode: "3MRW+8V Pte. do Rol",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sabores+E+Costumes+-+Luis+Miguel+Santos+Gomes+Gibraltar",
  horario: [
    {
      dias: "Segunda a sexta",
      horas: "09:00–20:00",
      diasSchema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      abre: "09:00",
      fecha: "20:00",
    },
    {
      dias: "Sábado",
      horas: "08:30–20:00",
      diasSchema: ["Saturday"],
      abre: "08:30",
      fecha: "20:00",
    },
    {
      dias: "Domingo",
      horas: "09:00–13:00",
      diasSchema: ["Sunday"],
      abre: "09:00",
      fecha: "13:00",
    },
  ],
} as const;

export const embedUrl =
  "https://www.google.com/maps?q=Sabores%20E%20Costumes%20Luis%20Miguel%20Santos%20Gomes%2C%20Estrada%20Nacional%209%2016%2C%20Gibraltar%2C%202560-122%20Ponte%20do%20Rol%2C%20Portugal&z=17&output=embed";

export const googleRating = {
  classificacao: 4.5,
  total: 254,
  fonte: "Google",
  consultadoEm: "2026-08-04",
  url: loja.mapsUrl,
} as const;

export type CategoriaCatalogo = {
  slug:
    | "bacalhau"
    | "fruta-legumes"
    | "azeites-vinhos"
    | "granel"
    | "queijos-charcutaria"
    | "mercearia";
  nome: string;
  descricao: string;
  exemplos: readonly string[];
  imagem: string;
  alt: string;
};

export const categoriasCatalogo: readonly CategoriaCatalogo[] = [
  {
    slug: "bacalhau",
    nome: "Bacalhau e afins",
    descricao:
      "Uma seleção de cortes para os pratos de sempre, desde lombos e postas a opções desfiadas.",
    exemplos: ["Lombos", "Postas", "Desfiado", "Caras, cachaços e badanas"],
    imagem: bacalhau,
    alt: "Lombos, postas e bacalhau desfiado sobre um balcão de madeira",
  },
  {
    slug: "fruta-legumes",
    nome: "Fruta e legumes",
    descricao:
      "Produtos sazonais para a mesa do dia a dia, com destaque para citrinos, fruta e hortícolas.",
    exemplos: ["Laranjas", "Fruta da época", "Legumes", "Batata-doce"],
    imagem: frutaLegumes,
    alt: "Fruta e legumes sazonais organizados em caixas de madeira",
  },
  {
    slug: "azeites-vinhos",
    nome: "Azeites e vinhos",
    descricao:
      "Azeites e vinhos para diferentes mesas e ocasiões, incluindo referências de origem regional.",
    exemplos: ["Azeites", "Vinhos tintos", "Vinhos regionais", "Formatos familiares"],
    imagem: azeitesVinhos,
    alt: "Garrafas sem marca de azeite e vinho numa prateleira de madeira",
  },
  {
    slug: "granel",
    nome: "Frutos secos e a granel",
    descricao:
      "Frutos secos, leguminosas, arroz e cereais vendidos em formatos práticos para levar o necessário.",
    exemplos: ["Nozes e amêndoas", "Feijão e grão", "Arroz", "Cereais"],
    imagem: granel,
    alt: "Frutos secos, leguminosas e cereais em dispensadores e sacos de papel",
  },
  {
    slug: "queijos-charcutaria",
    nome: "Queijos e charcutaria",
    descricao:
      "Queijos, enchidos e produtos de charcutaria para petiscos, refeições e ocasiões especiais.",
    exemplos: ["Queijos", "Chouriço", "Enchidos", "Charcutaria"],
    imagem: queijosCharcutaria,
    alt: "Seleção de queijos e enchidos portugueses num balcão",
  },
  {
    slug: "mercearia",
    nome: "Mercearia do dia a dia",
    descricao:
      "Pão, ovos, conservas, arroz, leguminosas e outros essenciais para completar a despensa.",
    exemplos: ["Pão", "Ovos", "Conservas", "Produtos essenciais"],
    imagem: mercearia,
    alt: "Pão, ovos, leguminosas e produtos essenciais de mercearia",
  },
] as const;

export type AvaliacaoDestaque = {
  autor: string;
  estrelas: number;
  excerto: string;
  quando: string;
  fonteUrl: string;
};

export const avaliacoesDestaque: readonly AvaliacaoDestaque[] = [
  {
    autor: "António Gascão",
    estrelas: 4,
    excerto: "Tem de tudo um pouco, mas destaco a variedade de bacalhaus…",
    quando: "editada há 4 anos",
    fonteUrl: loja.mapsUrl,
  },
  {
    autor: "Erm Alves",
    estrelas: 5,
    excerto: "Atendimento muito simpático, com muita variedade de fruta…",
    quando: "há 2 anos",
    fonteUrl: loja.mapsUrl,
  },
  {
    autor: "Ricardo Rocha",
    estrelas: 5,
    excerto: "Frutas e legumes sempre fresquinhos. Bons preços…",
    quando: "há 5 anos",
    fonteUrl: loja.mapsUrl,
  },
] as const;

export const disponibilidade =
  "A seleção apresentada é representativa. A disponibilidade pode variar — confirme em loja.";

export const destaquesSemanaFallback = [
  {
    id: -1,
    title: "Bacalhau para os pratos de sempre",
    description: "Diferentes cortes para preparar receitas tradicionais e refeições em família.",
    category_slug: "bacalhau",
    availability_label: "Seleção representativa — confirme a disponibilidade em loja.",
    is_published: true,
    sort_order: 10,
    created_by: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: -2,
    title: "Fruta e legumes da época",
    description: "Cores e sabores sazonais para completar as compras da semana.",
    category_slug: "fruta-legumes",
    availability_label: "A variedade muda ao longo da época.",
    is_published: true,
    sort_order: 20,
    created_by: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: -3,
    title: "Essenciais para a despensa",
    description: "Produtos práticos para as refeições e necessidades do dia a dia.",
    category_slug: "mercearia",
    availability_label: "Disponibilidade variável — confirme em loja.",
    is_published: true,
    sort_order: 30,
    created_by: null,
    created_at: "",
    updated_at: "",
  },
] as const;
