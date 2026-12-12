"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Renders its children in the browser only.
 *
 * The template sections size themselves from the viewport width in their initial
 * state (1600 on the server, the real width in the browser). Server-rendering them
 * would produce markup at the wrong scale that React 18 does not correct on
 * hydration, so the page is mounted client-side instead. The template files
 * themselves stay untouched.
 */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
}
