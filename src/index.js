import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/ntr/400.css";
import "@fontsource/prompt/400.css";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import "./styles/theme.css";
import "./components/ui/ui.css";
import "./styles/sections.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
