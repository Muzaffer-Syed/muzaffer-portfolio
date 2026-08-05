import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

/**
 * Staggers the reveal of an element's direct children as the container
 * enters the viewport. Returns a ref to attach to the container.
 */
export default function useScrollReveal({
  selector = ":scope > *",
  y = 32,
  stagger = 0.08,
  start = "top 82%",
} = {}) {
  const containerRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !containerRef.current) return;

    const el = containerRef.current;
    const targets = el.querySelectorAll(selector);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: "play none none none",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reduced, selector, y, stagger, start]);

  return containerRef;
}
