import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import logoSaboresCostumes from "@/assets/sabores-costumes/logo-sabores-costumes.webp";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { loja } from "@/lib/site-data";

const links = [
  { to: "/", label: "Início" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre nós" },
  { to: "/avaliacoes", label: "Avaliações" },
  { to: "/contactos", label: "Contactos" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/96 backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] max-w-[1480px] items-center justify-between gap-6 px-5 sm:px-8 lg:min-h-20">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-primary sm:gap-3"
          aria-label={`${loja.nome}, início`}
        >
          <img
            src={logoSaboresCostumes}
            alt=""
            width={768}
            height={768}
            className="h-12 w-12 rounded-md object-cover sm:h-[3.5rem] sm:w-[3.5rem]"
          />
          <span className="font-display text-[1.35rem] leading-none sm:text-[1.7rem] lg:text-[2rem]">
            {loja.nome}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              activeProps={{
                className:
                  "text-primary after:absolute after:inset-x-3 after:-bottom-[1.7rem] after:h-0.5 after:bg-leaf",
              }}
              className="relative px-3 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild size="lg" className="h-11 px-7 text-sm">
            <Link to="/catalogo">Ver catálogo</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[88%] flex-col bg-background sm:max-w-sm">
            <SheetHeader className="text-left">
              <SheetTitle className="font-display text-3xl text-primary">{loja.nome}</SheetTitle>
              <SheetDescription>Mercearia local em Gibraltar, Ponte do Rol.</SheetDescription>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1" aria-label="Navegação móvel">
              {links.map((link) => (
                <SheetClose asChild key={link.to}>
                  <Link
                    to={link.to}
                    activeOptions={{ exact: link.to === "/" }}
                    activeProps={{ className: "bg-secondary text-primary" }}
                    className="rounded-md px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <SheetClose asChild>
              <Button asChild size="lg" className="mt-auto">
                <Link to="/catalogo">Explorar catálogo</Link>
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
