"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  FolderKanban,
  Home,
  Info,
  Layers,
  Mail,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import { GlowButton } from "./GlowButton";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Layers },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/insights", label: "Insights", icon: BookOpen },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const activeItem = NAV_LINKS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    );
    const activeEl = activeItem ? linkRefs.current[activeItem.href] : null;
    if (activeEl) {
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });
    } else {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-paper/90 backdrop-blur-md transition-colors">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none"
            aria-label="KodexCanvas Home"
          >
            <img
              src={
                theme === "dark"
                  ? "/brand/logo-horizontal-white.svg"
                  : "/brand/logo-horizontal-color.svg"
              }
              alt="KodexCanvas"
              width={156}
              height={28}
              className="h-7 w-auto"
            />
          </Link>

          {/* Desktop Nav with Sliding Active Pill */}
          <nav
            ref={navRef}
            className="relative hidden items-center gap-0.5 md:flex"
            aria-label="Primary"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 rounded-full bg-surface transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                left: pillStyle.left,
                width: pillStyle.width,
                opacity: pillStyle.opacity,
              }}
            />
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  ref={(el) => {
                    linkRefs.current[item.href] = el;
                  }}
                  href={item.href}
                  className={cn(
                    "relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                    active ? "text-ink font-semibold" : "text-muted hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Theme Toggle + Glossy CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <GlowButton href="/contact" size="sm">
              Discuss Your Project
            </GlowButton>
          </div>

          {/* Mobile Right: Theme Toggle + Advanced 2-line Hamburger */}
          <div className="flex items-center gap-2.5 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/80 text-ink transition-colors hover:bg-surface"
            >
              <span
                className={cn(
                  "absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen ? "rotate-45" : "-translate-y-[3.5px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen ? "-rotate-45" : "translate-y-[3.5px]"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Right-Side Drawer + Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden transition-opacity duration-300",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />

        <aside
          className={cn(
            "absolute top-0 right-0 flex h-full w-[82vw] max-w-sm flex-col border-l border-border bg-paper p-6 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="text-sm font-bold tracking-tight text-ink">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Nav Links WITH Lucide Icons */}
          <nav className="mt-6 flex flex-1 flex-col gap-1.5" aria-label="Mobile Primary">
            {NAV_LINKS.map((item, idx) => {
              const Icon = item.icon;
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ transitionDelay: mobileOpen ? `${idx * 35}ms` : "0ms" }}
                  className={cn(
                    "flex items-center gap-3.5 rounded-xl px-4 py-3 text-base font-medium transition-all duration-200",
                    active
                      ? "bg-blue-soft text-blue font-semibold"
                      : "text-ink hover:bg-surface"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4.5 w-4.5 shrink-0",
                      active ? "text-blue" : "text-muted"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-border pt-5">
            <GlowButton
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full"
            >
              Discuss Your Project
            </GlowButton>
          </div>
        </aside>
      </div>
    </>
  );
}
