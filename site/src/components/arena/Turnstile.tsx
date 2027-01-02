"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

// Public site key only. The matching secret lives in Supabase Auth
// (Bot and Abuse Protection), never in this bundle or repo.
// Empty key = graceful fallback: no widget, no token, auth calls proceed
// exactly as before. That lets this PR merge/deploy before CAPTCHA is
// enabled in Supabase; set the key in Cloudflare Pages env and redeploy
// in the same window as enabling Supabase CAPTCHA (see docs/turnstile.md).
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
export const turnstileConfigured = turnstileSiteKey.length > 0;

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      theme?: "auto" | "light" | "dark";
      size?: "normal" | "flexible" | "compact";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<void> | null = null;
function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("turnstile script failed"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export type TurnstileHandle = { reset: () => void };

/**
 * Renders the Turnstile widget when a site key is configured and reports
 * the single-use token via onToken (null when expired/error/reset).
 * Call ref.reset() after every auth attempt: tokens redeem once and
 * expire after ~300s, so a retry needs a fresh one.
 */
export const Turnstile = forwardRef<TurnstileHandle, { onToken: (token: string | null) => void }>(
  function Turnstile({ onToken }, ref) {
    const hostRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const onTokenRef = useRef(onToken);
    onTokenRef.current = onToken;
    const [failed, setFailed] = useState(false);

    useImperativeHandle(ref, () => ({
      reset() {
        onTokenRef.current(null);
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.reset(widgetIdRef.current);
          } catch {
            // Widget already gone (unmounted); next mount re-renders.
          }
        }
      },
    }));

    useEffect(() => {
      if (!turnstileConfigured || !hostRef.current) return;
      let cancelled = false;
      loadTurnstileScript()
        .then(() => {
          if (cancelled || !hostRef.current || !window.turnstile || widgetIdRef.current) return;
          widgetIdRef.current = window.turnstile.render(hostRef.current, {
            sitekey: turnstileSiteKey,
            theme: "dark",
            size: "flexible",
            callback: (token) => {
              setFailed(false);
              onTokenRef.current(token);
            },
            "expired-callback": () => onTokenRef.current(null),
            "error-callback": () => {
              onTokenRef.current(null);
              setFailed(true);
            },
          });
        })
        .catch(() => {
          if (!cancelled) setFailed(true);
        });
      return () => {
        cancelled = true;
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Already removed.
          }
          widgetIdRef.current = null;
        }
      };
    }, []);

    if (!turnstileConfigured) return null;
    return (
      <div>
        <div ref={hostRef} aria-label="Bot check" />
        {failed && (
          <p className="mt-2 text-sm text-fog">
            The bot check couldn&apos;t load. Check your connection or ad blocker, then reload this page.
          </p>
        )}
      </div>
    );
  },
);
