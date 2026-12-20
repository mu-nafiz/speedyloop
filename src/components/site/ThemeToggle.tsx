"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative inline-flex h-8 w-[60px] shrink-0 cursor-pointer items-center rounded-full p-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
        isDark
          ? "bg-gradient-to-b from-[#2f3036] to-[#232429] ring-2 ring-white/25 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),0_4px_12px_rgba(0,0,0,0.3)]"
          : "bg-gradient-to-b from-[#d8dade] to-[#e7e9ec] ring-1 ring-black/10 shadow-[inset_0_2px_5px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.06)]",
        className
      )}
    >
      {/* Thumb */}
      <span
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isDark
            ? "translate-x-[28px] bg-gradient-to-br from-[#9d4edd] via-[#7b2cbf] to-[#5a189a] text-white ring-1 ring-[#c77dff]/60 shadow-[0_0_14px_rgba(157,78,221,0.75),inset_0_1px_1px_rgba(255,255,255,0.45)]"
            : "translate-x-0 bg-gradient-to-b from-[#ffffff] to-[#dfe2e6] text-[#1f2328] ring-[1.5px] ring-[#2c2f36] shadow-[0_2px_5px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.9)]"
        )}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 stroke-[2.2]" />
        ) : (
          <Sun className="h-3.5 w-3.5 stroke-[2.2]" />
        )}
      </span>
    </button>
  );
}
