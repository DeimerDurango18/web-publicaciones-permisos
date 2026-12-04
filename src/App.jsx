import Brand from "./components/Brand.jsx";
import DownloadButton from "./components/DownloadButton.jsx";
import Footer from "./components/Footer.jsx";
import InstallNotes from "./components/InstallNotes.jsx";
import ReleaseDetails from "./components/ReleaseDetails.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { GITHUB_RELEASES_FALLBACK } from "./config.js";
import { useRelease } from "./hooks/useRelease.js";
import { useTheme } from "./hooks/useTheme.js";
import { formatReleaseDate, getFileName, getReleasesUrl } from "./utils/format.js";
import "./styles.css";

export default function App() {
  const { data: release, loading, error, retry } = useRelease();
  const { theme, toggleTheme } = useTheme();

  const releasesUrl = getReleasesUrl(
    release?.downloadUrl,
    GITHUB_RELEASES_FALLBACK,
  );
  const fileName = getFileName(release?.downloadUrl, release?.fileName);
  const releaseDate = formatReleaseDate(release?.releaseDate);

  return (
    <div className="app">
      <header className="topbar">
        <Brand />
        <div className="topbar-actions">
          <span className="release-pill" title="Versión publicada">
            <span className="dot" aria-hidden="true" />
            {release?.version ? `v${release.version}` : "Cargando…"}
          </span>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="page">
        <section className="hero">
          <p className="eyebrow">Centro de descargas oficial</p>
          <h1 className="hero-title">EPOS Permission Manager</h1>
          <p className="hero-lead">
            Administra usuarios, permisos y bodegas de EPOS desde una aplicación
            de escritorio para Windows, publicada y verificada por durangosys.
          </p>
          <ul className="hero-meta">
            <li>Windows 10/11 · 64 bits</li>
            {release?.version && <li>Versión {release.version}</li>}
            {releaseDate && <li>{releaseDate}</li>}
            <li>Instalador verificado con SHA-256</li>
          </ul>
          <div className="hero-cta">
            <DownloadButton
              downloadUrl={release?.downloadUrl}
              fileName={fileName}
            />
          </div>
        </section>

        <div className="layout">
          <section className="panel">
            <ReleaseDetails
              release={release}
              loading={loading}
              error={error}
              onRetry={retry}
            />
          </section>

          <aside className="aside">
            <InstallNotes />
          </aside>
        </div>
      </main>

      <Footer releasesUrl={releasesUrl} />
    </div>
  );
}
