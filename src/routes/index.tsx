import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Farmacia Esther Bellido | Muy cerca de ti" },
      {
        name: "description",
        content:
          "Farmacia Bellido en Madrid: laboratorio propio de fórmulas magistrales, dermocosmética, fitoterapia y dosificación personalizada. Avenida Reina Victoria, 25.",
      },
      { property: "og:title", content: "Farmacia Esther Bellido | Muy cerca de ti" },
      {
        property: "og:description",
        content:
          "Laboratorio de fórmulas magistrales, dermocosmética y medicina natural en Madrid.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const slides = [
  {
    image: "/images/hero-1.jpg",
    title: "Laboratorio de fórmulas magistrales",
    subtitle: "Ofrecemos nuestros servicios a terceros y particulares",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Expertos en fitoterapia y medicina natural",
    subtitle: "Te asesoramos para cuidarte de forma natural",
  },
];

const servicios = [
  {
    image: "/images/serv-dosificacion.jpg",
    title: "Servicio personalizado de dosificación",
    text: "Organizamos la medicación por días y tomas.",
  },
  {
    image: "/images/serv-formulacion.jpg",
    title: "Formulación magistral",
    text: "En la Farmacia Bellido disponemos de laboratorio propio de Fórmulas Magistrales.",
    to: "/formulacion-magistral",
  },
  {
    image: "/images/serv-dermo.jpg",
    title: "Dermocosmética",
    text: "Servicios de dermocosmética.",
  },
];

const categorias = [
  {
    name: "Bucal",
    image: "/images/cat-bucal.jpg",
    text: "Descubre nuestra completa gama de productos para el cuidado bucal. Aquí encontrarás soluciones específicas para mantener una higiene bucodental óptima, desde cepillos y pastas dentales, hasta enjuagues y productos para ortodoncia. Todo lo necesario para lucir una sonrisa sana y radiante, avalado por marcas de confianza. ¡Cuidar tu salud empieza por tu boca!",
  },
  {
    name: "Natural",
    image: "/images/cat-natural.webp",
    text: "Apuesta por lo natural con nuestra selección de productos elaborados con ingredientes de origen vegetal y fórmulas respetuosas con tu cuerpo y el medio ambiente. Desde suplementos naturales hasta cosmética eco-friendly, todo para cuidar de ti de manera sostenible.",
  },
  {
    name: "Infantil",
    image: "/images/cat-infantil.jpeg",
    text: "Todo lo que tus pequeños necesitan para crecer sanos y felices. En esta sección encontrarás productos de cuidado, higiene y alimentación infantil, diseñados pensando en su delicada piel y sus necesidades específicas.",
  },
  {
    name: "Higiene",
    image: "/images/cat-higiene.webp",
    text: "Mantén tu bienestar con nuestra variedad de productos de higiene personal para toda la familia. Desde geles y jabones hasta desodorantes y productos íntimos, ofrecemos soluciones de calidad que garantizan frescura y protección diaria.",
  },
  {
    name: "Dermocosmética",
    image: "/images/cat-dermo.jpg",
    text: "Cuida y mejora la salud de tu piel con nuestra línea de productos dermoestéticos. Tratamientos avanzados para todo tipo de pieles que ayudan a corregir imperfecciones y realzar tu belleza natural con la garantía de marcas especializadas.",
  },
  {
    name: "Salud y bienestar",
    image: "/images/cat-salud.jpg",
    text: "Potencia tu calidad de vida con nuestra selección de productos para el cuidado integral de tu salud. Desde suplementos alimenticios hasta soluciones para el descanso y alivio muscular, todo pensado para que te sientas bien por dentro y por fuera.",
  },
];

const destacados = [
  { name: "Heliocare 360 D Plus cápsulas", image: "/images/p-heliocare.jpg" },
  { name: "ESI Vitamina D 30 microtabletas", image: "/images/p-vitaminad.jpg" },
  { name: "Hyaluron Filler Volume Lift", image: "/images/p-eucerin.jpg" },
  { name: "Avène Hydrance Rica SPF30", image: "/images/p-avene-hydrance.jpg" },
  { name: "Avène Solar compacto dorado 10g", image: "/images/p-avene-compacto.jpg" },
  { name: "Bioderma kit antiacné", image: "/images/p-bioderma.jpg" },
];

const pasos = [
  { n: "Paso 1", text: "Haz tu pedido online usando las opciones que te ofrecemos" },
  { n: "Paso 2", text: "Preparamos tu pedido para que vengas a recogerlo" },
  { n: "Paso 3", text: "Recoge tu pedido en nuestra farmacia ¡Sin colas ni esperas!" },
];

