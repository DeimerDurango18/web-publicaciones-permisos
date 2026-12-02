import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { APP_NAME } from "../config";
import { formatReleaseDate, getFileName } from "../utils/format";

function Row({ label, children }) {
  return (
    <div className="row">
      <strong>{label}</strong>
      <span>{children}</span>
    </div>
  );
}

function HashRow({ sha256 }) {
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
    <Row label="SHA-256:">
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
    </Row>
  );
}

export default function ReleaseDetails({ release, loading, error, onRetry }) {
  const releaseDate = formatReleaseDate(release?.releaseDate);
  const fileName = getFileName(release?.downloadUrl, release?.fileName);

  return (
    <section className="details">
      <Row label="Nombre de la Aplicación:">{APP_NAME}</Row>

      <Row label="Versión:">
        {release?.version ? (
          <b className="version" key={release.version}>
            {release.version}
          </b>
        ) : (
          <span
            className={`skeleton ${loading ? "is-loading" : ""}`}
            aria-live="polite"
          >
            {loading ? "Consultando..." : "No disponible"}
          </span>
        )}
      </Row>

      <Row label="Publicador:">
        {release?.publisher || "durangosys"}
      </Row>

      {releaseDate && <Row label="Fecha de publicación:">{releaseDate}</Row>}

      {fileName && <Row label="Archivo:">{fileName}</Row>}

      {release?.sha256 && <HashRow sha256={release.sha256} />}

      <p className="instruction">
        Pulse el botón &quot;Descargar&quot; para iniciar la descarga del
        instalador.
      </p>

      {release?.notes ? (
        <div className="changelog">
          <h2>Novedades de esta versión</h2>
          <p>{release.notes}</p>
        </div>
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
