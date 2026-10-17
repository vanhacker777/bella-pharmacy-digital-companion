import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getPost, posts } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return { meta: [{ title: "Artículo no encontrado | Farmacia Bellido" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${p.title} | Farmacia Bellido` },
        { name: "description", content: p.excerpt },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Artículo no encontrado</h1>
        <Link to="/blog" className="btn-outline-brand mt-6 text-xs">Volver al blog</Link>
      </div>
    </SiteLayout>
  ),
  component: Article,
});

function Article() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.category === post.category && p.slug !== post.slug).slice(0, 3);

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
        <Link to="/blog" className="text-sm text-brand hover:underline">← Blog</Link>
        <p className="mt-6 font-display text-xs font-semibold uppercase tracking-widest text-brand">{post.category}</p>
        <h1 className="mt-2 font-display text-2xl font-bold leading-tight md:text-4xl">{post.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
        <img src={post.image} alt={post.title} className="mt-8 aspect-[16/9] w-full rounded-xl object-cover shadow-card" />
        {post.sections.map(([h, t]) => (
          <section key={h} className="mt-8">
            <h2 className="font-display text-xl font-bold">{h}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t}</p>
          </section>
        ))}

        <aside className="mt-12 rounded-xl bg-brand p-6 text-brand-foreground sm:p-8">
          <h2 className="font-display text-lg font-bold uppercase">¿Tienes una receta de fórmula magistral?</h2>
          <p className="mt-2 text-sm opacity-90">
            Envíanosla y la elaboramos en nuestro laboratorio certificado. Te avisamos cuando esté lista.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href="https://wa.me/34640116249" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-5 font-display text-xs font-semibold uppercase text-accent-foreground">
              <MessageCircle className="size-4" /> Enviar por WhatsApp
            </a>
            <a href="tel:915543712" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-light px-5 font-display text-xs font-semibold uppercase text-accent-foreground">
              <Phone className="size-4" /> 91 554 37 12
            </a>
          </div>
        </aside>

        <p className="mt-6 text-xs text-muted-foreground">
          Información divulgativa. No sustituye la consulta con tu médico o farmacéutico. Toda fórmula magistral requiere prescripción.
        </p>
      </article>

      {related.length > 0 && (
        <section className="bg-surface py-12">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="section-title mb-8 text-center text-xl">Artículos relacionados</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="overflow-hidden rounded-xl bg-card shadow-card">
                  <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <h3 className="p-4 font-display text-sm font-bold">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
