// index.tsx
declare global {
  interface Window {
    REACT_ROUTER_ENABLE_V7_START_TRANSITION?: boolean;
    REACT_ROUTER_ENABLE_V7_RELATIVE_SPLAT_PATH?: boolean;
  }
}

// Enable React Router v7 future flags to remove warnings
window.REACT_ROUTER_ENABLE_V7_START_TRANSITION = true;
window.REACT_ROUTER_ENABLE_V7_RELATIVE_SPLAT_PATH = true;

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
