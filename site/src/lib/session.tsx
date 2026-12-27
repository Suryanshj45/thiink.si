"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { ARENA_HOME, withNext } from "./arena";
import { supabase, supabaseConfigured, type Profile } from "./supabase";

export type Session =
  | { status: "loading" }
  | { status: "unconfigured" }
  | { status: "signed_out" }
  | { status: "error"; user: User; message: string }
  | { status: "signed_in"; user: User; profile: Profile | null };

const LOADING: Session = { status: "loading" };

let current: Session = LOADING;
let currentUserId: string | null = null;
let started = false;
const listeners = new Set<() => void>();

function publish(next: Session) {
  current = next;
  listeners.forEach((l) => l());
}

async function loadProfile(user: User) {
  let data: Profile | null;
  let error: unknown;
  try {
    ({ data, error } = await supabase().from("profiles").select("*").eq("id", user.id).maybeSingle());
  } catch (e) {
    // A rejected fetch must land in the error state (with retry), not spin on loading.
    data = null;
    error = e;
  }
  if (currentUserId !== user.id) return;
  if (error) {
    publish({ status: "error", user, message: "Couldn't load your profile. Check your connection and reload." });
  } else {
    publish({ status: "signed_in", user, profile: data });
  }
}

function start() {
  if (started) return;
  started = true;
  if (!supabaseConfigured) {
    publish({ status: "unconfigured" });
    return;
  }
  supabase().auth.onAuthStateChange((_event, session) => {
    const user = session?.user ?? null;
    if (!user) {
      currentUserId = null;
      publish({ status: "signed_out" });
      return;
    }
    const sameUser = currentUserId === user.id;
    currentUserId = user.id;
    if (sameUser && current.status === "signed_in") {
      publish({ ...current, user });
      return;
    }
    if (!sameUser) publish(LOADING);
    // Awaiting other Supabase calls inside this callback deadlocks the auth client.
    setTimeout(() => void loadProfile(user), 0);
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

export function useSession(): Session {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => LOADING,
  );
}

export async function refreshProfile() {
  if (current.status === "signed_in" || current.status === "error") await loadProfile(current.user);
}

export async function signOut() {
  await supabase().auth.signOut({ scope: "local" });
}

/**
 * For pages that need an account. Sends signed-out visitors to /signin/ and, when
 * `needsProfile`, users without a handle to /onboarding/, both with a return URL.
 * Must render inside <Suspense> (reads search params).
 */
export function useRequireSession({ needsProfile = true }: { needsProfile?: boolean } = {}): Session {
  const session = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  useEffect(() => {
    const query = params.toString();
    const here = query ? `${pathname}?${query}` : pathname;
    if (session.status === "signed_out") {
      router.replace(withNext("/signin/", here));
    } else if (needsProfile && session.status === "signed_in" && !session.profile) {
      router.replace(withNext("/onboarding/", here));
    }
  }, [session, needsProfile, router, pathname, params]);

  return session;
}

/** For sign-in and sign-up: moves an already signed-in user on to `next` (or to onboarding). */
export function useLeaveWhenSignedIn(next: string | null): Session {
  const session = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session.status !== "signed_in") return;
    router.replace(session.profile ? (next ?? ARENA_HOME) : withNext("/onboarding/", next));
  }, [session, next, router]);

  return session;
}
