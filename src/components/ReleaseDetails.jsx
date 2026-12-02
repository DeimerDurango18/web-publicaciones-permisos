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

      <p className="instruction">
        Pulse el botón &quot;Descargar&quot; para iniciar la descarga del
        instalador.
      </p>

      {release?.description && <p className="notes">{release.description}</p>}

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
