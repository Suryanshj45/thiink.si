import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { StandingsView } from "./StandingsView";

export const metadata: Metadata = {
  title: "Standings",
  description: "thiink.si Arena standings: who out-thought the machine, ranked by problems solved and penalty.",
};

export default function StandingsPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <StandingsView />
      </Suspense>
    </ArenaShell>
  );
}
