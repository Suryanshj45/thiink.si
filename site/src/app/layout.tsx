import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { SourceCapture } from "@/components/SourceCapture";
import { site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const title = `${site.name}: ${site.tagline}`;
const ogImage = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: title };
const analyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  referrer: "strict-origin-when-cross-origin",
  // No canonical or og:url here: Next shallow-merges metadata, so a root
  // canonical/OG URL would be inherited by every child page and the 404.
  // Each indexable page sets its own canonical and full openGraph/twitter.
  keywords: [
    "superintelligence research",
    "AI evaluation research",
    "human judgment and AI",
    "machine learning contests",
    "critical thinking contests",
    "core mathematics for machine learning",
    "superintelligence",
    "rated ML rounds",
    "machine learning curriculum",
  ],
  icons: {
    icon: [
      { url: `${site.basePath}/favicon.ico`, sizes: "32x32", type: "image/x-icon" },
      { url: `${site.basePath}/favicon-32.png`, sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: `${site.basePath}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="min-h-svh overflow-x-clip">
        <noscript>
          <style>{`.reveal,.bar-fill,.split-word,.equation-symbol,.baseline-bar{opacity:1!important;transform:none!important;filter:none!important}.equation-rule path{stroke-dashoffset:0!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-snow focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <SourceCapture />
        {children}
        {analyticsToken && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
