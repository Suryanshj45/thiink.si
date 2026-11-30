import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { AdminRound } from "./AdminRound";

export const metadata: Metadata = { title: "Run a round", robots: { index: false } };

export default function AdminRoundPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <AdminRound />
      </Suspense>
    </ArenaShell>
  );
}
