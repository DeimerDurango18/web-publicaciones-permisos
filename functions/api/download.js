export async function onRequestGet({ env }) {
  const release = await env.DB.prepare(
    "SELECT file_key, file_name FROM releases WHERE published=1 ORDER BY created_at DESC LIMIT 1",
  ).first();
  if (!release)
    return new Response("Instalador no publicado.", { status: 404 });
  const file = await env.INSTALLERS.get(release.file_key);
  if (!file) return new Response("Instalador no encontrado.", { status: 404 });
  const headers = new Headers();
  headers.set("Content-Type", "application/octet-stream");
  headers.set(
    "Content-Disposition",
    `attachment; filename="${release.file_name.replace(/["\\]/g, "_")}"`,
  );
  headers.set("Cache-Control", "public, max-age=300");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Content-Length", String(file.size));
  return new Response(file.body, { headers });
}
