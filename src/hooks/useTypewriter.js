import { useEffect, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Reveals `length` characters one by one. Skips straight to the full string
 * when the user prefers reduced motion.
 */
export default function useTypewriter(length, { delay = 115, startDelay = 250 } = {}) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? length : 0));

  useEffect(() => {
    if (count >= length) return undefined;
    const timer = setTimeout(() => setCount((c) => c + 1), count === 0 ? startDelay : delay);
    return () => clearTimeout(timer);
  }, [count, length, delay, startDelay]);

  return count;
}
