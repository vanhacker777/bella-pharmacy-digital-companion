import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  accessCode: z.string().min(1).max(200),
  queries: z.string().min(3).max(3000),
  pageText: z.string().min(20).max(30000),
});

const INSTRUCTIONS = `Eres un consultor SEO local experto en farmacias en España.
Cliente: Farmacia Esther Bellido (Avenida Reina Victoria 25, 28003 Madrid), con laboratorio propio de fórmulas magistrales
(pacientes, elaboración a terceros para otras farmacias, profesionales sanitarios y veterinarios) y servicios de farmacia
(SPD, dermocosmética, salud bucal, infantil, natural, higiene).
Prioridad de negocio: captar consultas del laboratorio magistral, sin descuidar la farmacia.
Responde en español, en Markdown, con estas secciones:
1. Resumen (3 líneas).
2. Mejoras priorizadas: lista numerada de mayor a menor impacto. Cada mejora: título, prioridad (Alta/Media/Baja), consulta(s) objetivo, qué cambiar y un texto de ejemplo listo para pegar.
3. Title (máx. 60 caracteres) y meta description (máx. 155) propuestos.
4. Encabezados H1/H2 sugeridos.
5. Consultas relacionadas a cubrir con nuevos contenidos.
No inventes datos (precios, plazos, certificaciones) que no aparezcan en el texto; márcalos como "[confirmar]". Respeta la normativa sanitaria: sin promesas de curación.`;

export const generateSeoImprovements = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const expected = process.env['SEO_TOOL_PASSWORD'];
    if (!expected) return { error: "La herramienta no está configurada todavía." };
    if (data.accessCode !== expected) return { error: "Código de acceso incorrecto." };
    const apiKey = process.env['LOVABLE_API_KEY'];
    if (!apiKey) return { error: "Falta la configuración de Lovable AI." };

    const { createOpenAI } = await import("@ai-sdk/openai");
    const { streamText } = await import("ai");
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    });
    try {
      const result = streamText({
        model: provider.responses("openai/gpt-6-astra"),
        system: INSTRUCTIONS,
        maxRetries: 0,
        messages: [
          {
            role: "user",
            content: `Consultas de búsqueda objetivo:\n${data.queries}\n\nTexto actual de la página:\n${data.pageText}`,
          },
        ],
        providerOptions: {
          openai: {
            forceReasoning: true,
            reasoningEffort: "medium",
            reasoningSummary: "auto",
            store: false,
            include: ["reasoning.encrypted_content"],
          },
        },
      });
      const text = await result.text;
      if (!text.trim()) return { error: "El modelo no devolvió sugerencias. Inténtalo más tarde." };
      return { text };
    } catch (e) {
      console.error(e);
      const status = (e as { statusCode?: number }).statusCode;
      if (status === 429) return { error: "Demasiadas peticiones. Espera un momento y vuelve a intentarlo." };
      if (status === 402) return { error: "Se han agotado los créditos de IA. Añade créditos en Ajustes → Planes y créditos." };
      return { error: "No se pudieron generar las mejoras. Inténtalo de nuevo más tarde." };
    }
  });
