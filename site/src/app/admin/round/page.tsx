import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { site } from "@/content/site";
import { Loading } from "@/components/arena/form";
import { AdminRound } from "./AdminRound";

export const metadata: Metadata = {
  title: "Run a round",
  alternates: { canonical: `${site.url}/admin/round/` },
  robots: { index: false, follow: false },
};

export default function AdminRoundPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <AdminRound />
      </Suspense>
    </ArenaShell>
  );
}
