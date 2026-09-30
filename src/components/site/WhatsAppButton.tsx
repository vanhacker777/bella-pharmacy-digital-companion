import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/34640116249"
      target="_blank"
      rel="noreferrer"
      aria-label="Chatea con nosotros por WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-brand-light text-accent-foreground shadow-card transition-transform hover:scale-105 sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:gap-3 sm:px-4 sm:py-3"
    >
      <MessageCircle className="size-6" />
      <span className="hidden font-display text-xs font-semibold uppercase tracking-widest sm:inline">
        Chatea con nosotros
      </span>
    </a>
  );
}