function Index() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      {/* Hero slider */}
      <section className="relative h-[min(390px,calc(100dvh-154px))] min-h-[310px] overflow-hidden md:h-[560px]">
        {slides.map((s, i) => (
          <div
            key={s.title}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{ backgroundImage: `url(${s.image})`, opacity: i === active ? 1 : 0 }}
          >
            <div className="absolute inset-0 bg-brand/25" />
            <div className="relative flex h-full flex-col items-center justify-center px-5 pb-8 text-center sm:px-6">
              <h1 className="max-w-4xl font-display text-2xl font-bold uppercase text-brand-foreground drop-shadow-lg sm:text-3xl md:text-6xl">
                {s.title}
              </h1>
              <p className="mt-3 max-w-2xl font-display text-sm font-semibold text-brand-foreground drop-shadow-md md:text-lg">
                {s.subtitle}
              </p>
            </div>
          </div>
        ))}
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2">
          {slides.map((s, i) => (
            <Button
              key={s.title}
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Ir a la diapositiva ${i + 1}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="size-11 rounded-full hover:bg-transparent"
            >
              <span className={`size-3 rounded-full border border-brand-foreground transition-colors ${i === active ? "bg-brand-foreground" : "bg-brand-foreground/30"}`} />
            </Button>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-4xl px-5 py-10 text-center sm:px-6 sm:py-14">
        <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
          Autorizados para la elaboración de Fórmulas Magistrales y Preparados Oficiales, producimos
          en nuestro laboratorio fórmulas farmacéuticas innovadoras en diversas formas: sólidas,
          líquidas, semisólidas, incluyendo colirios y estériles de la más alta calidad.
        </p>
      </section>

      {/* Servicios */}
      <section className="mx-auto max-w-6xl px-5 pb-12 sm:px-6 sm:pb-16">
        <h2 className="section-title mb-12 text-center text-3xl md:text-4xl">Servicios</h2>
         <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <article key={s.title} className="text-center">
              <img
                src={s.image}
                alt={s.title}
                className="mx-auto aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
              />
              <h3 className="mt-6 font-display text-lg font-bold uppercase">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.text}</p>
              <div className="mt-6">
                {s.to ? (
                  <Link to={s.to} className="btn-outline-brand text-xs">
                    + Info
                  </Link>
                ) : (
                  <Link to="/contacto" className="btn-outline-brand text-xs">
                    + Info
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Productos por categoría */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="section-title mb-12 text-center text-3xl md:text-4xl">Productos</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((c) => (
              <article key={c.name} className="overflow-hidden rounded-xl bg-card shadow-card">
                <div
                  className="relative flex h-44 items-center justify-center bg-cover bg-center"
                  style={{ backgroundImage: `url(${c.image})` }}
                >
                  <div className="absolute inset-0 bg-brand/35" />
                   <h3 className="relative px-3 text-center font-display text-xl font-semibold uppercase text-brand-foreground drop-shadow sm:text-2xl">
                    {c.name}
                  </h3>
                </div>
                <p className="px-6 py-6 text-sm text-muted-foreground">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Destacados */}
       <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <h2 className="section-title mb-10 text-center text-2xl md:text-3xl">Destacados</h2>
         <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {destacados.map((p) => (
             <figure key={p.name} className="min-w-0 text-center">
              <img
                src={p.image}
                alt={p.name}
                className="aspect-square w-full rounded-lg border border-border object-cover"
              />
              <figcaption className="mt-3 text-xs text-muted-foreground">{p.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Pedido en tres pasos */}
      <section className="bg-brand py-16 text-brand-foreground">
         <div className="mx-auto max-w-6xl px-5 text-center sm:px-6">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-brand-foreground md:text-4xl">
            Tu pedido en tres pasos
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {pasos.map((p) => (
              <div key={p.n}>
                <div className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-brand-light font-display font-bold">
                  {p.n.split(" ")[1]}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase text-brand-foreground">
                  {p.n}
                </h3>
                <p className="mt-2 text-sm opacity-90">{p.text}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-16 font-display text-lg font-semibold uppercase tracking-widest text-brand-foreground">
            Elige una opción
          </h3>
           <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <a
              href="tel:915543712"
               className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-3 py-3 text-center font-display text-xs font-semibold uppercase text-accent-foreground sm:px-5"
            >
              <Phone className="size-4" /> 91 554 37 12
            </a>
            <a
              href="https://wa.me/34640116249"
               className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-3 py-3 text-center font-display text-xs font-semibold uppercase text-accent-foreground sm:px-5"
            >
              <MessageCircle className="size-4" /> WhatsApp 640 116 249
            </a>
            <a
              href="mailto:info@farmaciabellido.es"
               className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-3 py-3 text-center font-display text-xs font-semibold uppercase text-accent-foreground sm:px-5"
            >
              <Mail className="size-4" /> info@farmaciabellido.es
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
