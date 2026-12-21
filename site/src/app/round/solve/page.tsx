import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { SolveRoom } from "./SolveRoom";

export const metadata: Metadata = {
  title: "Solve room",
  description:
    "The thiink.si solve room: humans race the clock on problems that already beat every AI model in the gauntlet.",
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
