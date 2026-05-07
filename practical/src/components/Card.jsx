import { useTheme } from "../ThemeContext";

function Card() {
  const { isDark } = useTheme();

  return (
    <div style={{ background: isDark ? "#1a1a1a" : "#ffffff" }}>
      Hello
    </div>
  );
}

export default Card;
