import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { PharmacyCategories, PharmacyOriginalLinks, PharmacyServices } from "@/components/site/PharmacyContent";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/farmacia")({
  head: () => ({
    meta: [
      { title: "Servicios y productos de farmacia | Farmacia Esther Bellido Madrid" },
      { name: "description", content: "Tu farmacia en Avenida Reina Victoria, 25, Madrid. Formulación magistral, sistema personalizado de dosificación, dermocosmética y productos para tu salud." },
      { property: "og:title", content: "Tu farmacia en Madrid | Farmacia Esther Bellido" },
      { property: "og:description", content: "Atención farmacéutica, laboratorio magistral y cuidados para tu salud y bienestar en Avenida Reina Victoria, 25." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Farmacia,
});

function Farmacia() {
  return (
    <SiteLayout>
      <PageHero title="Farmacia Esther Bellido" image="/images/serv-dermo.jpg" />
      <section className="mx-auto max-w-4xl px-5 py-10 text-center sm:px-6 sm:py-14">
        <h2 className="section-title text-2xl md:text-3xl">Muy cerca de ti, cada día</h2>
        <p className="mt-6 text-lg text-muted-foreground">Somos tu farmacia en Avenida Reina Victoria, 25, Madrid. Nuestro laboratorio de formulación magistral es parte de una atención farmacéutica cercana, que también te acompaña en el cuidado diario de tu salud.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="min-h-12"><Link to="/contacto"><MapPin />Visítanos en Madrid</Link></Button>
          <Button asChild variant="outline" className="min-h-12"><a href="tel:915543712"><Phone />91 554 37 12</a></Button>
        </div>
      </section>
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="section-title mb-8 text-2xl md:text-3xl">Servicios de nuestra farmacia</h2>
          <PharmacyServices />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <h2 className="section-title text-2xl md:text-3xl">Productos para cuidarte</h2>
        <p className="mb-8 mt-4 text-muted-foreground">Consulta con nuestro equipo sobre los productos que necesitas y su disponibilidad en la farmacia.</p>
        <PharmacyCategories />
        <PharmacyOriginalLinks />
        <div className="mt-8"><Button asChild variant="outline" className="min-h-12"><Link to="/contacto">Consulta con nuestro equipo</Link></Button></div>
      </section>
    </SiteLayout>
  );
}