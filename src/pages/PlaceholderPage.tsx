import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Link } from "react-router-dom";
import { gb } from "@/components/site/brand";
export default function PlaceholderPage({ title }: {
    title: string;
}) {
    return (<div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">{gb(title)}</h1>
        <p className="text-muted-foreground max-w-md">{gb(cmsText("pages/PlaceholderPage.tsx", "1f3594518f3e89", "Ta strona jest w budowie. Wr\u00F3\u0107 tu wkr\u00F3tce!"))}</p>
        <Link to="/" className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">{gb(cmsText("pages/PlaceholderPage.tsx", "f453d566c909e8", "Wr\u00F3\u0107 do strony g\u0142\u00F3wnej"))}</Link>
      </div>
    </div>);
}
