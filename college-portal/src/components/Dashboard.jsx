import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Dashboard() {
  const { theme } = useContext(ThemeContext);

  return (
    <div>
      <h2>Dashboard Component</h2>
      <p>Current Theme: {theme}</p>
    </div>
  );
}

export default Dashboard;
