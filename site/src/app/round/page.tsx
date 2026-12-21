import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { RoundView } from "./RoundView";

export const metadata: Metadata = {
  title: "Round",
  description: "A thiink.si round: setters write problems that beat every AI model, then humans try to solve them.",
};

export default function RoundPage() {
  return (
    <ArenaShell width="workspace">
      <Suspense fallback={<Loading />}>
        <RoundView />
      </Suspense>
    </ArenaShell>
  );
}
