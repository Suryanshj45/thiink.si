import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { site } from "@/content/site";
import { Loading } from "@/components/arena/form";
import { CheckDesk } from "./CheckDesk";

export const metadata: Metadata = {
  title: "Your checks",
  alternates: { canonical: `${site.url}/check/` },
  robots: { index: false, follow: false },
};

export default function CheckPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <CheckDesk />
      </Suspense>
    </ArenaShell>
  );
}
