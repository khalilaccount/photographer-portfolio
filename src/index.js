import React from "react";
import ReactDOM from "react-dom/client"; // 👈 correct import in React 18
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css"; // Tailwind or global CSS

// Grab the root element
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render App inside StrictMode & Router
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
