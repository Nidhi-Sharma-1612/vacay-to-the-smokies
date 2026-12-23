import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { AkiaChat } from "@/components/layout/AkiaChat";
import { getPageSections, str } from "@/lib/cms";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

/**
 * Google Tag Manager container from the owner's marketing team (it holds their Google Analytics
 * tag; they manage tags and custom events inside GTM). Installed with Next's official component,
 * which runs Google's standard snippet, including the gtm.start event GTM needs to fire its tags.
 */
const GTM_ID = "GTM-TV4S7TLR";

const FALLBACK_TITLE = "Vacay To The Smokies | Romantic Hot Tub Cabins in Pigeon Forge & Gatlinburg";
const FALLBACK_DESCRIPTION =
  "Secluded, pet-friendly cabins for two in the Great Smoky Mountains, with private hot tubs, fireside Jacuzzis and forest views minutes from Gatlinburg, Pigeon Forge and Dollywood.";

export async function generateMetadata(): Promise<Metadata> {
  const global = await getPageSections("global");
  const seo = global.seo ?? {};
  const title = str(seo, "title", FALLBACK_TITLE);
  const description = str(seo, "description", FALLBACK_DESCRIPTION);
  return {
    title,
    description,
    metadataBase: new URL("https://www.vacaytothesmokies.com"),
    openGraph: {
      title: "Vacay To The Smokies",
      description: "Hidden cabins for two in the Great Smoky Mountains.",
      images: ["/images/hero-smokies.jpg"],
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next.js jump instantly on navigation while in-page anchors stay smooth.
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <GoogleTagManager gtmId={GTM_ID} />
      <body className="min-h-full overflow-x-clip">
        {/* Google's no-JavaScript fallback for GTM, right after <body> opens. */}
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        <ScrollToTop />
        <MotionProvider>{children}</MotionProvider>
        <AkiaChat />
      </body>
    </html>
  );
}
