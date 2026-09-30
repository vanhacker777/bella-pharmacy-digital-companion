import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/noticias")({
  head: () => ({
    meta: [
      { title: "Noticias y consejos de salud | Farmacia Bellido" },
      {
        name: "description",
        content:
          "Artículos y consejos de la Farmacia Bellido sobre fórmulas magistrales, salud bucal y cuidado diario.",
      },
      { property: "og:title", content: "Noticias y consejos de salud | Farmacia Bellido" },
      {
        property: "og:description",
        content: "Blog de la Farmacia Bellido: fórmulas magistrales y consejos de salud.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Noticias,
});

const posts = [
  {
    title: "¿Qué es una fórmula magistral y por qué es tan importante?",
    image: "/images/lab-1.jpg",
    excerpt:
      "Un medicamento preparado a medida para un paciente concreto, con la dosis y la forma farmacéutica que necesita.",
  },
  {
    title: "Cómo se elabora una fórmula magistral en un laboratorio",
    image: "/images/lab-2.jpg",
    excerpt:
      "Del pesaje de las materias primas al control de calidad final: así trabajamos en nuestro laboratorio.",
  },
  {
    title: "10 consejos para cuidar tu salud bucal y general",
    image: "/images/cat-bucal.jpg",
    excerpt:
      "Pequeños hábitos diarios que marcan la diferencia en tu higiene bucodental y en tu bienestar.",
  },
  {
    title: "Fitoterapia: cuidarse con el apoyo de lo natural",
    image: "/images/hero-2.jpg",
    excerpt:
      "Te asesoramos sobre plantas medicinales y complementos naturales adecuados para cada caso.",
  },
];

function Noticias() {
  return (
    <SiteLayout>
      <PageHero title="Noticias" image="/images/hero-1.jpg" />

       <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
         <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-10">
          {posts.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-xl bg-card shadow-card">
               <img src={p.image} alt={p.title} className="aspect-[4/3] w-full object-cover sm:aspect-auto sm:h-56" />
               <div className="p-5 sm:p-6">
                <h2 className="font-display text-lg font-bold">{p.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
