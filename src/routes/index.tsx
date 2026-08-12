import { createFileRoute, Link } from "@tanstack/react-router";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRight,
  Clock3,
  HandHeart,
  Leaf,
  MapPin,
  Phone,
  ShoppingBasket,
  Star,
  Fish,
  Wine,
  Package,
  Ham,
} from "lucide-react";

import atendimentoFamiliar from "@/assets/sabores-costumes/atendimento-familiar-v2.webp";
import heroBancaFrescos from "@/assets/sabores-costumes/hero-banca-frescos-v3.webp";
import { Button } from "@/components/ui/button";
import {
  avaliacoesDestaque,
  categoriasCatalogo,
  disponibilidade,
  embedUrl,
  googleRating,
  loja,
} from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabores E Costumes — mercearia familiar em Ponte do Rol" },
      {
        name: "description",
        content:
          "Uma mercearia familiar e próxima, com bacalhau, fruta, legumes, vinhos, azeites, frutos secos e essenciais em Ponte do Rol.",
      },
      { property: "og:title", content: "Sabores E Costumes — mercearia familiar" },
      {
        property: "og:description",
        content: "Sabores de sempre, atendimento próximo e escolhas para todos os dias.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

type Prova = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  href?: string;
};

const provas: Prova[] = [
  {
    icon: Star,
    label: `${googleRating.classificacao.toLocaleString("pt-PT", {
      minimumFractionDigits: 1,
    })} no Google · ${googleRating.total} avaliações`,
    href: googleRating.url,
  },
  { icon: HandHeart, label: "Atendimento próximo" },
  { icon: Leaf, label: "Escolhas para o dia a dia" },
];

