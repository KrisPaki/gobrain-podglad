import { Route } from "react-router-dom";
import Layout from "@/components/Layout";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import ParentHomePage from "@/pages/ParentHomePage";
import HomeMixPage from "@/pages/HomeMixPage";
import DecisionsPage from "@/pages/DecisionsPage";

/** Strony porównawcze i pytania – tylko w podglądzie dla Anety. */
const PREVIEW = import.meta.env.VITE_SHOW_DECISIONS === "1";
import ItsPage from "@/pages/ItsPage";
import StrefaTerapeutyPage from "@/pages/StrefaTerapeutyPage";
import SzkoleniaPage from "@/pages/SzkoleniaPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import FaqPage from "@/pages/FaqPage";
import PomocPage from "@/pages/PomocPage";
import SklepPage from "@/pages/SklepPage";
import ProgramyEdukacyjnePage from "@/pages/ProgramyEdukacyjnePage";
import ProgramPage from "@/pages/ProgramPage";
import ItsSchoolPage from "@/pages/ItsSchoolPage";
import KartaMowyPage from "@/pages/KartaMowyPage";
import DarmoveWebinaryPage from "@/pages/DarmoveWebinaryPage";
import PolitykaPrywatnosciPage from "@/pages/PolitykaPrywatnosciPage";
import RegulaminPage from "@/pages/RegulaminPage";
import RegulaminAplikacjiPage from "@/pages/RegulaminAplikacjiPage";

/** Jedna lista tras dla przeglądarki i prerenderu. Adresy = docelowe adresy na gobrain.pl. */
export const appRoutes = (
  <Route element={<Layout />}>
    <Route path="/" element={<HomePage />} />
    {PREVIEW && <Route path="/propozycja-z-listy" element={<ParentHomePage />} />}
    {PREVIEW && <Route path="/propozycja-mix" element={<HomeMixPage />} />}
    {PREVIEW && <Route path="/do-decyzji" element={<DecisionsPage />} />}
    <Route path="/its" element={<ItsPage />} />
    <Route path="/its-preschool" element={<ItsSchoolPage />} />
    <Route path="/strefa-terapeuty" element={<StrefaTerapeutyPage />} />
    <Route path="/szkolenia-i-webinary" element={<SzkoleniaPage />} />
    <Route path="/blog" element={<BlogPage />} />
    <Route path="/archiwa/:slug" element={<BlogPostPage />} />
    <Route path="/pytania_faq" element={<FaqPage />} />
    <Route path="/pomoc" element={<PomocPage />} />
    <Route path="/sklep" element={<SklepPage />} />
    <Route path="/pegobrain" element={<ProgramyEdukacyjnePage />} />
    <Route path="/product/:slug" element={<ProgramPage />} />
    <Route path="/pegobrain/:slug" element={<ProgramPage />} />
    <Route path="/kartamowy" element={<KartaMowyPage />} />
    <Route path="/darmowe-webinary" element={<DarmoveWebinaryPage />} />
    <Route path="/polityka-prywatnosci" element={<PolitykaPrywatnosciPage />} />
    <Route path="/regulamin" element={<RegulaminPage />} />
    <Route path="/regulamin-aplikacji" element={<RegulaminAplikacjiPage />} />
    <Route path="*" element={<NotFound />} />
  </Route>
);
