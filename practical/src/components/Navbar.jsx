import { useTheme } from "./ThemeContext";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const theme = isDark ? { background: "#1a1a1a", color: "#f0f0f0" } : { background: "#ffffff", color: "#111111" };

  return (
    <nav style={{ ...theme, padding: "16px 24px", display: "flex", justifyContent: "space-between" }}>
      <span>Logo</span>
      <button onClick={toggleTheme}>{isDark ? "🌙 Dark" : "☀️ Light"}</button>
    </nav>
  );
}