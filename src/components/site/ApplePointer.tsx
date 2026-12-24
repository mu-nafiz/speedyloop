"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type PointerVariant = "default" | "interactive" | "text";

export function ApplePointer() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<PointerVariant>("default");

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("apple-cursor-active");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const resolveVariant = (target: EventTarget | null): PointerVariant => {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, [contenteditable='true']")) {
        return "text";
      }
      if (
        target.closest(
          "a, button, [role='button'], [role='switch'], [role='tab'], [role='option'], label, select"
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      setVariant(resolveVariant(e.target));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("apple-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={cn(
        "apple-pointer",
        visible ? "opacity-100" : "opacity-0",
        variant === "interactive" && "apple-pointer-interactive",
        variant === "text" && "apple-pointer-text",
        pressed && "apple-pointer-pressed"
      )}
    />
  );
}
