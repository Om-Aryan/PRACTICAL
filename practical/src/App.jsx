import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import "./App.css";

function App() {
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={isDark ? "dark" : "light"}>
      
      <button onClick={toggleTheme}>button</button>
    </div>
  );
}

export default App;