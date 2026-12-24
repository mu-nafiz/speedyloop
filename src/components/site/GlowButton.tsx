"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "dark";
  icon?: React.ReactNode;
}

type GlowButtonProps =
  | (BaseProps & {
      href: string;
      onClick?: () => void;
      type?: never;
      disabled?: never;
    })
  | (BaseProps & {
      href?: never;
      onClick?: () => void;
      type?: "button" | "submit" | "reset";
      disabled?: boolean;
    });

export function GlowButton({
  children,
  className,
  size = "md",
  variant = "primary",
  icon,
  ...rest
}: GlowButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLElement | null>(null);

  const sizeClass =
    size === "sm"
      ? "btn-glossy-sm"
      : size === "lg"
      ? "btn-glossy-lg"
      : "";

  const variantClass =
    variant === "secondary"
      ? "btn-glossy-secondary"
      : variant === "dark"
      ? "btn-glossy-dark"
      : "";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: dx * 3, y: dy * 2.5 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const magneticStyle: React.CSSProperties =
    offset.x !== 0 || offset.y !== 0
      ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
      : {};

  const content = (
    <>
      <span>{children}</span>
      {icon !== undefined ? (
        icon
      ) : (
        <ArrowUpRight className="h-4 w-4 shrink-0 opacity-90" />
      )}
    </>
  );

  if ("href" in rest && rest.href) {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={rest.href}
        onClick={rest.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={magneticStyle}
        className={cn("btn-glossy", variantClass, sizeClass, className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={magneticStyle}
      className={cn("btn-glossy", variantClass, sizeClass, className)}
    >
      {content}
    </button>
  );
}
