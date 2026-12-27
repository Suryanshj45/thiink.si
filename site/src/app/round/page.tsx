import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { RoundView } from "./RoundView";

export const metadata: Metadata = {
  title: "Round",
  description:
    "A thiink.si Arena round: register, solve creative ML tasks against a published AI baseline, log your decisions and read the teaching editorial.",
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
