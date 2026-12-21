import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { AuthCard, Loading } from "@/components/arena/form";
import { site } from "@/content/site";
import { SignUpForm } from "./SignUpForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: `Create your ${site.name} account for Arena rounds: register for rated ML rounds, solve, log decisions and build your rating and topic-mastery profile.`,
  alternates: { canonical: `${site.url}/signup/` },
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
