import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
        href={rest.href}
        onClick={rest.onClick}
        className={cn("btn-glossy", variantClass, sizeClass, className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={cn("btn-glossy", variantClass, sizeClass, className)}
    >
      {content}
    </button>
  );
}
