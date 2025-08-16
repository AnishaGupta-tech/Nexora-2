
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Optional: test API connection at startup
async function testBackend() {
  try {
    // Change URL if needed (localhost:8000 for Python, 5000 for Express)
    const res = await fetch("http://localhost:8000/");
    const data = await res.json();
    console.log("Backend connection OK:", data);
  } catch (err) {
    console.error("Backend connection failed:", err);
  }
}

testBackend();

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);