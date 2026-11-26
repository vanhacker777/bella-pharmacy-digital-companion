import { Clock, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-8 rounded-t-3xl bg-topbar text-topbar-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-2 md:grid-cols-3 md:gap-10 md:py-14">
        <div>
          <Phone className="mb-3 size-6 text-brand-light" />
          <p className="font-display text-base font-semibold text-topbar-foreground sm:text-lg">
            915543712 – 640116249
          </p>
          <a
            href="mailto:info@farmaciabellido.es"
            className="mt-2 inline-block text-sm opacity-90 hover:opacity-100"
          >
            info@farmaciabellido.es
          </a>
        </div>

        <div>
          <Clock className="mb-3 size-6 text-brand-light" />
          <p className="font-display font-semibold uppercase tracking-widest text-topbar-foreground">
            Horario
          </p>
          <p className="mt-2 text-sm opacity-90">Lunes – Viernes: 09:30-20:30</p>
          <p className="text-sm opacity-90">Sábado: 10:00-14:00</p>
          <p className="text-sm opacity-90">Domingo: Cerrado</p>
        </div>

        <div>
          <MapPin className="mb-3 size-6 text-brand-light" />
          <p className="font-display font-semibold uppercase tracking-widest text-topbar-foreground">
            Localización
          </p>
          <p className="mt-2 text-sm opacity-90">Avenida Reina Victoria, 25</p>
          <p className="text-sm opacity-90">28003 – Madrid</p>
        </div>
      </div>

      <nav aria-label="Información legal" className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-3 px-6 pb-6 text-sm">
        <a href="https://farmaciabellido.es/aviso-legal/" target="_blank" rel="noopener noreferrer" className="hover:underline">Aviso legal</a>
        <a href="https://farmaciabellido.es/politica-de-privacidad/" target="_blank" rel="noopener noreferrer" className="hover:underline">Política de privacidad</a>
        <a href="https://farmaciabellido.es/politica-de-cookies/" target="_blank" rel="noopener noreferrer" className="hover:underline">Política de cookies</a>
        <a href="https://farmaciabellido.es/personalizar-cookies/" target="_blank" rel="noopener noreferrer" className="hover:underline">Cookies de la web original</a>
      </nav>
      <div className="border-t border-topbar-foreground/10 py-4 text-center text-[11px] uppercase tracking-widest opacity-70">
        Farmacia Esther Bellido · Laboratorio de fórmulas magistrales · Madrid
      </div>
    </footer>
  );
}
