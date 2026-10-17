import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { title: "Formulación magistral", image: "/images/serv-formulacion.jpg", text: "Nuestro laboratorio elabora medicamentos individualizados para pacientes, farmacias y profesionales sanitarios.", laboratory: true },
  { title: "Sistema personalizado de dosificación", image: "/images/serv-dosificacion.jpg", text: "Consulta con nuestro equipo sobre la organización de tu medicación y el sistema personalizado de dosificación.", laboratory: false },
  { title: "Dermocosmética", image: "/images/serv-dermo.jpg", text: "Asesoramiento farmacéutico para elegir los cuidados más adecuados para tu piel.", laboratory: false },
];

const categories = [
  { title: "Salud bucal", image: "/images/cat-bucal.jpg" },
  { title: "Productos naturales", image: "/images/cat-natural.webp" },
  { title: "Cuidado infantil", image: "/images/cat-infantil.jpeg" },
  { title: "Higiene", image: "/images/cat-higiene.webp" },
  { title: "Dermocosmética", image: "/images/cat-dermo.jpg" },
  { title: "Salud y bienestar", image: "/images/cat-salud.jpg" },
];

export function PharmacyServices() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <article key={service.title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card">
          <img src={service.image} alt={service.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
          <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold">{service.title}</h3>
            <p className="mt-3 flex-1 text-muted-foreground">{service.text}</p>
            <Button asChild variant="link" className="mt-4 h-auto max-w-full whitespace-normal px-0 text-left">
              <Link to={service.laboratory ? "/formulacion-magistral" : "/contacto"}>
                {service.laboratory ? "Conoce el laboratorio" : "Consulta con la farmacia"}<ArrowRight />
              </Link>
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}

export function PharmacyCategories() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {categories.map((category) => (
        <Link key={category.title} to="/contacto" className="group min-w-0 overflow-hidden rounded-lg border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <img src={category.image} alt={category.title} loading="lazy" className="aspect-square w-full object-cover" />
          <h3 className="px-3 py-4 text-center font-display text-sm font-semibold group-hover:underline">{category.title}</h3>
        </Link>
      ))}
    </div>
  );
}

export function PharmacyHomeSection() {
  return (
    <section className="bg-surface py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="section-title text-2xl md:text-3xl">Tu farmacia, muy cerca de ti</h2>
            <p className="mt-4 text-muted-foreground">Además de nuestro laboratorio magistral, en Farmacia Esther Bellido seguimos cuidando de ti cada día: medicación, dermocosmética y productos para tu salud y bienestar.</p>
          </div>
          <Button asChild variant="outline" className="min-h-12 shrink-0">
            <Link to="/farmacia">Conoce la farmacia<ArrowRight /></Link>
          </Button>
        </div>
        <PharmacyServices />
        <h3 className="mb-6 mt-12 font-display text-xl font-bold">Productos de farmacia</h3>
        <PharmacyCategories />
        <div className="mt-8">
          <Button asChild variant="outline" className="h-auto min-h-12 max-w-full whitespace-normal py-3">
            <a href="https://wa.me/34640116249?text=Hola%2C%20quer%C3%ADa%20consultar%20sobre%20un%20producto%20de%20farmacia."><MessageCircle />Consulta un producto por WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
}