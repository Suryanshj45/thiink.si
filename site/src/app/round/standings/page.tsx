import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { StandingsView } from "./StandingsView";

export const metadata: Metadata = {
  title: "Standings",
  description: "thiink.si Arena standings for a round, measured against the published AI baseline.",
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
