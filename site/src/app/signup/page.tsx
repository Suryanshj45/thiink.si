import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { AuthCard, Loading } from "@/components/arena/form";
import { site } from "@/content/site";
import { SignUpForm } from "./SignUpForm";

const description = `Create your ${site.name} account for Arena rounds: register for rated ML rounds, solve, log decisions and build your rating and topic-mastery profile.`;

export const metadata: Metadata = {
  title: "Sign up",
  description,
  alternates: { canonical: `${site.url}/signup/` },
  openGraph: {
    type: "website",
    url: `${site.url}/signup/`,
    siteName: site.name,
    locale: "en_US",
    title: `Sign up · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: site.handle,
    creator: site.handle,
    title: `Sign up · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

export default function SignUpPage() {
  return (
    <ArenaShell>
      <Suspense
        fallback={
          <AuthCard title="Join the ML Arena" lead="Your account is for Arena rounds: register for rated ML rounds, solve, log decisions and build your rating and topic-mastery profile.">
            <Loading />
          </AuthCard>
        }
      >
        <SignUpForm />
      </Suspense>
    </ArenaShell>
  );
}
