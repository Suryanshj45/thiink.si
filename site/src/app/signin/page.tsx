import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { AuthCard, Loading } from "@/components/arena/form";
import { site } from "@/content/site";
import { SignInForm } from "./SignInForm";

const description = `Sign in to ${site.name} to register for rounds, submit problems and see your rating.`;

export const metadata: Metadata = {
  title: "Sign in",
  description,
  alternates: { canonical: `${site.url}/signin/` },
  openGraph: {
    type: "website",
    url: `${site.url}/signin/`,
    siteName: site.name,
    locale: "en_US",
    title: `Sign in · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: site.handle,
    creator: site.handle,
    title: `Sign in · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

export default function SignInPage() {
  return (
    <ArenaShell>
      <Suspense
        fallback={
          <AuthCard title="Welcome back">
            <Loading />
          </AuthCard>
        }
      >
        <SignInForm />
      </Suspense>
    </ArenaShell>
  );
}
