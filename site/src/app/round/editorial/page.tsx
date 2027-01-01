import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { EditorialView } from "./EditorialView";

export const metadata: Metadata = {
  title: "Editorial",
  description: "thiink.si Arena editorial: how each problem was meant to be solved, published after the solve window.",
};

export default function EditorialPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <EditorialView />
      </Suspense>
    </ArenaShell>
  );
}
