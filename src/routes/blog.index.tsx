import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/components/site/SiteLayout";
import { categories, posts } from "@/content/posts";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog de Formulación Magistral | Farmacia Bellido Madrid" },
      {
        name: "description",
        content:
          "50 artículos sobre fórmulas magistrales: dermatología, pediatría, colirios estériles, veterinaria y servicio para farmacias en Madrid.",
      },
      { property: "og:title", content: "Blog de Formulación Magistral | Farmacia Bellido" },
      { property: "og:description", content: "Todo sobre fórmulas magistrales, explicado por farmacéuticos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
});

function Blog() {
  const [cat, setCat] = useState<string | null>(null);
  const list = cat ? posts.filter((p) => p.category === cat) : posts;
  const chip = (active: boolean) =>
    `min-h-10 rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase transition-colors ${
      active ? "border-brand bg-brand text-brand-foreground" : "border-border text-muted-foreground hover:border-brand hover:text-brand"
    }`;

  return (
    <SiteLayout>
      <PageHero title="Blog de Formulación Magistral" image="/images/lab-1.jpg" />
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className={chip(cat === null)} onClick={() => setCat(null)}>
            Todos ({posts.length})
          </button>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(cat === c)} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group flex flex-col overflow-hidden rounded-xl bg-card shadow-card"
            >
              <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-brand">
                  {p.category}
                </span>
                <h2 className="mt-2 font-display text-base font-bold group-hover:text-brand">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
