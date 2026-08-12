import { createFileRoute } from "@tanstack/react-router";
import { Clock3, ExternalLink, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { embedUrl, loja } from "@/lib/site-data";

export const Route = createFileRoute("/contactos")({
  head: () => ({
    meta: [
      { title: "Contactos e localização — Sabores E Costumes" },
      {
        name: "description",
        content:
          "Morada, telefone, mapa e horário da Sabores E Costumes, em Gibraltar, Ponte do Rol.",
      },
      { property: "og:title", content: "Contactos — Sabores E Costumes" },
      {
        property: "og:description",
        content: "Veja como chegar, o horário e o telefone da mercearia.",
      },
      { property: "og:url", content: "/contactos" },
    ],
    links: [{ rel: "canonical", href: "/contactos" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GroceryStore",
          name: loja.nome,
          legalName: loja.nomeCompleto,
          description: loja.resumo,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Estrada Nacional 9, 16",
            postalCode: loja.codigoPostal,
            addressLocality: loja.localidade,
            addressRegion: loja.distrito,
            addressCountry: "PT",
          },
          hasMap: loja.mapsUrl,
          telephone: `+351 ${loja.telefone}`,
          openingHoursSpecification: loja.horario.map((item) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: item.diasSchema,
            opens: item.abre,
            closes: item.fecha,
          })),
        }),
      },
    ],
  }),
  component: Contactos,
});

function Contactos() {
  return (
    <>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Contactos</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.96] text-primary sm:text-7xl">
            Passe pela loja
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/76 sm:text-lg">
            Encontre a Sabores E Costumes na Estrada Nacional 9, em Gibraltar. Para confirmar um
            produto antes de se deslocar, ligue para a loja.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-display text-2xl font-normal text-primary">
                <MapPin className="size-5 text-accent" aria-hidden="true" />
                Morada
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{loja.morada}</p>
              <p className="mt-2 text-xs text-muted-foreground">Plus Code: {loja.plusCode}</p>
              <Button asChild className="mt-5">
                <a href={loja.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Como chegar
                  <ExternalLink data-icon="inline-end" />
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-display text-2xl font-normal text-primary">
                <Clock3 className="size-5 text-accent" aria-hidden="true" />
                Horário
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {loja.horario.map((item) => (
                  <li key={item.dias} className="flex justify-between gap-6">
                    <span>{item.dias}</span>
                    <span className="font-semibold text-foreground">{item.horas}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-display text-2xl font-normal text-primary">
                <Phone className="size-5 text-accent" aria-hidden="true" />
                Telefone
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={`tel:${loja.telefone.replace(/\s/g, "")}`}
                className="font-display text-3xl text-primary underline decoration-accent decoration-2 underline-offset-4"
              >
                {loja.telefone}
              </a>
            </CardContent>
          </Card>
        </div>

        <div className="min-h-[520px] overflow-hidden rounded-xl border border-border bg-card">
          <iframe
            title={`Mapa com a localização de ${loja.nome}`}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[520px] w-full"
          />
        </div>
      </section>
    </>
  );
}
