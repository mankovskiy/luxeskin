import ScrollToTop from "./components/ScrollToTop";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename="/luxeskin">
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </StrictMode>,
);
