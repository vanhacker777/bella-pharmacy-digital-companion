import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Inicio", to: "/" },
  { label: "Laboratorio Magistral", to: "/formulacion-magistral" },
  { label: "Farmacia", to: "/farmacia" },
  { label: "Blog", to: "/blog" },
  { label: "Contacto", to: "/contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-topbar text-topbar-foreground text-xs sm:text-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-2">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <a href="tel:915543712" className="flex shrink-0 items-center gap-1.5 hover:opacity-80">
              <Phone className="size-3.5 shrink-0" />
              91 554 37 12
            </a>
            <a
              href="mailto:info@farmaciabellido.es"
              className="flex min-w-0 items-center gap-1.5 hover:opacity-80"
            >
              <Mail className="size-3.5 shrink-0" />
              <span className="truncate">info@farmaciabellido.es</span>
            </a>
            <span className="hidden items-center gap-3 md:flex">
              <a href="https://www.facebook.com/farmabellido" aria-label="Facebook" className="hover:opacity-80">
                <Facebook className="size-3.5" />
              </a>
              <a href="https://www.instagram.com/farmabellido/" aria-label="Instagram" className="hover:opacity-80">
                <Instagram className="size-3.5" />
              </a>
            </span>
          </div>
          <span className="hidden shrink-0 items-center gap-2 md:flex">
            <ShoppingCart className="size-3.5" />0 elementos
          </span>
        </div>
      </div>

      <div className="bg-background shadow-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2 lg:flex lg:justify-between">
          <Link to="/" className="relative block h-16 w-40 min-w-0 shrink-0 overflow-hidden" onClick={() => setOpen(false)}>
            <img src="/images/logo.webp" alt="Farmacia Bellido" className="absolute -left-5 -top-3 w-[200px] max-w-none" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-brand [&.active]:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>

           <Button
            type="button"
             variant="ghost"
             size="icon"
             aria-label={open ? "Cerrar menú" : "Abrir menú"}
             aria-expanded={open}
             aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
             className="size-11 shrink-0 text-brand lg:hidden"
          >
             {open ? <X className="!size-6" /> : <Menu className="!size-6" />}
           </Button>
        </div>

        {open && (
          <nav id="mobile-navigation" aria-label="Navegación principal" className="max-h-[calc(100dvh-104px)] overflow-y-auto border-t border-border bg-background lg:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-border px-4 py-3 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground [&.active]:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
