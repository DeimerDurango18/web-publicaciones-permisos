import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { APP_NAME } from "../config";
import { formatReleaseDate, getFileName } from "../utils/format";

function Spec({ label, children, wide = false, mono = false }) {
  return (
    <div className={`spec${wide ? " spec-wide" : ""}`}>
      <dt>{label}</dt>
      <dd className={mono ? "mono" : undefined}>{children}</dd>
    </div>
  );
}

function HashSpec({ sha256 }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(sha256);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia el hash SHA-256:", sha256);
    }
  };

  return (
    <Spec label="Huella SHA-256" wide>
      <span className="hash-line">
        <code className="hash" title={sha256}>
          {sha256}
        </code>
        <button
          type="button"
          className={`copy-inline ${copied ? "is-copied" : ""}`}
          onClick={copyHash}
          aria-label="Copiar hash SHA-256"
          title="Copiar hash SHA-256"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </span>
    </Spec>
  );
}

function Notes({ notes }) {
  const lines = notes
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const items = lines
    .filter((line) => /^[-•*]\s+/.test(line))
    .map((line) => line.replace(/^[-•*]\s+/, ""));

  return (
    <div className="changelog">
      <h2>Novedades de esta versión</h2>
      {items.length > 0 ? (
        <ul className="changelog-list">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{notes}</p>
      )}
    </div>
  );
}

export default function ReleaseDetails({ release, loading, error, onRetry }) {
  const releaseDate = formatReleaseDate(release?.releaseDate);
  const fileName = getFileName(release?.downloadUrl, release?.fileName);

  return (
    <section className="details">
      <header className="release-head">
        <div className="release-title">
          <p className="release-label">Versión vigente</p>
          {release?.version ? (
            <p className="release-version" key={release.version}>
              v{release.version}
            </p>
          ) : (
            <p
              className={`skeleton ${loading ? "is-loading" : ""}`}
              aria-live="polite"
            >
              {loading ? "Consultando..." : "No disponible"}
            </p>
          )}
          <p className="release-app">{APP_NAME}</p>
        </div>
        <span
          className={`badge ${release?.downloadUrl ? "is-ready" : "is-pending"}`}
        >
          {release?.downloadUrl ? "Disponible" : "Verificando"}
        </span>
      </header>

      <dl className="specs">
        <Spec label="Aplicación">{APP_NAME}</Spec>
        <Spec label="Publicador">{release?.publisher || "durangosys"}</Spec>
        <Spec label="Fecha de publicación">{releaseDate || "—"}</Spec>
        <Spec label="Archivo" mono>
          {fileName || "—"}
        </Spec>
        {release?.sha256 && <HashSpec sha256={release.sha256} />}
      </dl>

      <p className="instruction">
        El instalador corresponde a la versión vigente publicada. Verifica la
        huella SHA-256 antes de ejecutarlo en equipos de producción.
      </p>

      {release?.notes ? (
        <Notes notes={release.notes} />
      ) : (
        release?.description && (
          <p className="notes">{release.description}</p>
        )
      )}

      {error && (
        <div className="error" role="alert">
          <span>{error}</span>
          <button type="button" className="retry" onClick={onRetry}>
            Reintentar
          </button>
        </div>
      )}
    </section>
  );
}
