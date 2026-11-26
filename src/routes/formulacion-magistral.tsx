import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/formulacion-magistral")({
  head: () => ({
    meta: [
      { title: "Formulación Magistral en Madrid | Farmacia Bellido" },
      {
        name: "description",
        content:
          "Laboratorio de fórmulas magistrales en Madrid con normas GMP y BPF europeas. Elaboración para pacientes, farmacias y profesionales sanitarios.",
      },
      { property: "og:title", content: "Formulación Magistral en Madrid | Farmacia Bellido" },
      {
        property: "og:description",
        content: "Elaboración de fórmulas magistrales y preparados oficinales con máxima calidad.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FormulacionMagistral,
});

const publicos = [
  {
    question: "¿Eres un paciente y te han prescrito una fórmula magistral?",
    cta: "Fórmulas para clientes",
  },
  {
    question: "¿Eres una farmacia y necesitas una fórmula magistral?",
    cta: "Formulación magistral",
  },
  { question: "¿Eres un profesional sanitario?", cta: "Fórmulas para profesionales" },
];

const galeria = ["/images/lab-1.jpg", "/images/lab-2.jpg", "/images/lab-3.jpg", "/images/lab-4.jpg"];

function FormulacionMagistral() {
  return (
    <SiteLayout>
      <PageHero title="Formulación Magistral" image="/images/serv-formulacion.jpg" />

       <section className="mx-auto max-w-4xl px-5 py-10 sm:px-6 sm:py-14">
        <h2 className="section-title text-center text-2xl md:text-3xl">
          Nuestra experiencia avala nuestro trabajo
        </h2>
        <p className="mt-8 text-muted-foreground">
          La Farmacia Bellido pone a tu disposición la elaboración de Fórmulas Magistrales en
          Madrid, cumpliendo con los máximos estándares de calidad —Normas GMP y BPF europeas— con
          certificados de cualificación emitidos por las más prestigiosas empresas especializadas en
          auditorías de calidad de laboratorios farmacéuticos.
        </p>
        <p className="mt-6 text-muted-foreground">
          Estamos especializados en la elaboración de medicamentos individualizados (Fórmulas
          Magistrales), los cuales son prescritos por médicos, odontólogos, veterinarios y
          podólogos, como son los Preparados Oficinales descritos en el Formulario Nacional.
        </p>
      </section>

      <section className="bg-surface py-14">
         <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:gap-8">
          {publicos.map((p) => (
            <article
              key={p.cta}
               className="flex min-w-0 flex-col items-center rounded-xl bg-card p-6 text-center shadow-card sm:p-8"
            >
              <h3 className="font-display text-base font-bold uppercase leading-snug">
                {p.question}
              </h3>
              <Button asChild variant="outline" className="mt-6 h-auto min-h-12 max-w-full whitespace-normal text-xs">
                <a href="https://farmacia-bellido.davinchi.es/" target="_blank" rel="noopener noreferrer">
                  {p.cta}<ExternalLink className="shrink-0" />
                </a>
              </Button>
            </article>
          ))}
        </div>
      </section>

       <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <h2 className="section-title mb-10 text-center text-xl md:text-2xl">
          Conoce nuestro laboratorio en nuestra galería de imágenes
        </h2>
         <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {galeria.map((src) => (
            <img
              key={src}
              src={src}
              alt="Laboratorio de fórmulas magistrales de Farmacia Bellido"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-card"
            />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
