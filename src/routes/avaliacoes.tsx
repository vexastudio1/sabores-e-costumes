import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { avaliacoesDestaque, googleRating } from "@/lib/site-data";

export const Route = createFileRoute("/avaliacoes")({
  head: () => ({
    meta: [
      { title: "Avaliações — Sabores E Costumes" },
      {
        name: "description",
        content:
          "Classificação pública e excertos de avaliações da mercearia Sabores E Costumes no Google.",
      },
      { property: "og:title", content: "Avaliações — Sabores E Costumes" },
      {
        property: "og:description",
        content: "Veja a classificação e opiniões públicas sobre a mercearia.",
      },
      { property: "og:url", content: "/avaliacoes" },
    ],
    links: [{ rel: "canonical", href: "/avaliacoes" }],
  }),
  component: Avaliacoes,
});

function Avaliacoes() {
  return (
    <>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Avaliações públicas
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.96] text-primary sm:text-7xl">
              A opinião de quem visita a loja
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/76 sm:text-lg">
              Os clientes destacam a variedade de bacalhau, a fruta e os legumes, assim como o
              atendimento próximo.
            </p>
          </div>

          <a
            href={googleRating.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 border-l-2 border-accent pl-5"
            aria-label={`${googleRating.classificacao.toLocaleString("pt-PT")} em 5 no Google, ${googleRating.total} avaliações`}
          >
            <span className="font-display text-6xl leading-none text-primary">
              {googleRating.classificacao.toLocaleString("pt-PT", {
                minimumFractionDigits: 1,
              })}
            </span>
            <span>
              <span className="flex gap-1 text-rating" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-5 fill-current" />
                ))}
              </span>
              <span className="mt-2 block text-sm text-muted-foreground">
                {googleRating.total} avaliações no Google
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {avaliacoesDestaque.map((avaliacao) => (
            <Card key={avaliacao.autor}>
              <CardHeader>
                <div
                  className="flex gap-1 text-rating"
                  aria-label={`${avaliacao.estrelas} estrelas`}
                >
                  {Array.from({ length: avaliacao.estrelas }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <blockquote className="font-display text-2xl leading-snug text-primary">
                  “{avaliacao.excerto}”
                </blockquote>
              </CardContent>
              <CardFooter className="mt-auto flex-col items-start border-t border-border pt-5 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{avaliacao.autor}</span>
                <span>{avaliacao.quando} · Google</span>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Excertos breves de avaliações públicas. Classificação consultada em{" "}
            <time dateTime={googleRating.consultadoEm}>4 de agosto de 2026</time>; os valores podem
            mudar no perfil da loja.
          </p>
          <Button asChild>
            <a href={googleRating.url} target="_blank" rel="noopener noreferrer">
              Ver todas as avaliações
              <ExternalLink data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
