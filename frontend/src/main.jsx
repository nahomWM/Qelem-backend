import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import { DashboardThemeProvider } from "./context/DashboardThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>

    <ThemeProvider>
      <DashboardThemeProvider>
      <UserProvider>
        <App />
      </UserProvider>
      </DashboardThemeProvider>
    </ThemeProvider>
  </StrictMode>
);
