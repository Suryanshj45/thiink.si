import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { site } from "@/content/site";
import { AuthCard, Loading } from "@/components/arena/form";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = {
  title: "Pick your handle",
  alternates: { canonical: `${site.url}/onboarding/` },
  robots: { index: false, follow: false },
};

export default function OnboardingPage() {
  return (
    <ArenaShell>
      <Suspense
        fallback={
          <AuthCard title="Pick your handle">
            <Loading />
          </AuthCard>
        }
      >
        <OnboardingForm />
      </Suspense>
    </ArenaShell>
  );
}
