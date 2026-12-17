import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "./index.css";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

const root = document.getElementById("root")!;
const app = (<HelmetProvider><App /></HelmetProvider>);
// HTML z prerenderu służy Google i pierwszemu wyświetleniu; React renderuje stronę od nowa (jak w oryginale).
createRoot(root).render(app);
