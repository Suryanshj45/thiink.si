import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { site } from "@/content/site";
import { Loading } from "@/components/arena/form";
import { SetterDesk } from "./SetterDesk";

export const metadata: Metadata = {
  title: "Your problems",
  alternates: { canonical: `${site.url}/round/set/` },
  robots: { index: false, follow: false },
};

export default function SetProblemsPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <SetterDesk />
      </Suspense>
    </ArenaShell>
  );
}
