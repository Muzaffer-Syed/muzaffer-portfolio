import { useEffect, useState } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

/**
 * Types out `text` one character at a time. Pass an array of strings to
 * cycle through them (typing, pausing, deleting, moving to the next).
 */
export default function useTypewriter(strings, { typeSpeed = 55, deleteSpeed = 30, pause = 1600 } = {}) {
  const reduced = usePrefersReducedMotion();
  const list = Array.isArray(strings) ? strings : [strings];
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(reduced ? list[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      setDisplay(list[0]);
      return;
    }

    const current = list[index % list.length];
    let timeout;

    if (!deleting && display.length < current.length) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), typeSpeed);
    } else if (!deleting && display.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length - 1)), deleteSpeed);
    } else if (deleting && display.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % list.length);
    }

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [display, deleting, index, reduced]);

  return display;
}
