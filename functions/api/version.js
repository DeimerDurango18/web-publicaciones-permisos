export async function onRequest({ env }) {
  // Consulta la versión publicada desde la base de datos D1
  const release = await env.DB.prepare(
    "SELECT version, notes, file_name, created_at FROM releases WHERE published=1 ORDER BY created_at DESC LIMIT 1",
  ).first();

  if (!release) {
    return Response.json(
      {
        version: null,
        downloadUrl: null,
        notes: "No hay versión publicada aún.",
        releasedAt: null,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  const versionData = {
    version: release.version,
    build: 0,
    downloadUrl: "/api/download",
    notes: release.notes || "Versión estable de EPOS Permission Manager.",
    releasedAt: release.created_at,
  };

  return Response.json(versionData, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
