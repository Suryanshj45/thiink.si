import type { Metadata } from "next";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { ArenaHome } from "./ArenaHome";

export const metadata: Metadata = {
  title: "Arena",
  description:
    "thiink.si Arena: weekly human-vs-machine thinking rounds. Every problem already beat every AI model in the gauntlet — can you solve it?",
};

export default function ArenaPage() {
  return (
    <ArenaShell width="wide">
      <ArenaHome />
    </ArenaShell>
  );
}
