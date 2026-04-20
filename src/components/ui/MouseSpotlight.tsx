"use client";

import { useEffect, useRef } from "react";

export default function MouseSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={spotRef}
      className="pointer-events-none fixed z-10 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: 600,
        height: 600,
        background:
          "radial-gradient(circle, rgba(168,85,247,0.06) 0%, rgba(6,182,212,0.03) 40%, transparent 70%)",
        borderRadius: "50%",
        opacity: "var(--spotlight-opacity)",
        transition: "left 0.1s ease-out, top 0.1s ease-out, opacity 0.3s ease",
      }}
    />
  );
}
