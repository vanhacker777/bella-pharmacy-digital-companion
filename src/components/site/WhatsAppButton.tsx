import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/34640116249"
      target="_blank"
      rel="noreferrer"
      aria-label="Chatea con nosotros por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-brand-light px-4 py-3 text-accent-foreground shadow-card transition-transform hover:scale-105"
    >
      <MessageCircle className="size-6" />
      <span className="hidden font-display text-xs font-semibold uppercase tracking-widest sm:inline">
        Chatea con nosotros
      </span>
    </a>
  );
}
