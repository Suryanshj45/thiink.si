"use client";

import { useEffect } from "react";
import { captureSource } from "@/lib/source";

/** Records first-touch utm slug (privacy-safe) for registration attribution. */
export function SourceCapture() {
  useEffect(() => {
    captureSource();
  }, []);
  return null;
}
