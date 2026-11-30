import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { AuthCard, Loading } from "@/components/arena/form";
import { site } from "@/content/site";
import { SignUpForm } from "./SignUpForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: `Create your ${site.name} account to set problems and compete in rated rounds against AI.`,
  alternates: { canonical: `${site.url}/signup/` },
};

export default function SignUpPage() {
  return (
    <ArenaShell>
      <Suspense
        fallback={
          <AuthCard title="Join the arena" lead="Set problems that beat AI. Solve the ones that beat everyone else.">
            <Loading />
          </AuthCard>
        }
      >
        <SignUpForm />
      </Suspense>
    </ArenaShell>
  );
}
