import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "./index.css";
import { hydrateRoot, createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

const root = document.getElementById("root")!;
const app = (<HelmetProvider><App /></HelmetProvider>);
if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app);
