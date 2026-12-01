import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import "./styles.css";

export default function App() {
  const [release,setRelease] = useState(null);
  const [error,setError] = useState("");
  useEffect(() => {
    fetch("/version.json",{cache:"no-store"})
      .then(r=>{if(!r.ok) throw new Error("No se pudo consultar la versión."); return r.json();})
      .then(setRelease).catch(e=>setError(e.message));
  },[]);
  return <main className="page">
    <header className="brand"><div className="brand-name">durangosys</div><div className="brand-subtitle">software & technology</div></header>
    <section className="details">
      <div className="row"><strong>Nombre de la Aplicación:</strong><span>EPOS Permission Manager</span></div>
      <div className="row"><strong>Versión:</strong><b className="version">{release?.version || "Consultando..."}</b></div>
      <div className="row"><strong>Publicador:</strong><span>durangosys</span></div>
      <p className="instruction">Pulse el botón "Descargar" para iniciar la descarga del instalador.</p>
      {release?.description && <p className="notes">{release.description}</p>}
      {error && <p className="error">{error}</p>}
      <a className={`download ${!release?.downloadUrl ? "disabled":""}`} href={release?.downloadUrl || undefined} aria-disabled={!release?.downloadUrl} download>
        <Download size={16} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        Descargar nueva versión...
      </a>
    </section>
    <footer>durangosys · centro de descargas</footer>
  </main>;
}