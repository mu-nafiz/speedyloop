"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export function ModernSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center justify-between gap-4 rounded-xl border bg-paper px-4 py-3 text-left text-sm transition-all duration-200",
          open
            ? "border-blue ring-2 ring-blue/20"
            : "border-border hover:border-ink/30"
        )}
      >
        <span className={cn("truncate font-medium", selected ? "text-ink" : "text-muted")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
            open && "rotate-180 text-blue"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 left-0 z-30 mt-2 origin-top overflow-hidden rounded-xl border border-border bg-paper p-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.22)] animate-in fade-in zoom-in-95 duration-150"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors",
                  isSelected
                    ? "bg-blue-soft font-semibold text-blue"
                    : "text-ink hover:bg-surface"
                )}
              >
                <div className="min-w-0">
                  <p className="truncate">{opt.label}</p>
                  {opt.description && (
                    <p className="mt-0.5 truncate text-xs font-normal text-muted">
                      {opt.description}
                    </p>
                  )}
                </div>
                {isSelected && <Check className="h-4 w-4 shrink-0 text-blue" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
