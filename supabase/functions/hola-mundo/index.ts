// Edge Function "hola-mundo" para Supabase.
// Responde en texto plano porque, sin dominio personalizado, Supabase
// convierte las respuestas text/html en text/plain.

const ENTORNO = Deno.env.get("ENTORNO") ?? "sin definir";

Deno.serve((req: Request) => {
  const url = new URL(req.url);

  // Variante JSON: .../hola-mundo?formato=json
  if (url.searchParams.get("formato") === "json") {
    return Response.json({
      mensaje: "¡Hola mundo!",
      plataforma: "Supabase Edge Functions",
      entorno: ENTORNO,
      fecha: new Date().toISOString(),
    });
  }

  const texto = [
    "¡Hola mundo!",
    "",
    "Plataforma: Supabase (Edge Functions)",
    `Entorno: ${ENTORNO}`,
    "Arquitectura de Software - Universidad Central del Ecuador",
    `Fecha del servidor: ${new Date().toISOString()}`,
  ].join("\n");

  return new Response(texto, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
});
