import ThemeToggle from "./ThemeToggle.jsx";

export default function Brand({ theme, onToggleTheme }) {
  return (
    <header className="brand">
      <div className="brand-copy">
        <div className="brand-name">durangosys</div>
        <div className="brand-subtitle">software &amp; technology</div>
      </div>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  );
}
