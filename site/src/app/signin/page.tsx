import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { AuthCard, Loading } from "@/components/arena/form";
import { site } from "@/content/site";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: `Sign in to ${site.name} to register for rounds, submit problems and see your rating.`,
  alternates: { canonical: `${site.url}/signin/` },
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
