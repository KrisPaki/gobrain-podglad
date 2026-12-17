import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/caveat/600.css";
import ScrollToTop from "./ScrollToTop";
import { NotesToggle } from "@/components/site/kit";
export default function Layout() {
    return (<div className="mix min-h-screen flex flex-col">
      <a href="#tresc" className="skip-link">Przejdź do treści</a>
      <ScrollToTop />
      <Navbar />
      <main id="tresc" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <NotesToggle />
    </div>);
}
