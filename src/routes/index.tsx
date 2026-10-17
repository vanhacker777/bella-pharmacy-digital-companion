import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PharmacyHomeSection } from "@/components/site/PharmacyContent";
import { posts } from "@/content/posts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Laboratorio de Fórmulas Magistrales en Madrid | Farmacia Bellido" },
      {
        name: "description",
        content:
           "Farmacia Esther Bellido en Madrid: laboratorio propio de fórmulas magistrales para pacientes, farmacias y profesionales sanitarios, servicios farmacéuticos y dermocosmética.",
      },
      { property: "og:title", content: "Laboratorio de Fórmulas Magistrales en Madrid | Farmacia Bellido" },
      {
        property: "og:description",
        content: "Elaboramos fórmulas magistrales a medida: sólidas, líquidas, semisólidas, colirios y estériles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const publicos = [
  {
    title: "Para pacientes",
    text: "¿Te han prescrito una fórmula magistral? La elaboramos a medida con la dosis y la forma que necesitas, sin colas ni esperas.",
    cta: "Encarga tu fórmula",
    to: "/contacto",
  },
  {
    title: "Para farmacias",
    text: "Elaboramos tus fórmulas magistrales y preparados oficinales a terceros, con la calidad de un laboratorio certificado.",
    cta: "Elaboración a terceros",
    to: "/formulacion-magistral",
  },
  {
    title: "Para profesionales sanitarios",
    text: "Médicos, odontólogos, podólogos y veterinarios: te asesoramos para prescribir la fórmula que tu paciente necesita.",
    cta: "Consulta con nosotros",
    to: "/contacto",
  },
];

const formas = [
  "Cápsulas y formas sólidas",
  "Jarabes y suspensiones",
  "Cremas, geles y pomadas",
  "Colirios y preparados estériles",
];

const pasos = [
  { n: "Paso 1", text: "Envíanos tu receta por WhatsApp, email o teléfono" },
  { n: "Paso 2", text: "La elaboramos en nuestro laboratorio certificado" },
  { n: "Paso 3", text: "Recógela en la farmacia ¡Sin colas ni esperas!" },
];

const ultimosPosts = posts.slice(0, 3);

function Index() {
  return (
    <SiteLayout>
      {/* Hero: laboratorio */}
      <section
        className="relative flex min-h-[380px] items-center justify-center bg-cover bg-center md:min-h-[520px]"
        style={{ backgroundImage: "url(/images/hero-1.jpg)" }}
      >
        <div className="absolute inset-0 bg-brand/50" />
        <div className="relative flex flex-col items-center px-5 py-16 text-center sm:px-6">
          <h1 className="max-w-4xl font-display text-2xl font-bold uppercase text-brand-foreground drop-shadow-lg sm:text-4xl md:text-5xl">
            Laboratorio de fórmulas magistrales en Madrid
          </h1>
          <p className="mt-4 max-w-2xl font-display text-sm font-semibold text-brand-foreground drop-shadow-md md:text-lg">
            Medicamentos elaborados a medida con normas GMP y BPF europeas. Para pacientes, farmacias y profesionales sanitarios.
          </p>
          <p className="mt-3 text-sm text-brand-foreground">Farmacia Esther Bellido · Avenida Reina Victoria, 25</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/34640116249"
              className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-6 font-display text-xs font-semibold uppercase text-accent-foreground"
            >
              <MessageCircle className="size-4" /> Envía tu receta por WhatsApp
            </a>
            <Link to="/formulacion-magistral" className="flex min-h-12 items-center justify-center rounded-md border-2 border-brand-foreground px-6 font-display text-xs font-semibold uppercase text-brand-foreground">
              Conoce el laboratorio
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-4xl px-5 py-10 text-center sm:px-6 sm:py-14">
        <h2 className="section-title text-2xl md:text-3xl">Tu medicamento, hecho para ti</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
          Autorizados para la elaboración de Fórmulas Magistrales y Preparados Oficinales, producimos en
          nuestro laboratorio fórmulas farmacéuticas innovadoras en diversas formas: sólidas, líquidas,
          semisólidas, incluyendo colirios y estériles de la más alta calidad.
        </p>
      </section>

      {/* Para quién */}
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="section-title mb-12 text-center text-3xl md:text-4xl">¿A quién ayudamos?</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {publicos.map((p) => (
              <article key={p.title} className="flex min-w-0 flex-col items-center rounded-xl bg-card p-6 text-center shadow-card sm:p-8">
                <h3 className="font-display text-lg font-bold uppercase">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.text}</p>
                <Link to={p.to} className="btn-outline-brand mt-6 max-w-full text-center text-xs">
                  {p.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Qué elaboramos */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img src="/images/serv-formulacion.jpg" alt="Laboratorio de fórmulas magistrales de Farmacia Bellido" className="w-full rounded-2xl object-cover shadow-card" />
          <div>
            <h2 className="section-title text-2xl md:text-3xl">Qué elaboramos</h2>
            <p className="mt-5 text-muted-foreground">
              Cada fórmula se prepara de forma individualizada siguiendo la prescripción, con materias
              primas controladas y trazabilidad completa.
            </p>
            <ul className="mt-6 space-y-3">
              {formas.map((f) => (
                <li key={f} className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-wide">
                  <span className="size-2 shrink-0 rounded-full bg-brand" />
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/formulacion-magistral" className="btn-solid-brand mt-8 inline-block text-xs">
              Ver el laboratorio
            </Link>
          </div>
        </div>
      </section>

      {/* Pedido en tres pasos */}
      <section className="bg-brand py-16 text-brand-foreground">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-6">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide md:text-4xl">
            Tu fórmula en tres pasos
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {pasos.map((p) => (
              <div key={p.n}>
                <div className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-brand-light font-display font-bold">
                  {p.n.split(" ")[1]}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase">{p.n}</h3>
                <p className="mt-2 text-sm opacity-90">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <a href="tel:915543712" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-5 py-3 font-display text-xs font-semibold uppercase text-accent-foreground">
              <Phone className="size-4" /> 91 554 37 12
            </a>
            <a href="https://wa.me/34640116249" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-5 py-3 font-display text-xs font-semibold uppercase text-accent-foreground">
              <MessageCircle className="size-4" /> WhatsApp 640 116 249
            </a>
            <a href="mailto:info@farmaciabellido.es" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-5 py-3 font-display text-xs font-semibold uppercase text-accent-foreground">
              <Mail className="size-4" /> info@farmaciabellido.es
            </a>
          </div>
        </div>
      </section>

      {/* Blog */}
      <PharmacyHomeSection />

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <h2 className="section-title mb-10 text-center text-2xl md:text-3xl">Del blog de formulación magistral</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {ultimosPosts.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-xl bg-card shadow-card">
              <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-brand">{p.category}</span>
                <h3 className="mt-2 font-display text-base font-bold group-hover:text-brand">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/blog" className="btn-outline-brand text-xs">Ver los 50 artículos</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
