import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { generateSeoImprovements } from "@/lib/seo.functions";

export const Route = createFileRoute("/herramienta-seo")({
  head: () => ({
    meta: [
      { title: "Asistente SEO interno | Farmacia Bellido" },
      { name: "description", content: "Herramienta interna para generar mejoras SEO priorizadas." },
      { property: "og:title", content: "Asistente SEO interno | Farmacia Bellido" },
      { property: "og:description", content: "Herramienta interna de mejoras SEO." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SeoTool,
});

const field =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-ring";

function SeoTool() {
  const run = useServerFn(generateSeoImprovements);
  const [accessCode, setAccessCode] = useState("");
  const [queries, setQueries] = useState("");
  const [pageText, setPageText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const r = await run({ data: { accessCode, queries, pageText } });
      if ("error" in r && r.error) setError(r.error);
      else if ("text" in r && r.text) setResult(r.text);
    } catch {
      setError("Revisa los datos: las consultas y el texto de la página son obligatorios.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-6">
        <h1 className="section-title text-2xl md:text-3xl">Asistente SEO</h1>
        <p className="mt-3 text-muted-foreground">
          Escribe las búsquedas que quieres atraer y pega el texto de una página. La IA propondrá mejoras ordenadas por prioridad, centradas en el laboratorio magistral y la farmacia.
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="font-display text-sm font-semibold">Código de acceso</span>
            <input type="password" required value={accessCode} onChange={(e) => setAccessCode(e.target.value)} className={`${field} mt-1`} />
          </label>
          <label className="block">
            <span className="font-display text-sm font-semibold">Consultas de búsqueda (una por línea)</span>
            <textarea required rows={4} value={queries} onChange={(e) => setQueries(e.target.value)} placeholder={"formulación magistral madrid\nfarmacia reina victoria"} className={`${field} mt-1`} />
          </label>
          <label className="block">
            <span className="font-display text-sm font-semibold">Texto de la página</span>
            <textarea required rows={10} minLength={20} value={pageText} onChange={(e) => setPageText(e.target.value)} className={`${field} mt-1`} />
          </label>
          <button type="submit" disabled={loading} className="btn-solid-brand text-xs disabled:opacity-60">
            {loading ? "Analizando… (puede tardar un minuto)" : "Generar mejoras SEO"}
          </button>
        </form>
        {error && <p role="alert" className="mt-6 rounded-md border border-destructive p-4 text-destructive">{error}</p>}
        {result && (
          <article className="mt-8 whitespace-pre-wrap rounded-xl bg-card p-6 text-sm leading-relaxed shadow-card">{result}</article>
        )}
      </section>
    </SiteLayout>
  );
}
