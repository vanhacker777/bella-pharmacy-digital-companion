import { Link } from "@tanstack/react-router";
import { FlaskConical, MessageCircle, Phone } from "lucide-react";

export function WhatsAppButton() {
  return (
    <>
      <a
        href="https://wa.me/34640116249"
        target="_blank"
        rel="noreferrer"
        aria-label="Chatea con nosotros por WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-3 rounded-full bg-brand-light px-5 py-3 text-accent-foreground shadow-card transition-transform hover:scale-105 lg:flex"
      >
        <MessageCircle className="size-5" />
        <span className="font-display text-sm font-semibold">Chatea con nosotros</span>
      </a>

      <nav
        aria-label="Acciones rápidas"
        className="glass fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-2xl border border-border/70 p-1.5 shadow-card lg:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <a href="tel:915543712" className="flex min-h-12 flex-col items-center justify-center rounded-xl text-[11px] font-semibold text-brand">
          <Phone className="size-5" /> Llamar
        </a>
        <a href="https://wa.me/34640116249" target="_blank" rel="noreferrer" className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-brand text-[11px] font-semibold text-brand-foreground">
          <MessageCircle className="size-5" /> Enviar receta
        </a>
        <Link to="/formulacion-magistral" className="flex min-h-12 flex-col items-center justify-center rounded-xl text-[11px] font-semibold text-brand">
          <FlaskConical className="size-5" /> Laboratorio
        </Link>
      </nav>
    </>
  );
}
