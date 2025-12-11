import { StrictMode } from "react";

import { createRoot, hydrateRoot } from "react-dom/client";

import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// hydrateRoot(
//   document.getElementById("root")!, 
//   <StrictMode>
//       <App />
//   </StrictMode>
// );

