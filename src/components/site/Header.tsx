import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { label: "Inicio", to: "/" },
  { label: "Formulacion Magistral", to: "/formulacion-magistral" },
  { label: "Noticias", to: "/noticias" },
  { label: "Contacto", to: "/contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-topbar text-topbar-foreground text-xs sm:text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="flex flex-wrap items-center gap-4">
            <a href="tel:915543712" className="flex items-center gap-2 hover:opacity-80">
              <Phone className="size-3.5" />
              91 554 37 12
            </a>
            <a
              href="mailto:info@farmaciabellido.es"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Mail className="size-3.5" />
              info@farmaciabellido.es
            </a>
            <span className="flex items-center gap-3">
              <a href="https://facebook.com" aria-label="Facebook" className="hover:opacity-80">
                <Facebook className="size-3.5" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" className="hover:opacity-80">
                <Instagram className="size-3.5" />
              </a>
            </span>
          </div>
          <span className="flex items-center gap-2">
            <ShoppingCart className="size-3.5" />0 elementos
          </span>
        </div>
      </div>

      <div className="bg-background shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center">
            <img src="/images/logo.webp" alt="Farmacia Bellido" className="h-11 w-auto" />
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

          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="text-brand lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-border bg-background lg:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block border-b border-border px-4 py-3 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground [&.active]:text-brand"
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
