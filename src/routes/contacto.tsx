import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | Farmacia Bellido Madrid" },
      {
        name: "description",
        content:
          "Farmacia Bellido, Avenida Reina Victoria 25, 28003 Madrid. Teléfono 91 554 37 12. Escríbenos y te responderemos lo antes posible.",
      },
      { property: "og:title", content: "Contacto | Farmacia Bellido Madrid" },
      {
        property: "og:description",
        content: "Avenida Reina Victoria 25, Madrid. Teléfono 91 554 37 12.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <PageHero title="Contacto" image="/images/serv-dermo.jpg" />

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="section-title text-xl md:text-2xl">Localización</h2>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-brand" />
              Avenida Reina Victoria, 25 — 28003 Madrid
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-brand" />
              <a href="tel:915543712" className="hover:text-brand">
                91 554 37 12
              </a>{" "}
              · 640 116 249
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-5 shrink-0 text-brand" />
              <a href="mailto:info@farmaciabellido.es" className="hover:text-brand">
                info@farmaciabellido.es
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-brand" />
              <span>
                Lunes – Viernes: 09:30-20:30
                <br />
                Sábado: 10:00-14:00
                <br />
                Domingo: Cerrado
              </span>
            </li>
          </ul>

          <iframe
            title="Mapa de la Farmacia Bellido"
            className="mt-8 h-64 w-full rounded-xl border border-border"
            loading="lazy"
            src="https://www.google.com/maps?q=Avenida%20Reina%20Victoria%2025%2C%2028003%20Madrid&output=embed"
          />
        </div>

        <div>
          <h2 className="section-title text-xl md:text-2xl">
            Rellene el formulario y le responderemos lo antes posible
          </h2>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input
              required
              placeholder="Nombre"
              className="w-full rounded-md border border-input bg-background px-4 py-3 outline-none focus:border-brand"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full rounded-md border border-input bg-background px-4 py-3 outline-none focus:border-brand"
            />
            <input
              placeholder="Teléfono"
              className="w-full rounded-md border border-input bg-background px-4 py-3 outline-none focus:border-brand"
            />
            <textarea
              required
              rows={6}
              placeholder="Mensaje"
              className="w-full rounded-md border border-input bg-background px-4 py-3 outline-none focus:border-brand"
            />
            <button type="submit" className="btn-solid-brand text-xs">
              Enviar
            </button>
            {sent && (
              <p className="text-sm text-brand">
                Gracias por escribirnos, le responderemos lo antes posible.
              </p>
            )}
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
