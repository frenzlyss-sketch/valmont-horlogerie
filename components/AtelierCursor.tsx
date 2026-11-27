"use client";

import React, { useEffect, useState } from "react";

export default function AtelierCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const targetEl = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      setLabel(targetEl?.dataset.cursor || "");
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  const hasLabel = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        width: hasLabel ? 92 : 22,
        height: hasLabel ? 92 : 22,
        borderRadius: "50%",
        border: hasLabel
          ? "1px solid rgba(196, 92, 57, 0.85)"
          : "1px solid rgba(27, 24, 21, 0.32)",
        backgroundColor: hasLabel
          ? "rgba(250, 247, 242, 0.88)"
          : "transparent",
        backdropFilter: hasLabel ? "blur(6px)" : "none",
      }}
    >
      {hasLabel && (
        <span className="text-[10px] uppercase tracking-[0.18em] text-[#1B1815] font-medium text-center px-2 leading-tight">
          {label}
        </span>
      )}
    </div>
  );
}
