import type { ReactNode } from "react";
import { supabaseConfigured } from "@/lib/supabase";
import { Footer } from "../Footer";
import { ArenaNav } from "./ArenaNav";

export function ArenaShell({ children, width = "narrow" }: { children: ReactNode; width?: "narrow" | "wide" }) {
  return (
    <>
      <ArenaNav />
      <main
        id="main"
        className={`mx-auto w-full px-4 pb-24 pt-28 sm:px-6 sm:pt-32 ${width === "narrow" ? "max-w-md" : "max-w-6xl"}`}
      >
        {!supabaseConfigured && (
          <p role="status" className="mb-6 rounded-xl border border-human/30 bg-human/10 px-4 py-3 text-sm text-human">
            The contest platform isn&apos;t connected yet, so accounts are switched off on this build.
          </p>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}
