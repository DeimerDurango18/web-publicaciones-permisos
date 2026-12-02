import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export default function DownloadButton({ downloadUrl, fileName }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyLink = useCallback(async () => {
    if (!downloadUrl) return;
    try {
      await navigator.clipboard.writeText(downloadUrl);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia el enlace de descarga:", downloadUrl);
    }
  }, [downloadUrl]);

  const disabled = !downloadUrl;

  return (
    <div className="actions">
      <a
        className={`download ${disabled ? "disabled" : ""}`}
        href={downloadUrl || undefined}
        aria-disabled={disabled}
        download={fileName || undefined}
      >
        <Download
          size={16}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {disabled ? "Versión no disponible" : "Descargar nueva versión..."}
      </a>

      <button
        type="button"
        className={`copy ${copied ? "is-copied" : ""}`}
        onClick={copyLink}
        disabled={disabled}
        aria-label="Copiar enlace de descarga"
        title="Copiar enlace de descarga"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? "Copiado" : "Copiar enlace"}
      </button>
    </div>
  );
}
