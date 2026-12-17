import { BrowserRouter, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TrainingPopup from "@/components/TrainingPopup";
import { appRoutes } from "@/routes";

const queryClient = new QueryClient();
export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "");

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter basename={BASENAME}>
            <Routes>{appRoutes}</Routes>
            <TrainingPopup />
            <Toaster />
          </BrowserRouter>
        </MotionConfig>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
export default App;
