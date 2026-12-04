import { MonitorCheck, ShieldAlert } from "lucide-react";

export default function InstallNotes() {
  return (
    <section className="info-grid" aria-label="Antes de instalar">
      <article className="info-card">
        <header className="info-head">
          <span className="info-icon" aria-hidden="true">
            <MonitorCheck size={16} />
          </span>
          <h2>Requisitos del sistema</h2>
        </header>
        <ul className="info-list">
          <li>Windows 10 u 11 de 64 bits.</li>
          <li>
            Microsoft ODBC Driver 17 u 18 para SQL Server instalado.
          </li>
          <li>Acceso a la red interna de EPOS (base de datos POS01).</li>
        </ul>
      </article>

      <article className="info-card">
        <header className="info-head">
          <span className="info-icon" aria-hidden="true">
            <ShieldAlert size={16} />
          </span>
          <h2>Aviso de SmartScreen</h2>
        </header>
        <p>
          El instalador aún no está firmado digitalmente; Windows puede mostrar
          &quot;Windows protegió su PC&quot;. Es seguro continuar:
        </p>
        <ol className="info-list info-steps">
          <li>Pulsa &quot;Más información&quot;.</li>
          <li>Elige &quot;Ejecutar de todas formas&quot;.</li>
        </ol>
      </article>
    </section>
  );
}
