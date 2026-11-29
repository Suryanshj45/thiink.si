import { useCallback, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

export function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

let now = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const tickListeners = new Set<() => void>();

function subscribeTick(listener: () => void) {
  tickListeners.add(listener);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      tickListeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    tickListeners.delete(listener);
    if (tickListeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

function getNow() {
  if (now === 0) now = Date.now();
  return now;
}

/** Current time, refreshed every second. `null` during server render. */
export function useNow(): number | null {
  return useSyncExternalStore(subscribeTick, getNow, () => null);
}

const STORAGE_EVENT = "thiink:storage";
// Fallback for browsers where localStorage throws (private mode, quota).
const memory = new Map<string, string>();

function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key)!;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {}
  window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: key }));
}

export function useStoredString(key: string) {
  const subscribe = useCallback(
    (listener: () => void) => {
      const onStorage = (e: StorageEvent) => {
        if (e.key === key) {
          memory.delete(key);
          listener();
        }
      };
      const onLocal = (e: Event) => {
        if ((e as CustomEvent<string>).detail === key) listener();
      };
      window.addEventListener("storage", onStorage);
      window.addEventListener(STORAGE_EVENT, onLocal);
      return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(STORAGE_EVENT, onLocal);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
  const set = useCallback((next: string) => write(key, next), [key]);
  return [value, set] as const;
}
