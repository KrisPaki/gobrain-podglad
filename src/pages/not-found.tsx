import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { gb } from "@/components/site/brand";
export default function NotFound() {
    return (<div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500"/>
            <h1 className="text-2xl font-bold text-gray-900">{gb(cmsText("pages/not-found.tsx", "e24aa5d77f04ea", "404 Page Not Found"))}</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">{gb(cmsText("pages/not-found.tsx", "39cf5a91fd9845", "Did you forget to add the page to the router?"))}</p>
        </CardContent>
      </Card>
    </div>);
}
