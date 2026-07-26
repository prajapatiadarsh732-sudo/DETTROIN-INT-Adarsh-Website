import { useEffect } from "react";

/**
 * Locks page scroll while a mobile menu or lightbox modal is open.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
