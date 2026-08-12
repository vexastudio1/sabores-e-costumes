import { Link } from "@tanstack/react-router";

import logoSaboresCostumes from "@/assets/sabores-costumes/logo-sabores-costumes.webp";
import { loja } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <img
              src={logoSaboresCostumes}
              alt={`Logótipo ${loja.nome}`}
              width={768}
              height={768}
              loading="lazy"
              className="size-16 rounded-lg bg-background object-cover"
            />
            <p className="font-display text-2xl">{loja.nome}</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/72">
            Uma mercearia familiar e próxima, com sabores de sempre e escolhas para todos os dias.
          </p>
        </div>

        <div className="text-sm">
          <p className="font-semibold">Onde estamos</p>
          <p className="mt-3 max-w-xs text-primary-foreground/72">{loja.morada}</p>
          <a
            href={loja.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-semibold text-primary-foreground underline decoration-accent decoration-2 underline-offset-4"
          >
            Ver no Google Maps
          </a>
        </div>

        <div className="text-sm">
          <p className="font-semibold">Horário</p>
          <ul className="mt-3 flex flex-col gap-1.5 text-primary-foreground/72">
            {loja.horario.map((item) => (
              <li key={item.dias} className="flex justify-between gap-4">
                <span>{item.dias}</span>
                <span>{item.horas}</span>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${loja.telefone.replace(/\s/g, "")}`}
            className="mt-3 inline-block font-semibold text-primary-foreground"
          >
            {loja.telefone}
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/16">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-primary-foreground/62 sm:px-8">
          <span>
            © {new Date().getFullYear()} {loja.nome}
          </span>
          <div className="flex gap-5">
            <Link to="/catalogo" className="transition-colors hover:text-primary-foreground">
              Catálogo
            </Link>
            <Link to="/contactos" className="transition-colors hover:text-primary-foreground">
              Contactos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
