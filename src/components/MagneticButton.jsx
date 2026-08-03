import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

let rippleId = 0;

/**
 * A button that gently pulls toward the cursor when hovered (magnetic effect)
 * and spawns a real expanding ripple from the click point.
 */
export default function MagneticButton({ as = "a", className = "", children, onClick, ...props }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [ripples, setRipples] = useState([]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.35);
    y.set(relY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = rippleId++;
      const size = Math.max(rect.width, rect.height) * 1.6;
      const newRipple = {
        id,
        size,
        left: e.clientX - rect.left - size / 2,
        top: e.clientY - rect.top - size / 2,
      };
      setRipples((r) => [...r, newRipple]);
      setTimeout(() => {
        setRipples((r) => r.filter((rp) => rp.id !== id));
      }, 650);
    }
    onClick?.(e);
  };

  const Component = motion[as] ?? motion.a;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{ x: reduced ? 0 : springX, y: reduced ? 0 : springY }}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {children}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="pointer-events-none absolute rounded-full bg-white"
          style={{ width: r.size, height: r.size, left: r.left, top: r.top }}
        />
      ))}
    </Component>
  );
}
