import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import equipaFachada from "@/assets/banner-principal.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { categoriasCatalogo, disponibilidade, loja } from "@/lib/site-data";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre nós — Sabores E Costumes" },
      {
        name: "description",
        content:
          "Conheça a identidade da Sabores E Costumes, uma mercearia local de proximidade em Gibraltar, Ponte do Rol.",
      },
      { property: "og:title", content: "Sobre nós — Sabores E Costumes" },
      {
        property: "og:description",
        content: "Mais do que uma loja: sabores, proximidade e escolhas para todos os dias.",
      },
      { property: "og:url", content: "/sobre" },
    ],
    links: [{ rel: "canonical", href: "/sobre" }],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Sobre nós
              </p>
              <h1 className="mt-4 max-w-[13ch] font-display text-5xl leading-[0.98] text-primary sm:text-7xl">
                Uma loja feita de proximidade
              </h1>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-base leading-relaxed text-foreground/76 sm:text-lg">
                A Sabores E Costumes é uma mercearia local em Gibraltar, Ponte do Rol. Um lugar
                pensado para as compras do quotidiano, com uma seleção variada e um atendimento
                próximo de quem entra pela porta.
              </p>
              <div className="flex items-start gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{loja.morada}</span>
              </div>
            </div>
          </div>

          <figure className="mt-10 overflow-hidden rounded-[1.75rem] bg-muted sm:mt-14 sm:rounded-[2.5rem]">
            <img
              src={equipaFachada}
              alt="Fachada de uma mercearia com cinco pessoas junto ao letreiro Mais do que vizinhos, somos família"
              width={1600}
              height={900}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="border-t border-border bg-card px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-7">
              Uma imagem que traduz a identidade que queremos preservar: confiança, proximidade e
              espírito de comunidade.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <h2 className="max-w-[12ch] font-display text-4xl leading-tight sm:text-6xl">
            Mais do que vizinhos, partilhamos o dia a dia.
          </h2>
          <div>
            <p className="max-w-2xl text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
              Há lojas que fazem parte da rotina. Da lista rápida para casa aos ingredientes dos
              pratos de sempre, queremos que cada visita seja simples, familiar e próxima.
            </p>
            <dl className="mt-10 grid gap-7 sm:grid-cols-3">
              <div className="border-t border-primary-foreground/25 pt-5">
                <dt className="font-display text-2xl">Proximidade</dt>
                <dd className="mt-2 text-sm leading-relaxed text-primary-foreground/68">
                  Uma mercearia local, no caminho de quem vive e trabalha na região.
                </dd>
              </div>
              <div className="border-t border-primary-foreground/25 pt-5">
                <dt className="font-display text-2xl">Variedade</dt>
                <dd className="mt-2 text-sm leading-relaxed text-primary-foreground/68">
                  Escolhas para a despensa, para as refeições e para ocasiões especiais.
                </dd>
              </div>
              <div className="border-t border-primary-foreground/25 pt-5">
                <dt className="font-display text-2xl">Sabores de sempre</dt>
                <dd className="mt-2 text-sm leading-relaxed text-primary-foreground/68">
                  Ingredientes ligados à mesa portuguesa, do bacalhau aos enchidos.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="font-display text-4xl text-primary sm:text-5xl">
              O que encontra na loja
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Uma seleção representativa para completar a despensa e trazer à mesa os sabores do
              quotidiano.
            </p>
          </div>
          <Button asChild variant="link" className="px-0">
            <Link to="/catalogo">
              Explorar catálogo
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoriasCatalogo.map((categoria) => (
            <Card
              key={categoria.slug}
              className="group relative isolate overflow-hidden bg-card/20"
            >
              <img
                src={categoria.imagem}
                alt=""
                width={1448}
                height={1086}
                loading="lazy"
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover opacity-[0.5] saturate-[1.12] contrast-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-card/44 via-card/36 to-card/20"
                aria-hidden="true"
              />
              <CardHeader className="relative z-10">
                <CardTitle>
                  <h3 className="font-display text-2xl font-normal text-primary">
                    {categoria.nome}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {categoria.descricao}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{disponibilidade}</p>
      </section>
    </>
  );
}
