import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { LinearProvider } from "./context/LinearContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LinearProvider>
      <App />
    </LinearProvider>
  </React.StrictMode>
);
