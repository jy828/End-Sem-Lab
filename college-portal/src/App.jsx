import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import Dashboard from "./components/Dashboard";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <h1>KL College Student Portal</h1>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <Dashboard />
    </>
  );
}

export default App;
