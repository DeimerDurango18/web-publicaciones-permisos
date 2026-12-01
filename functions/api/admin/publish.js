const json = (data, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}
export async function onRequestPost({ request, env }) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!env.PUBLISH_TOKEN || !safeEqual(token, env.PUBLISH_TOKEN))
    return json({ error: "No autorizado." }, 401);
  const form = await request.formData();
  const version = String(form.get("version") || "").trim();
  const notes = String(form.get("notes") || "").trim();
  const file = form.get("file");
  if (!/^[0-9A-Za-z.+_-]{1,40}$/.test(version))
    return json({ error: "Versión inválida." }, 400);
  if (!(file instanceof File) || !file.name.toLowerCase().endsWith(".exe"))
    return json({ error: "Selecciona un archivo .exe." }, 400);
  const MAX = 100 * 1024 * 1024;
  if (file.size > MAX)
    return json(
      { error: "El archivo supera el límite inicial de 100 MB." },
      413,
    );
  const key = `epos/releases/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  const sha256 = [...new Uint8Array(digest)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
  await env.INSTALLERS.put(key, buffer, {
    httpMetadata: { contentType: "application/octet-stream" },
  });
  await env.DB.prepare(
    "UPDATE releases SET published=0 WHERE published=1",
  ).run();
  await env.DB.prepare(
    "INSERT INTO releases (version,notes,file_key,file_name,file_size,sha256,published) VALUES (?,?,?,?,?,?,1)",
  )
    .bind(version, notes.slice(0, 3000), key, file.name, file.size, sha256)
    .run();
  return json(
    { ok: true, version, fileName: file.name, size: file.size, sha256 },
    201,
  );
}
