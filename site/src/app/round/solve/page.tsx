import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { SolveRoom } from "./SolveRoom";

export const metadata: Metadata = {
  title: "Solve room",
  description: "The thiink.si Arena solve room for a live round.",
  robots: { index: false, follow: false },
};

export default function SolvePage() {
  return (
    <ArenaShell width="workspace">
      <Suspense fallback={<Loading />}>
        <SolveRoom />
      </Suspense>
    </ArenaShell>
  );
}
