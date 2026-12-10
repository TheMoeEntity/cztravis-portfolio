"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/**
 * Whether the page is scrolled more than `screens` screen heights down.
 *
 * useSyncExternalStore reads the value on every scroll event, but React
 * only re-renders when the answer flips (a boolean), so scrolling costs a
 * comparison per frame, not a render. On the server there is no scroll, so
 * it's false: the page arrives with whatever this controls hidden.
 */
export function useScrolledPast(screens: number): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > window.innerHeight * screens,
    () => false,
  );
}
