import { AssistResultSchema, fallbackAssist } from "@/lib/assist/fallback";
import { z } from "zod";

export const runtime = "nodejs";
const RequestSchema = z.object({ query: z.string().trim().min(2).max(500) });
const encoder = new TextEncoder();

function event(name: string, data: unknown) {
  return encoder.encode(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
}

export async function POST(request: Request) {
  const parsed = RequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: { code: "INVALID_QUERY", message: "Describe the transport task in at least 2 characters." } }, { status: 400 });
  const fallback = fallbackAssist(parsed.data.query);
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(event("status", { message: "Finding the right service…" }));
      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        controller.enqueue(event("result", fallback));
        controller.close();
        return;
      }
      try {
        const upstream = await fetch("https://api.openai.com/v1/responses", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL ?? "gpt-5.4",
            stream: true,
            store: false,
            instructions: "Route transport requests. Use plain, specific language. Never decide eligibility, fees, deadlines, or law. Preserve any facts in the supplied fallback. Return only the requested JSON schema.",
            input: `Citizen query: ${parsed.data.query}\nDeterministic fallback facts: ${JSON.stringify(fallback)}`,
            text: { format: { type: "json_schema", name: "service_route", strict: true, schema: {
              type: "object", additionalProperties: false,
              properties: {
                heading: { type: "string" }, summary: { type: "string" }, steps: { type: "array", items: { type: "string" }, maxItems: 5 },
                service: { type: "string", enum: ["learner-licence", "driving-licence", "vehicle-transfer", "vehicle-lookup", "puc", "challan", "golden-hour", "account", "services"] },
                href: { type: "string" }, actionLabel: { type: "string" }
              }, required: ["heading", "summary", "steps", "service", "href", "actionLabel"]
            } } }
          }),
        });
        if (!upstream.ok || !upstream.body) throw new Error("Model route unavailable");
        const reader = upstream.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let output = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const payload = line.slice(6);
            if (payload === "[DONE]") continue;
            const item = JSON.parse(payload) as { type?: string; delta?: string };
            if (item.type === "response.output_text.delta" && item.delta) {
              output += item.delta;
              controller.enqueue(event("delta", { received: output.length }));
            }
          }
        }
        controller.enqueue(event("result", AssistResultSchema.parse({ ...JSON.parse(output), source: "model" })));
      } catch {
        controller.enqueue(event("result", fallback));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" } });
}