function Index() {

  return (
    <>
      <section className="overflow-hidden border-b border-border/70" aria-labelledby="hero-title">
        <div className="mx-auto grid max-w-[1480px] lg:min-h-[630px] lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
          <div className="relative z-10 flex flex-col justify-center px-5 pb-10 pt-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
            <div className="mb-3 flex items-center gap-3 text-sm font-semibold text-leaf uppercase tracking-widest">
              <Leaf className="size-4 text-leaf" aria-hidden="true" />
              <span>Mercearia com tradição</span>
            </div>

            <h1
              id="hero-title"
              className="max-w-[720px] font-display text-[clamp(2.6rem,4.6vw,4.8rem)] leading-[1.02] text-primary"
            >
              Sabores de sempre. Escolhas para todos os dias.
            </h1>

            <div className="mt-4 w-full max-w-[620px]">
              <div className="mt-6 max-w-none text-base leading-relaxed text-foreground/72 sm:text-lg">
                Bacalhau, fruta, legumes, vinhos, azeites, frutos secos e mercearia, com o cuidado de
                um negócio familiar em Ponte do Rol.
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6 text-base rounded-[10px] bg-leaf text-leaf-foreground shadow hover:bg-leaf/90">
                <Link to="/catalogo">
                  Ver catálogo
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-11 px-6 text-base rounded-[10px]">
                <a href={`tel:${loja.telefone.replace(/\s/g,"")}`}>
                  <Phone data-icon="inline-start" />
                  Ligar para a loja
                </a>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[390px] sm:min-h-[500px] lg:min-h-full">
            <img
              src={heroBancaFrescos}
              alt="Banca acolhedora de uma mercearia local com fruta e legumes frescos"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[66%_52%]"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-background to-transparent lg:block"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="mx-auto max-w-[1320px] px-5 pb-5 pt-5 sm:px-8 lg:-mt-16 lg:pb-8 lg:pt-0">
          <div className="relative z-20 grid overflow-hidden rounded-xl border border-border/70 bg-card/95 shadow-[0_18px_50px_-38px_rgba(18,60,45,0.45)] backdrop-blur sm:grid-cols-3">
            {provas.map((prova, index) => {
              const Icon = prova.icon;
              const content = (
                <>
                  <Icon className="size-5 shrink-0 text-leaf" aria-hidden="true" />
                  <span>{prova.label}</span>
                </>
              );

              return prova.href ? (
                <a
                  key={prova.label}
                  href={prova.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-16 items-center justify-center gap-3 border-b border-border/60 px-5 py-4 text-center text-sm font-semibold transition-colors hover:bg-secondary/60 hover:text-primary sm:border-b-0 sm:border-r"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={prova.label}
                  className={`flex min-h-16 items-center justify-center gap-3 px-5 py-4 text-center text-sm font-semibold ${
                    index === 1 ? "border-b border-border/60 sm:border-b-0 sm:border-r" : ""
                  }`}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 pt-12 pb-8 sm:px-8 sm:pt-16 sm:pb-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-leaf">
            O QUE ENCONTRA NA LOJA
          </p>

          {/* small muted-red decorative separator */}
          <div
            className="mx-auto mt-3 h-0.5 w-14 rounded"
            style={{ backgroundColor: 'rgba(170,76,72,0.18)' }}
            aria-hidden="true"
          />

          <h2 className="mt-6 font-display text-[clamp(1.8rem,3.2vw,2.8rem)] leading-tight text-primary">
            Uma seleção pensada para
            <br className="hidden sm:block" /> as refeições e os momentos de todos os dias.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {categoriasCatalogo.map((categoria) => {
            // map icons by slug or name
            const iconMap: Record<string, any> = {
              bacalhau: Fish,
              "bacalhau-e-afins": Fish,
              "fruta-e-legumes": Leaf,
              fruta: Leaf,
              "azeites-e-vinhos": Wine,
              "frutos-secos-e-a-granel": Package,
              "queijos-e-charcutaria": Ham,
              "mercearia-do-dia-a-dia": ShoppingBasket,
            };
            // determine key by slug or normalized name
            const key = (categoria.slug || categoria.nome || "").toLowerCase();
            const Icon = iconMap[key] || Leaf;

            // descriptions mapping by slug (fall back to defaults)
            const descMap: Record<string, string> = {
              "bacalhau-e-afins": "Qualidade que respeita a tradição.",
              "fruta-e-legumes": "Frescos, da época e cheios de sabor.",
              "azeites-e-vinhos": "Os melhores sabores de Portugal e do mundo.",
              "frutos-secos-e-a-granel": "Naturalmente bons, a granel ou embalados.",
              "queijos-e-charcutaria": "A combinação perfeita entre tradição e sabor.",
              "mercearia-do-dia-a-dia": "Tudo o que precisa, sempre à mão.",
            };

            const descricao = descMap[categoria.slug] ?? categoria.alt ?? "";

            return (
              <Link
                key={categoria.slug}
                to="/catalogo"
                search={{ categoria: categoria.slug }}
                className="group flex flex-col overflow-hidden rounded-[14px] border border-border/60 bg-card transition-transform duration-300 hover:-translate-y-0.5 hover:border-leaf/45 focus-visible:outline-none"
                aria-label={`Ver categoria ${categoria.nome}`}
              >
                <div className="h-48 sm:h-56 lg:h-64 overflow-hidden bg-muted-foreground/5">
                  <img
                    src={categoria.imagem}
                    alt={categoria.alt}
                    width={1448}
                    height={1086}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5">
                  <div>
                    <Icon className="mb-2 size-5 text-leaf" aria-hidden="true" />
                    <h3 className="text-base font-display leading-snug text-primary">
                      {categoria.nome}
                    </h3>
                    {descricao ? (
                      <p className="mt-2 text-sm text-foreground/80">{descricao}</p>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-end">
                    <ArrowRight className="size-4 text-leaf transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>


      <section className="border-y border-border/70 bg-secondary/55">
        <div className="mx-auto grid max-w-[1320px] gap-0 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
          <div className="overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none">
            <img
              src={atendimentoFamiliar}
              alt="Atendimento acolhedor entre comerciante e cliente numa mercearia local"
              width={1448}
              height={1086}
              loading="lazy"
              className="aspect-[4/3] size-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center rounded-b-2xl border border-t-0 border-border/70 bg-card px-6 py-10 sm:px-10 lg:rounded-l-none lg:rounded-r-2xl lg:border-l-0 lg:border-t">
            <ShoppingBasket className="size-9 text-leaf" aria-hidden="true" />
            <h2 className="mt-5 font-display text-4xl leading-tight text-primary sm:text-5xl">
              Uma mercearia familiar e próxima
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-foreground/72">
              Um espaço de confiança para as compras do dia a dia, onde o atendimento é feito com
              atenção e cada visita é recebida com a proximidade de um negócio familiar.
            </p>
            <Button asChild variant="link" className="mt-5 w-fit px-0 text-primary">
              <Link to="/sobre">
                Conhecer a loja
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.34fr_1fr] lg:items-start">
        <div>
          <p className="font-display text-7xl leading-none text-primary">
            {googleRating.classificacao.toLocaleString("pt-PT", {
              minimumFractionDigits: 1,
            })}
          </p>
          <div className="mt-4 flex gap-1 text-rating" aria-label="4,5 em 5 estrelas">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`size-5 fill-current ${index === 4 ? "opacity-55" : ""}`}
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {googleRating.total} avaliações no Google
          </p>
          <Button asChild variant="outline" className="mt-6">
            <a href={googleRating.url} target="_blank" rel="noopener noreferrer">
              Ver todas as avaliações
            </a>
          </Button>
        </div>

        <div>
          <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl">
            O que dizem sobre nós
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {avaliacoesDestaque.map((avaliacao) => (
              <figure
                key={avaliacao.autor}
                className="rounded-xl border border-border/70 bg-card p-5"
              >
                <div
                  className="flex gap-0.5 text-rating"
                  aria-label={`${avaliacao.estrelas} em 5 estrelas`}
                >
                  {Array.from({ length: avaliacao.estrelas }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/78">
                  “{avaliacao.excerto}”
                </blockquote>
                <figcaption className="mt-5 text-xs font-semibold text-muted-foreground">
                  {avaliacao.autor} · {avaliacao.quando}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/55">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card lg:grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-6 sm:p-10">
              <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl">
                Visite-nos em Gibraltar
              </h2>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-primary">Morada</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {loja.morada}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-primary">Telefone</p>
                    <a
                      href={`tel:${loja.telefone.replace(/\s/g, "")}`}
                      className="mt-1 block text-sm text-muted-foreground hover:text-primary"
                    >
                      {loja.telefone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <Clock3 className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden="true" />
                  <div className="w-full">
                    <p className="font-bold text-primary">Horário</p>
                    <ul className="mt-2 max-w-md space-y-1 text-sm text-muted-foreground">
                      {loja.horario.map((item) => (
                        <li key={item.dias} className="flex justify-between gap-5">
                          <span>{item.dias}</span>
                          <span>{item.horas}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href={loja.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Abrir direções
                    <ArrowRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={`tel:${loja.telefone.replace(/\s/g, "")}`}>Ligar para a loja</a>
                </Button>
              </div>
            </div>
            <iframe
              title="Mapa da Sabores E Costumes"
              src={embedUrl}
              className="min-h-[340px] w-full border-0 lg:min-h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
