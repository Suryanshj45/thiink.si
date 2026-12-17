import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Thiink — decision superintelligence", template: "%s · Thiink" },
  description:
    "Bring a consequential decision. A council of four minds researches, red-teams and simulates it, then gives you a brief you can act on.",
  robots: { index: false, follow: false }, // invite-only beta
};

export const viewport: Viewport = { themeColor: "#05060a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}>
      <body className="min-h-svh">
        <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="font-serif text-2xl tracking-tight">
            thiink<span className="text-duo">.si</span>
          </Link>
          <nav className="flex gap-5 text-sm text-fog">
            <Link href="/decision/new" className="hover:text-snow">New decision</Link>
            <Link href="/memory" className="hover:text-snow">Memory</Link>
            <Link href="/about" className="hover:text-snow">About</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-5 pb-24">{children}</main>
        <footer className="mx-auto max-w-5xl px-5 pb-10 text-xs text-fog">
          Prototype — not financial, medical or legal advice. Think twice. Think SI.
        </footer>
      </body>
    </html>
  );
}
