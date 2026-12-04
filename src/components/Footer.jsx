import { ExternalLink } from "lucide-react";

export default function Footer({ releasesUrl }) {
  return (
    <footer>
      <span>
        © {new Date().getFullYear()} durangosys · Centro de descargas oficial
      </span>
      {releasesUrl && (
        <a
          className="footer-link"
          href={releasesUrl}
          target="_blank"
          rel="noreferrer"
        >
          Historial de versiones
          <ExternalLink size={11} />
        </a>
      )}
    </footer>
  );
}
