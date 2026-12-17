import type { Metadata } from "next";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { ArenaHome } from "./ArenaHome";

export const metadata: Metadata = {
  title: "Arena",
  description:
    "thiink.si Arena: research-style rounds training human judgment, scored against a published AI-only baseline. Round 1: Break the AI, 9–11 January 2027.",
};

export default function ArenaPage() {
  return (
    <ArenaShell width="wide">
      <ArenaHome />
    </ArenaShell>
  );
}
