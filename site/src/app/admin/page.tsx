import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { Loading } from "@/components/arena/form";
import { AdminHome } from "./AdminHome";

export const metadata: Metadata = { title: "Organizer console", robots: { index: false } };

export default function AdminPage() {
  return (
    <ArenaShell width="wide">
      <Suspense fallback={<Loading />}>
        <AdminHome />
      </Suspense>
    </ArenaShell>
  );
}
