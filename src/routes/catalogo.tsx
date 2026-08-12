import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin, Phone, ShoppingBasket } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useHighlights } from "@/hooks/use-highlights";
import {
  categoriasCatalogo,
  destaquesSemanaFallback,
  loja,
  type CategoriaCatalogo,
} from "@/lib/site-data";

type CatalogoSearch = {
  categoria?: CategoriaCatalogo["slug"];
};

function isCategoriaSlug(valor: string): valor is CategoriaCatalogo["slug"] {
  return categoriasCatalogo.some((categoria) => categoria.slug === valor);
}

export const Route = createFileRoute("/catalogo")({
  validateSearch: (search: Record<string, unknown>): CatalogoSearch => ({
    categoria:
      typeof search.categoria === "string" && isCategoriaSlug(search.categoria)
        ? search.categoria
        : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Catálogo — Sabores E Costumes" },
      {
        name: "description",
        content:
          "Conheça uma seleção representativa das categorias da mercearia familiar Sabores E Costumes, em Ponte do Rol.",
      },
      { property: "og:title", content: "Catálogo — Sabores E Costumes" },
      {
        property: "og:description",
        content: "Bacalhau, frescos, azeites, vinhos, produtos a granel e mercearia.",
      },
      { property: "og:url", content: "/catalogo" },
    ],
    links: [{ rel: "canonical", href: "/catalogo" }],
  }),
  component: Catalogo,
});

function Catalogo() {
  const { categoria } = Route.useSearch();
  const navigate = Route.useNavigate();
  const filtro = categoria ?? "todas";
  const lista = categoria
    ? categoriasCatalogo.filter((item) => item.slug === categoria)
    : categoriasCatalogo;
  const { data: destaquesRemotos } = useHighlights();
  const destaques = destaquesRemotos ?? destaquesSemanaFallback;

  return (
    <>
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-7 xl:grid-cols-[340px_1fr] xl:items-end">
            <div>
              <h1 className="font-display text-5xl leading-[0.98] text-primary sm:text-6xl">
                O que encontra na loja
              </h1>
              <p className="mt-4 max-w-md leading-relaxed text-foreground/70">
                Uma seleção representativa dos produtos disponíveis na nossa mercearia familiar.
              </p>
            </div>

            <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 xl:mx-0 xl:px-0">
              <h2 className="sr-only">Filtrar categorias</h2>
              <ToggleGroup
                type="single"
                variant="outline"
                value={filtro}
                onValueChange={(valor) => {
                  if (!valor) return;
                  void navigate({
                    search:
                      valor === "todas" ? {} : { categoria: valor as CategoriaCatalogo["slug"] },
                    replace: true,
                  });
                }}
                className="w-max min-w-full justify-start gap-2"
                aria-label="Filtrar catálogo por categoria"
              >
                <ToggleGroupItem
                  value="todas"
                  aria-label="Mostrar todas as categorias"
                  className="h-11 shrink-0 rounded-lg px-4 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                  <ShoppingBasket className="size-4" aria-hidden="true" />
                  Todas
                </ToggleGroupItem>
                {categoriasCatalogo.map((item) => (
                  <ToggleGroupItem
                    key={item.slug}
                    value={item.slug}
                    aria-label={`Mostrar ${item.nome}`}
                    className="h-11 shrink-0 rounded-lg px-4 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    {item.nome}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
        <p className="sr-only" aria-live="polite">
          {lista.length === 1
            ? "1 categoria apresentada"
            : `${lista.length} categorias apresentadas`}
        </p>

        <div className={`grid gap-6 lg:gap-7 ${lista.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {lista.map((item) => {
            const destaque = destaques.find((entry) => entry.category_slug === item.slug);

            return (
              <article
                key={item.slug}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[0_18px_50px_-44px_rgba(18,60,45,0.55)] sm:grid sm:grid-cols-[1.12fr_0.88fr]"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.imagem}
                    alt={item.alt}
                    width={1448}
                    height={1086}
                    loading="lazy"
                    className="aspect-[4/3] size-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="flex flex-col p-5 sm:p-6">
                  <h2 className="font-display text-3xl leading-tight text-primary">{item.nome}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.descricao}
                  </p>
                  <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-foreground/78 sm:grid-cols-1">
                    {item.exemplos.map((exemplo) => (
                      <li key={exemplo} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-leaf" aria-hidden="true" />
                        <span>{exemplo}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-lg border border-border/70 bg-secondary/45 px-3 py-3 text-xs leading-relaxed text-muted-foreground sm:mt-auto">
                    {destaque && <p className="mb-1 font-bold text-primary">{destaque.title}</p>}
                    <p>
                      {destaque?.availability_label ??
                        "Disponibilidade variável — confirme em loja."}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 rounded-2xl border border-border/70 bg-secondary/55 p-6 sm:p-8 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-leaf/25 bg-card text-leaf">
              <ShoppingBasket className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-3xl leading-tight text-primary">
                Procura algo específico?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                A nossa equipa está disponível para ajudar. Ligue antes de se deslocar para
                confirmar a disponibilidade.
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="h-12">
            <a href={`tel:${loja.telefone.replace(/\s/g, "")}`}>
              <Phone data-icon="inline-start" />
              Ligar para a loja
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-12">
            <a href={loja.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin data-icon="inline-start" />
              Como chegar
              <ArrowRight data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
