export function formatReleaseDate(value) {
  if (!value) return "";
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = dateOnly
    ? new Date(
        Number(dateOnly[1]),
        Number(dateOnly[2]) - 1,
        Number(dateOnly[3]),
      )
    : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function getReleasesUrl(downloadUrl, fallback) {
  if (!downloadUrl) return fallback;
  const index = downloadUrl.indexOf("/releases/download/");
  if (index === -1) return fallback;
  return downloadUrl.slice(0, index + "/releases".length);
}

export function getFileName(downloadUrl, fallback) {
  if (!downloadUrl) return fallback;
  try {
    const { pathname } = new URL(downloadUrl);
    const name = pathname.split("/").pop();
    return name || fallback;
  } catch {
    return fallback;
  }
}
