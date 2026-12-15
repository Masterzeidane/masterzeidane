"use client";

import { useEffect, useState } from "react";

// True only on devices with a real pointer that can hover (a mouse or trackpad).
// Phones and tablets return false, so hover-only effects stay off there.
// It starts as false so the server render and the first browser render match.
export function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(query.matches);
    const onChange = (event: MediaQueryListEvent) => setCanHover(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return canHover;
}
