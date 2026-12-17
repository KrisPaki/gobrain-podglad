import { Helmet } from "react-helmet-async";
import { legacyHref } from "@/config/urls";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  /** Wymusza noindex dla pojedynczej strony (np. strona decyzji). */
  noindex?: boolean;
}
const SITE_NAME = "ITS GoBrain";
export const SITE_URL = "https://gobrain.pl";
const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg`;
/** Podgląd (GitHub Pages) jest zawsze ukryty przed Google. Wersja docelowa: VITE_NOINDEX nieustawione. */
export const SITE_NOINDEX = import.meta.env.VITE_NOINDEX === "1";

export function SEO({ title, description, canonical, ogImage = DEFAULT_OG_IMAGE, ogType = "website", noindex = false }: SEOProps) {
  const fullTitle = title ? `${title} | gobrain.pl` : `${SITE_NAME} – Trening słuchowy dla dzieci | gobrain.pl`;
  // WordPress na gobrain.pl używa adresów zakończonych ukośnikiem (np. /its-preschool/).
  const legacy = canonical !== undefined ? legacyHref(canonical) : undefined;
  const canonicalUrl = legacy !== undefined ? `${SITE_URL}${legacy === "/" ? "/" : legacy.replace(/\/?$/, "/")}` : undefined;
  const hide = noindex || SITE_NOINDEX;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {hide && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:type" content={ogType} />
      <meta property="og:locale" content="pl_PL" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title ?? `${SITE_NAME} – Trening słuchowy dla dzieci`} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title ?? `${SITE_NAME} – Trening słuchowy dla dzieci`} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
