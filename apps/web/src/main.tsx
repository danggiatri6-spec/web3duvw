import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import CreatorStudio from "./creator/CreatorStudio";
import "./styles.css";

const isCreatorRoute = window.location.pathname === "/creator" || window.location.pathname.startsWith("/creator/");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isCreatorRoute ? <CreatorStudio /> : <App />}
  </React.StrictMode>,
);
