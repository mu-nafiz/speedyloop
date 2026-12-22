"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ExternalLink,
  FileText,
  FolderKanban,
  History,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Tag,
  Tags,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { AdminSession } from "@/lib/auth/session";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { useTheme } from "@/components/site/ThemeProvider";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/templates", label: "Templates", icon: LayoutTemplate },
  { href: "/admin/posts", label: "Insights / Blog", icon: FileText },
  { href: "/admin/categories", label: "Categories", icon: Tag },
  { href: "/admin/tags", label: "Tags", icon: Tags },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/users", label: "Users & Roles", icon: Users },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
  { href: "/admin/audit-log", label: "Audit Log", icon: History },
];

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("speedyloop-admin-sidebar-collapsed");
    if (saved === "true") setSidebarCollapsed(true);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      window.localStorage.setItem("speedyloop-admin-sidebar-collapsed", String(next));
      return next;
    });
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const renderNavLinks = (onClick?: () => void, collapsed = false) =>
    NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const active = item.exact
        ? pathname === item.href
        : pathname.startsWith(item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClick}
          title={collapsed ? item.label : undefined}
          className={cn(
            "flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors",
            collapsed ? "justify-center px-2" : "gap-3 px-3.5",
            active
              ? "bg-blue-soft text-blue font-semibold"
              : "text-muted hover:bg-surface hover:text-ink"
          )}
        >
          <Icon className="h-4 w-4 shrink-0" />
          {!collapsed && <span>{item.label}</span>}
        </Link>
      );
    });

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-border bg-paper transition-all duration-300 lg:flex",
          sidebarCollapsed ? "w-[74px]" : "w-64"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          {!sidebarCollapsed && (
            <Link href="/admin" className="flex items-center gap-2">
              <img
                src={
                  theme === "dark"
                    ? "/brand/logo-horizontal-white.svg"
                    : "/brand/logo-horizontal-color.svg"
                }
                alt="KodexCanvas"
                className="h-5 w-auto"
              />
            </Link>
          )}
          <button
            type="button"
            onClick={toggleSidebar}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface/70 text-muted transition-colors hover:text-ink",
              sidebarCollapsed && "mx-auto"
            )}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Admin navigation">
          {renderNavLinks(undefined, sidebarCollapsed)}
        </nav>

        <div className="border-t border-border p-3">
          {!sidebarCollapsed && (
            <div className="mb-3 rounded-xl border border-border bg-surface/60 p-3 text-xs">
              <p className="font-semibold text-ink">{session.displayName}</p>
              <p className="mt-0.5 text-muted capitalize">
                {session.role} · {session.mode === "demo" ? "Local Store" : "Supabase"}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            title={sidebarCollapsed ? "Sign Out" : undefined}
            className={cn(
              "btn-glossy btn-glossy-secondary btn-glossy-sm w-full",
              sidebarCollapsed && "!px-0"
            )}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-paper/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="lg:hidden">
              <img
                src={
                  theme === "dark"
                    ? "/brand/logo-horizontal-white.svg"
                    : "/brand/logo-horizontal-color.svg"
                }
                alt="KodexCanvas"
                className="h-5 w-auto"
              />
            </Link>
            <span className="hidden text-xs font-medium text-muted lg:block">
              KodexCanvas Content & Operations Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              target="_blank"
              className="btn-glossy btn-glossy-secondary btn-glossy-sm hidden sm:inline-flex"
            >
              View Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            {/* Mobile 2-line Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Open admin menu"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300",
                  mobileOpen ? "rotate-45" : "-translate-y-[3.5px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300",
                  mobileOpen ? "-rotate-45" : "translate-y-[3.5px]"
                )}
              />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile Right-Side Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity duration-300",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={cn(
            "absolute top-0 right-0 flex h-full w-[82vw] max-w-sm flex-col border-l border-border bg-paper p-5 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="text-sm font-bold text-ink">{session.displayName}</p>
              <p className="text-xs text-muted capitalize">{session.role}</p>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink"
              aria-label="Close admin menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-4 flex-1 space-y-1 overflow-y-auto">
            {renderNavLinks(() => setMobileOpen(false))}
          </nav>

          <div className="space-y-2.5 border-t border-border pt-4">
            <Link
              href="/"
              target="_blank"
              className="btn-glossy btn-glossy-secondary btn-glossy-sm w-full"
            >
              View Public Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="btn-glossy btn-glossy-sm w-full"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
