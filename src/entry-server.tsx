import "./index.css";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import type { HelmetServerState } from "react-helmet-async";
import { appRoutes } from "@/routes";

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "");
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={new QueryClient()}>
        <TooltipProvider>
          <MotionConfig reducedMotion="user">
            <StaticRouter location={basename + url} basename={basename}>
              <Routes>{appRoutes}</Routes>
            </StaticRouter>
          </MotionConfig>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
  const h = helmetContext.helmet;
  const head = [h?.title, h?.meta, h?.link, h?.script].map((x) => x?.toString() ?? "").filter((s) => s.trim()).join("\n    ");
  return { html, head };
}
