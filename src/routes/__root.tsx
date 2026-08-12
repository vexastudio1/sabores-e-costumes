import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import heroAtendimentoLocal from "@/assets/sabores-costumes/hero-atendimento-local.webp";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { loja } from "@/lib/site-data";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import appCss from "../styles.css?url";

function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: loja.nomeCompleto,
    description: loja.resumo,
    telephone: `+351 ${loja.telefone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Estrada Nacional 9, 16",
      postalCode: loja.codigoPostal,
      addressLocality: loja.localidade,
      addressRegion: loja.distrito,
      addressCountry: "PT",
    },
    hasMap: loja.mapsUrl,
    openingHoursSpecification: loja.horario.flatMap((periodo) =>
      periodo.diasSchema.map((dia) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${dia}`,
        opens: periodo.abre,
        closes: periodo.fecha,
      })),
    ),
  };
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-background px-5 py-16">
      <div className="max-w-lg text-center">
        <p className="font-display text-8xl leading-none text-accent">404</p>
        <h1 className="mt-5 font-display text-4xl text-primary">Esta página não existe</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          O endereço pode estar incorreto ou a página pode ter mudado.
        </p>
        <Button asChild className="mt-7">
          <Link to="/">Voltar ao início</Link>
        </Button>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-background px-5 py-16">
      <div className="max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Ocorreu um problema
        </p>
        <h1 className="mt-4 font-display text-4xl text-primary">A página não carregou</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Pode tentar novamente ou regressar à página inicial.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Tentar novamente
          </Button>
          <Button asChild variant="outline">
            <a href="/">Voltar ao início</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${loja.nome} — mercearia local em Ponte do Rol` },
      {
        name: "description",
        content: loja.resumo,
      },
      { property: "og:site_name", content: loja.nome },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_PT" },
      { property: "og:image", content: heroAtendimentoLocal },
      {
        property: "og:image:alt",
        content:
          "Atendimento próximo numa mercearia com bacalhau, pão, fruta, legumes, azeite e frutos secos",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#123C2D" },
      { name: "geo.region", content: "PT-11" },
      { name: "geo.placename", content: "Ponte do Rol" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Manrope:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-PT">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessJsonLd()) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <WhatsAppButton />
        <SiteFooter />
        <Toaster position="top-center" richColors />
      </div>
    </QueryClientProvider>
  );
}
