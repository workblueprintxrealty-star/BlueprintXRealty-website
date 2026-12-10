import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import Header from "@/components/Header";
import { WhatsAppIcon } from "@/components/Icons";
import JsonLd, { organizationLd } from "@/components/JsonLd";
import Preloader from "@/components/Preloader";
import PublicOnly from "@/components/PublicOnly";
import Tracker from "@/components/Tracker";
import { site, whatsappLink } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Luxury New Projects in South Mumbai`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "luxury apartments South Mumbai",
    "new projects Worli",
    "Malabar Hill apartments",
    "South Bombay real estate",
    "primary residential projects Mumbai",
    "real estate advisor Mumbai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: site.url,
    title: `${site.name} | Luxury New Projects in South Mumbai`,
    description: site.description,
    images: [{ url: "/brand/logo-original.jpg", width: 1378, height: 476, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a1930",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the intro if it already played in this tab (add ?intro to replay). Runs before paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("bx-intro-seen")&&location.search.indexOf("intro")<0){document.documentElement.classList.add("intro-seen","is-loaded")}}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`.preloader{display:none}.hero__copy>*{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {/* public chrome: hidden inside /admin */}
        <Suspense fallback={null}>
          <PublicOnly>
            <Preloader />
            <a href="#main" className="sr-only">
              Skip to content
            </a>
            <Header />
            <Tracker />
          </PublicOnly>
        </Suspense>
        <main id="main">{children}</main>
        <Suspense fallback={null}>
          <PublicOnly>
            <Footer />
            <CookieBanner />
            <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
              <WhatsAppIcon />
            </a>
          </PublicOnly>
        </Suspense>
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
