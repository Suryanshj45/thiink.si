import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { site } from "@/content/site";
import { AuthCard, Loading } from "@/components/arena/form";
import { ResetPasswordForm } from "./ResetPasswordForm";

export const metadata: Metadata = {
  title: "Choose a new password",
  alternates: { canonical: `${site.url}/auth/reset/` },
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <ArenaShell>
      <Suspense
        fallback={
          <AuthCard title="Choose a new password">
            <Loading />
          </AuthCard>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </ArenaShell>
  );
}
