import Brand from "./components/Brand.jsx";
import DownloadButton from "./components/DownloadButton.jsx";
import Footer from "./components/Footer.jsx";
import InstallNotes from "./components/InstallNotes.jsx";
import ReleaseDetails from "./components/ReleaseDetails.jsx";
import { GITHUB_RELEASES_FALLBACK } from "./config.js";
import { useRelease } from "./hooks/useRelease.js";
import { useTheme } from "./hooks/useTheme.js";
import { getFileName, getReleasesUrl } from "./utils/format.js";
import "./styles.css";

export default function App() {
  const { data: release, loading, error, retry } = useRelease();
  const { theme, toggleTheme } = useTheme();

  const releasesUrl = getReleasesUrl(
    release?.downloadUrl,
    GITHUB_RELEASES_FALLBACK,
  );
  const fileName = getFileName(release?.downloadUrl, release?.fileName);

  return (
    <main className="page">
      <Brand theme={theme} onToggleTheme={toggleTheme} />

      <div className="panel">
        <ReleaseDetails
          release={release}
          loading={loading}
          error={error}
          onRetry={retry}
        />
        <DownloadButton
          downloadUrl={release?.downloadUrl}
          fileName={fileName}
        />
      </div>

      <InstallNotes />

      <Footer releasesUrl={releasesUrl} />
    </main>
  );
}
