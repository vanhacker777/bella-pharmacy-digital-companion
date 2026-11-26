import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Inicio", to: "/" },
  { label: "Laboratorio", to: "/formulacion-magistral" },
  { label: "Farmacia", to: "/farmacia" },
  { label: "Blog", to: "/blog" },
  { label: "Contacto", to: "/contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="glass sticky top-0 z-50 border-b border-border/60">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 lg:flex lg:justify-between">
        <Link to="/" className="relative block h-12 w-32 min-w-0 shrink-0 overflow-hidden" onClick={() => setOpen(false)}>
          <img src="/images/logo.webp" alt="Farmacia Bellido" className="absolute -left-4 -top-2.5 w-[160px] max-w-none" />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-muted p-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-4 py-2 font-display text-sm font-semibold text-muted-foreground transition-colors hover:text-brand [&.active]:bg-background [&.active]:text-brand [&.active]:shadow-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="tel:915543712" className="btn-solid-brand hidden !min-h-10 !px-4 text-sm lg:inline-flex">
            <Phone className="mr-2 size-4" /> 91 554 37 12
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="size-11 shrink-0 rounded-full bg-brand-soft text-brand lg:hidden"
          >
            {open ? <X className="!size-5" /> : <Menu className="!size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Navegación principal" className="h-[calc(100dvh-64px)] overflow-y-auto bg-background px-4 pb-28 pt-4 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center border-b border-border font-display text-2xl font-bold text-foreground [&.active]:text-brand"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-6 rounded-2xl bg-surface p-5 text-sm text-muted-foreground">
            <p className="font-display font-semibold text-brand">Avenida Reina Victoria, 25 · Madrid</p>
            <p className="mt-1">L–V 09:30–20:30 · S 10:00–14:00</p>
          </div>
        </nav>
      )}
    </header>
  );
}
