"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./kodex-workbench.css";

/**
 * KodexWorkbench — "Custom Code" (মিনি VS Code + লাইভ প্রিভিউ + টার্মিনাল) এবং
 * "WordPress" (ইন্টারঅ্যাক্টিভ WP অ্যাডমিন ড্যাশবোর্ড) — দুই ট্যাবে এক উইজেট।
 * কোনো বাইরের লাইব্রেরি নেই (নিজস্ব সিনট্যাক্স হাইলাইটার)। প্রথমবার দৃশ্যে এলে অটো-ডেমো চলে,
 * ইউজার ক্লিক করলেই ডেমো থেমে নিয়ন্ত্রণ ইউজারের হাতে যায়।
 */

/* ───────────────────────── ফাইল ডেটা (ডেমো কোডবেস) ───────────────────────── */
type Lang = "tsx" | "ts" | "css" | "json" | "env" | "md";
type FileDef = { lang: Lang; code: string };

const FILES: Record<string, FileDef> = {
  "app/layout.tsx": {
    lang: "tsx",
    code: `import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Acme Studio — Custom Web Apps",
  description: "Fast, SEO-ready, built to scale.",
};

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}`,
  },
  "app/page.tsx": {
    lang: "tsx",
    code: `import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <ContactForm />
    </main>
  );
}`,
  },
  "app/globals.css": {
    lang: "css",
    code: `:root {
  --accent: #6d5efc;
  --radius: 16px;
}

.hero {
  display: grid;
  gap: 16px;
  padding: 96px 24px;
  text-align: center;
}

.btn {
  background: var(--accent);
  border-radius: var(--radius);
}`,
  },
  "app/api/contact/route.ts": {
    lang: "ts",
    code: `import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const data = schema.safeParse(await req.json());
  if (!data.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  // send to CRM / inbox
  return NextResponse.json({ ok: true });
}`,
  },
  "components/Hero.tsx": {
    lang: "tsx",
    code: `export default function Hero() {
  return (
    <section className="hero">
      <span className="badge">Custom Web Apps</span>
      <h1>Software that grows with your business.</h1>
      <p>Fast, secure and built around your workflow.</p>
      <a href="#contact" className="btn">
        Start your project →
      </a>
    </section>
  );
}`,
  },
  "components/ContactForm.tsx": {
    lang: "tsx",
    code: `"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    await fetch("/api/contact", { method: "POST", body: JSON.stringify(body) });
    setSent(true);
  }

  return sent ? <p>Thanks! We'll reply within 24h.</p> : (
    <form id="contact" onSubmit={onSubmit}>
      <input name="email" type="email" required />
      <button>Send</button>
    </form>
  );
}`,
  },
  "lib/seo.ts": {
    lang: "ts",
    code: `export const siteUrl = "https://example.com";

export function jsonLd(name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url: siteUrl,
  };
}`,
  },
  ".env.local": {
    lang: "env",
    code: `NEXT_PUBLIC_SITE_URL=https://example.com
CONTACT_WEBHOOK_URL=https://hooks.example.com/lead`,
  },
  "next.config.ts": {
    lang: "ts",
    code: `import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
};

export default config;`,
  },
  "package.json": {
    lang: "json",
    code: `{
  "name": "client-site",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "zod": "^3.23.0"
  }
}`,
  },
  "README.md": {
    lang: "md",
    code: `# Client Site

Custom Next.js build by Acme Studio.

- Fast: 100 Lighthouse
- SEO-ready metadata
- Typed API routes`,
  },
};

type TNode = { name: string; path: string; dir: boolean; children: TNode[] };
function buildTree(): TNode[] {
  const root: TNode = { name: "", path: "", dir: true, children: [] };
  Object.keys(FILES).forEach((p) => {
    const parts = p.split("/");
    let cur = root;
    parts.forEach((part, i) => {
      const path = parts.slice(0, i + 1).join("/");
      const dir = i < parts.length - 1;
      let n = cur.children.find((c) => c.name === part);
      if (!n) {
        n = { name: part, path, dir, children: [] };
        cur.children.push(n);
      }
      cur = n;
    });
  });
  const sort = (n: TNode) => {
    n.children.sort((a, b) => (a.dir === b.dir ? a.name.localeCompare(b.name) : a.dir ? -1 : 1));
    n.children.forEach(sort);
  };
  sort(root);
  return root.children;
}
const TREE = buildTree();

const FILE_ICON: Record<Lang, { t: string; c: string }> = {
  tsx: { t: "TSX", c: "#38bdf8" },
  ts: { t: "TS", c: "#3b82f6" },
  css: { t: "#", c: "#a78bfa" },
  json: { t: "{}", c: "#fbbf24" },
  env: { t: "●", c: "#34d399" },
  md: { t: "M↓", c: "#94a3b8" },
};
const LANG_LABEL: Record<Lang, string> = {
  tsx: "TypeScript JSX", ts: "TypeScript", css: "CSS", json: "JSON", env: "Dotenv", md: "Markdown",
};

/* ───────────────────────── সিনট্যাক্স হাইলাইটার ───────────────────────── */
const TS_RE =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|((?<=>)[^<>{}=\n]+(?=<))|(\b(?:import|from|export|default|function|const|let|return|async|await|type|new|if|else)\b)|(<\/?[A-Za-z][\w.]*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Z][A-Za-z0-9_]*\b)|(\b[a-z_$][\w$]*(?=\())/g;
const TS_CLS = ["", "com", "str", "txt", "kw", "tag", "num", "typ", "fn"];
const CSS_RE =
  /(\/\*.*?\*\/)|(#[0-9a-fA-F]{3,8}\b)|(\b\d+(?:\.\d+)?(?:px|rem|em|%)?)|(--[\w-]+)|(\b[a-z-]+(?=\s*:))|(^\s*[.:#][\w-]+)|(\b(?:var|url)(?=\())/g;
const CSS_CLS = ["", "com", "num", "num", "var", "prop", "fn", "fn"];

function hl(line: string, lang: Lang): React.ReactNode {
  if (lang === "env") {
    const m = line.match(/^([A-Z0-9_]+)(=)(.*)$/);
    if (m)
      return (
        <>
          <span className="kx-kw">{m[1]}</span>
          <span className="kx-pn">=</span>
          <span className="kx-str">{m[3]}</span>
        </>
      );
    return line;
  }
  if (lang === "md") {
    if (/^#/.test(line)) return <span className="kx-kw">{line}</span>;
    if (/^\s*-\s/.test(line))
      return (
        <>
          <span className="kx-num">-</span>
          {line.replace(/^\s*-/, "")}
        </>
      );
    return line;
  }
  if (lang === "json") {
    const out: React.ReactNode[] = [];
    let last = 0;
    let k = 0;
    for (const m of line.matchAll(/("(?:[^"\\]|\\.)*")(\s*:)?|(\b\d+(?:\.\d+)?\b)/g)) {
      const i = m.index!;
      if (i > last) out.push(line.slice(last, i));
      if (m[1] && m[2]) {
        out.push(<span key={k++} className="kx-prop">{m[1]}</span>);
        out.push(m[2]);
      } else if (m[1]) out.push(<span key={k++} className="kx-str">{m[1]}</span>);
      else out.push(<span key={k++} className="kx-num">{m[0]}</span>);
      last = i + m[0].length;
    }
    if (last < line.length) out.push(line.slice(last));
    return out;
  }
  if (lang === "tsx" && /^\s*[A-Z][\w ,'’!.→-]*$/.test(line) && !/^\s*(Promise|Record)/.test(line)) return line;
  const re = lang === "css" ? CSS_RE : TS_RE;
  const cls = lang === "css" ? CSS_CLS : TS_CLS;
  const out: React.ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(re)) {
    const i = m.index!;
    if (i > last) out.push(line.slice(last, i));
    const g = m.findIndex((v, idx) => idx > 0 && v !== undefined);
    out.push(<span key={k++} className={"kx-" + cls[g]}>{m[0]}</span>);
    last = i + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/* ───────────────────────── ছোট ইউটিলিটি ───────────────────────── */
const ICON: Record<string, string> = {
  dash: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z",
  pin: "M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z",
  file: "M6 2h9l5 5v15H6zM14 2v6h6",
  image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M9 9.5h.01",
  brush: "M18 3l3 3-9 9-3-3zM9 12c-3 0-4 2-4 4s-1 3-2 3c4 1 8 0 8-4",
  plug: "M9 2v6M15 2v6M6 8h12v4a6 6 0 01-12 0zM12 18v4",
  sliders: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4",
  sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M21 13a9 9 0 11-10-10 7 7 0 0010 10z",
  copy: "M9 9h11v11H9zM5 15V4h11",
  play: "M7 4l13 8-13 8z",
  replay: "M3 12a9 9 0 109-9M3 4v5h5",
  menu: "M4 6h16M4 12h16M4 18h16",
  x: "M6 6l12 12M18 6L6 18",
  chev: "M9 6l6 6-6 6",
  branch: "M6 3v12M18 6a3 3 0 100 .01M6 18a3 3 0 100 .01M18 9c0 5-12 2-12 6",
  check: "M5 12l4 4 10-10",
  plus: "M12 5v14M5 12h14",
  undo: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3",
  redo: "M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",
};
function Ic({ n, fill, size = 16 }: { n: string; fill?: boolean; size?: number }) {
  return (
    <svg className="kxw-ic" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON[n]} />
    </svg>
  );
}

function useTween(target: number, ms = 900) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const s = from.current;
    const d = target - s;
    if (d === 0) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const val = s + d * (1 - Math.pow(1 - p, 3));
      from.current = val;
      setV(val);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

type Mode = "idle" | "play" | "static";
type CursorApi = { pointTo: (sel: string) => boolean; click: () => void; hide: () => void };
type PaneProps = { active: boolean; mode: Mode; interrupt: number; cursor: CursorApi; siteName: string };

function makeWait(runRef: React.MutableRefObject<number>) {
  return (ms: number, id: number) =>
    new Promise<void>((res, rej) =>
      setTimeout(() => (runRef.current === id ? res() : rej(new Error("abort"))), ms)
    );
}

/* ───────────────────────── IDE ট্যাব ───────────────────────── */
type TermLine = { t: string; k: "cmd" | "ok" | "dim" | "plain" | "acc" | "warn"; d: number };
const TERM: TermLine[] = [
  { t: "npm run build", k: "cmd", d: 600 },
  { t: "  ▲ Next.js 15.1", k: "dim", d: 350 },
  { t: "  Creating an optimized production build …", k: "dim", d: 700 },
  { t: "✓ Compiled successfully in 3.2s", k: "ok", d: 350 },
  { t: "✓ Linting and checking validity of types", k: "ok", d: 300 },
  { t: "✓ Generating static pages (6/6)", k: "ok", d: 450 },
  { t: "", k: "plain", d: 100 },
  { t: "Route (app)                  Size     First Load JS", k: "dim", d: 120 },
  { t: "┌ ○ /                        1.2 kB   98 kB", k: "plain", d: 120 },
  { t: "├ ○ /_not-found", k: "plain", d: 120 },
  { t: "└ ƒ /api/contact", k: "plain", d: 300 },
  { t: "", k: "plain", d: 80 },
  { t: "Lighthouse  Perf 100 · A11y 100 · Best Practices 100 · SEO 100", k: "acc", d: 500 },
  { t: "✓ Ready — deployed in 14s", k: "ok", d: 0 },
];

function IdePane({ active, mode, interrupt, cursor }: PaneProps) {
  const [dirs, setDirs] = useState<Record<string, boolean>>({});
  const [tabs, setTabs] = useState<string[]>([]);
  const [cur, setCur] = useState<string | null>(null);
  const [typed, setTyped] = useState<number>(Infinity);
  const [stage, setStage] = useState(0);
  const [term, setTerm] = useState<TermLine[]>([]);
  const [expOpen, setExpOpen] = useState(false);
  const [toast, setToast] = useState("");
  const runRef = useRef(0);
  const termRun = useRef(0);
  const playing = useRef(false);
  const started = useRef(false);
  const termBox = useRef<HTMLDivElement>(null);
  const wait = useMemo(() => makeWait(runRef), []);
  const twait = useMemo(() => makeWait(termRun), []);

  const showFinal = () => {
    setDirs({ app: true, components: true });
    setTabs(["app/layout.tsx", "components/Hero.tsx", "components/ContactForm.tsx"]);
    setCur("components/Hero.tsx");
    setTyped(Infinity);
    setStage(4);
    setTerm(TERM);
  };
  const finalize = () => {
    runRef.current++;
    termRun.current++;
    playing.current = false;
    cursor.hide();
    setTyped(Infinity);
    setStage(4);
    setTerm(TERM);
    setTabs((t) => (t.length ? t : ["components/Hero.tsx"]));
    setCur((c) => c ?? "components/Hero.tsx");
    setDirs((d) => (Object.keys(d).length ? d : { app: true, components: true }));
  };

  const runBuild = async () => {
    const id = ++termRun.current;
    setStage((s) => Math.max(s, 3));
    setTerm([]);
    try {
      for (const l of TERM) {
        setTerm((t) => [...t, l]);
        await twait(l.d, id);
      }
      setStage(4);
    } catch {
      /* abort */
    }
  };

  const openFile = (p: string) => {
    setTabs((t) => (t.includes(p) ? t : [...t, p]));
    setCur(p);
    setExpOpen(false);
  };
  const toggleDir = (p: string) => setDirs((d) => ({ ...d, [p]: !d[p] }));
  const closeTab = (p: string) => {
    setTabs((t) => {
      const i = t.indexOf(p);
      const n = t.filter((x) => x !== p);
      if (cur === p) setCur(n.length ? n[Math.max(0, i - 1)] : null);
      return n;
    });
  };

  async function playDemo() {
    const id = ++runRef.current;
    playing.current = true;
    const go = async (sel: string, action: () => void, hold = 450) => {
      cursor.pointTo(sel);
      await wait(750, id);
      cursor.click();
      action();
      await wait(hold, id);
    };
    const typeCurrent = async (path: string) => {
      const len = FILES[path].code.length;
      for (let n = 0; n < len; n += 3) {
        setTyped(n);
        await wait(14, id);
      }
      setTyped(Infinity);
      await wait(350, id);
    };
    try {
      setDirs({}); setTabs([]); setCur(null); setStage(0); setTerm([]); setTyped(Infinity);
      await wait(700, id);
      await go('[data-kx="dir:app"]', () => setDirs((d) => ({ ...d, app: true })));
      await go('[data-kx="file:app/layout.tsx"]', () => { setTyped(0); openFile("app/layout.tsx"); }, 120);
      await typeCurrent("app/layout.tsx");
      setStage(1);
      await go('[data-kx="dir:components"]', () => setDirs((d) => ({ ...d, components: true })));
      await go('[data-kx="file:components/Hero.tsx"]', () => { setTyped(0); openFile("components/Hero.tsx"); }, 120);
      await typeCurrent("components/Hero.tsx");
      setStage(2);
      await go('[data-kx="file:components/ContactForm.tsx"]', () => { setTyped(0); openFile("components/ContactForm.tsx"); }, 120);
      await typeCurrent("components/ContactForm.tsx");
      setStage(3);
      await go('[data-kx="run"]', () => { runBuild(); }, 300);
      cursor.hide();
      playing.current = false;
    } catch {
      /* abort */
    }
  }

  useEffect(() => {
    if (mode === "static") showFinal();
  }, [mode]);
  useEffect(() => {
    if (mode === "play" && active && !started.current) {
      started.current = true;
      playDemo();
    }
  }, [mode, active]);
  useEffect(() => {
    if (!active && playing.current) finalize();
  }, [active]);
  useEffect(() => {
    if (interrupt > 0 && playing.current) finalize();
  }, [interrupt]);
  useEffect(() => {
    if (termBox.current) termBox.current.scrollTop = termBox.current.scrollHeight;
  }, [term]);

  const file = cur ? FILES[cur] : null;
  const visible = file ? (typed >= file.code.length ? file.code : file.code.slice(0, typed)) : "";
  const lines = visible.split("\n");
  const typing = !!file && typed < file.code.length;

  const copy = async () => {
    if (!file) return;
    try { await navigator.clipboard.writeText(file.code); } catch { /* ignore */ }
    setToast("Copied!");
    setTimeout(() => setToast(""), 1400);
  };

  const row = (n: TNode, depth: number): React.ReactNode => {
    if (n.dir) {
      const open = !!dirs[n.path];
      return (
        <div key={n.path}>
          <button className="kxi-row" data-kx={"dir:" + n.path} style={{ paddingLeft: 10 + depth * 14 }} onClick={() => toggleDir(n.path)}>
            <span className={"kxi-chev" + (open ? " open" : "")}><Ic n="chev" size={12} /></span>
            <span className={"kxi-folder" + (open ? " open" : "")} />
            <span className="kxi-name">{n.name}</span>
          </button>
          <div className={"kxi-kids" + (open ? " open" : "")}><div>{n.children.map((c) => row(c, depth + 1))}</div></div>
        </div>
      );
    }
    const ic = FILE_ICON[FILES[n.path].lang];
    return (
      <button key={n.path} className={"kxi-row" + (cur === n.path ? " on" : "")} data-kx={"file:" + n.path}
        style={{ paddingLeft: 10 + depth * 14 + 16 }} onClick={() => openFile(n.path)}>
        <span className="kxi-ficon" style={{ color: ic.c, borderColor: ic.c + "55", background: ic.c + "1a" }}>{ic.t}</span>
        <span className="kxi-name">{n.name}</span>
      </button>
    );
  };

  return (
    <div className="kxi">
      <aside className={"kxi-exp" + (expOpen ? " open" : "")}>
        <div className="kxi-exphead"><span>EXPLORER</span><span className="kxi-proj">client-site</span></div>
        <div className="kxi-tree">{TREE.map((n) => row(n, 0))}</div>
      </aside>

      <section className="kxi-main">
        <div className="kxi-tabbar">
          <button className="kxi-burger" aria-label="Explorer" onClick={() => setExpOpen((o) => !o)}><Ic n="menu" /></button>
          <div className="kxi-tabs">
            {tabs.map((p) => {
              const ic = FILE_ICON[FILES[p].lang];
              return (
                <div key={p} className={"kxi-tab" + (cur === p ? " on" : "")} onClick={() => setCur(p)}>
                  <span className="kxi-ficon sm" style={{ color: ic.c, borderColor: ic.c + "55", background: ic.c + "1a" }}>{ic.t}</span>
                  <span>{p.split("/").pop()}</span>
                  <button className="kxi-x" aria-label="Close" onClick={(e) => { e.stopPropagation(); closeTab(p); }}><Ic n="x" size={12} /></button>
                </div>
              );
            })}
          </div>
          <div className="kxi-tools">
            <button className="kxi-btn" data-kx="run" onClick={() => { if (!playing.current) runBuild(); }}><Ic n="play" fill size={11} /> Run build</button>
            <button className="kxi-ibtn" title="Copy file" onClick={copy}><Ic n="copy" /></button>
            <button className="kxi-ibtn" title="Replay demo" onClick={() => { setDirs({}); setTabs([]); setCur(null); setStage(0); setTerm([]); playing.current = true; playDemo(); }}><Ic n="replay" /></button>
          </div>
        </div>

        {file ? (
          <>
            <div className="kxi-crumb">
              {cur!.split("/").map((s, i, a) => (<React.Fragment key={i}><span className={i === a.length - 1 ? "last" : ""}>{s}</span>{i < a.length - 1 && <i>›</i>}</React.Fragment>))}
            </div>
            <div className="kxi-code">
              <div className="kxi-lines">
                {lines.map((ln, i) => (
                  <div key={i} className={"kxi-line" + (typing && i === lines.length - 1 ? " cur" : "")}>
                    <span className="kxi-ln">{i + 1}</span>
                    <span className="kxi-tx">{hl(ln, file.lang)}{typing && i === lines.length - 1 && <span className="kxi-caret" />}{ln === "" && "\u200b"}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="kxi-empty">
            <div className="kxi-empty-logo"><span>{"</>"}</span></div>
            <p>Select a file from the explorer</p>
            <small>or press ▶ Run build</small>
          </div>
        )}

        <div className="kxi-term">
          <div className="kxi-termhead"><span className="on">TERMINAL</span><span>PROBLEMS <b>0</b></span><span>OUTPUT</span></div>
          <div className="kxi-termbody" ref={termBox}>
            {term.length === 0 && <div className="kxi-tl dim">$ <span className="kxi-caret" /></div>}
            {term.map((l, i) => (
              <div key={i} className={"kxi-tl " + l.k}>{l.k === "cmd" ? <><span className="pr">~/client-site $</span> {l.t}</> : l.t || "\u00a0"}</div>
            ))}
          </div>
        </div>
      </section>

      <aside className="kxi-pv">
        <Preview stage={stage} />
      </aside>

      <footer className="kxi-status">
        <span className="br"><Ic n="branch" size={12} /> main</span>
        <span>✓ 0</span><span>⚠ 0</span>
        <span className="sp" />
        {file && <span>Ln {lines.length}, Col {(lines[lines.length - 1] || "").length + 1}</span>}
        <span>Spaces: 2</span><span>UTF-8</span>
        {file && <span>{LANG_LABEL[file.lang]}</span>}
        <span className="ok">Prettier ✓</span>
      </footer>
      <div className={"kxw-toast" + (toast ? " on" : "")}>{toast}</div>
    </div>
  );
}

function Preview({ stage }: { stage: number }) {
  return (
    <div className="kxv">
      <div className="kxv-bar">
        <span className="kxv-lock"><Ic n="lock" size={10} /></span>
        <span className="kxv-url">acme-studio.com</span>
        <span className={"kxv-live" + (stage >= 4 ? " on" : "")}>● Live</span>
      </div>
      <div className="kxv-page">
        <div className={"kxv-nav blk" + (stage >= 1 ? " on" : "")}><b>Acme</b><i /><i /><i /><em>Contact</em></div>
        <div className={"kxv-hero blk" + (stage >= 2 ? " on" : "")}>
          <span className="kxv-badge">Custom Web Apps</span>
          <h4>Software that grows with your business.</h4>
          <p>Fast, secure and built around your workflow.</p>
          <u>Start your project →</u>
        </div>
        <div className={"kxv-form blk" + (stage >= 3 ? " on" : "")}>
          <div className="kxv-input">you@company.com</div><div className="kxv-send">Send</div>
        </div>
        {stage < 1 && <div className="kxv-skel"><i /><i /><i /></div>}
        <div className={"kxv-lh" + (stage >= 4 ? " on" : "")}>
          {[["100", "Perf"], ["100", "A11y"], ["100", "BP"], ["100", "SEO"]].map(([n, l]) => (
            <div key={l}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle className="arc" cx="18" cy="18" r="15" /></svg><b>{n}</b><small>{l}</small></div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── WordPress ট্যাব ───────────────────────── */
type WpView = "dash" | "pages" | "editor" | "plugins";
const PLUGINS = [
  { id: "seo", name: "SEO Suite", desc: "Meta, schema & sitemaps", gain: 14 },
  { id: "cache", name: "Speed Cache", desc: "Page cache & image optimization", gain: 16 },
  { id: "security", name: "Security Shield", desc: "Firewall, login protection, backups", gain: 12 },
  { id: "forms", name: "Smart Forms", desc: "Leads straight to your inbox", gain: 2 },
] as const;
type PlugId = (typeof PLUGINS)[number]["id"];

const HEADLINE_FINAL = "Your Business Deserves More Than Just a Website.";
const SWATCH = ["#1d2327", "#6d5efc", "#0ea5e9", "#e11d48"];

function WpPane({ active, mode, interrupt, cursor, siteName }: PaneProps) {
  const [view, setView] = useState<WpView>("dash");
  const [on, setOn] = useState<Record<PlugId, boolean>>({ seo: false, cache: false, security: false, forms: false });
  const [headline, setHeadline] = useState("Welcome to our website");
  const [para, setPara] = useState("We build websites that help your business grow. Click here to edit this text.");
  const [color, setColor] = useState(0);
  const [align, setAlign] = useState<"left" | "center">("left");
  const [status, setStatus] = useState<"Draft" | "Published">("Draft");
  const [saving, setSaving] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [acts, setActs] = useState<{ t: string; s: string; k: "pub" | "upd" | "draft" }[]>([
    { t: "Pricing", s: "Updated · yesterday", k: "upd" },
    { t: "About us", s: "Published · 3 days ago", k: "pub" },
    { t: "New blog post", s: "Draft · last week", k: "draft" },
  ]);
  const [toast, setToast] = useState("");
  const runRef = useRef(0);
  const playing = useRef(false);
  const started = useRef(false);
  const headRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLDivElement>(null);
  const wait = useMemo(() => makeWait(runRef), []);

  const gains = PLUGINS.reduce((s, p) => s + (on[p.id] ? p.gain : 0), 0);
  const score = 54 + gains;
  const tScore = useTween(score);
  const lcp = 3.8 - (on.cache ? 1.9 : 0) - (on.seo ? 0.5 : 0) - (on.security ? 0.2 : 0);
  const cls = 0.19 - (on.cache ? 0.1 : 0) - (on.seo ? 0.06 : 0);
  const inp = 360 - (on.cache ? 170 : 0) - (on.seo ? 40 : 0) - (on.security ? 20 : 0);
  const tl = useTween(lcp), tc = useTween(cls), ti = useTween(inp);
  const C = 2 * Math.PI * 44;
  const tone = tScore < 65 ? "bad" : tScore < 85 ? "mid" : "good";
  const label = tScore < 65 ? "Needs attention" : tScore < 85 ? "Getting better" : "Excellent";

  const say = (m: string, ms = 2200) => { setToast(m); setTimeout(() => setToast(""), ms); };
  const toggle = (id: PlugId) => setOn((o) => ({ ...o, [id]: !o[id] }));
  const publish = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setStatus("Published");
      setActs((a) => [{ t: "Home", s: "Published · just now", k: "pub" as const }, ...a.filter((x) => x.t !== "Home")]);
      say("Published — your page is live ✓");
    }, 650);
  };

  useEffect(() => { if (headRef.current && headRef.current.innerText !== headline) headRef.current.innerText = headline; }, [headline, view]);
  useEffect(() => { if (paraRef.current && paraRef.current.innerText !== para) paraRef.current.innerText = para; }, [para, view]);

  const finalize = () => {
    runRef.current++;
    playing.current = false;
    cursor.hide();
    setHeadline((h) => (h === "" ? HEADLINE_FINAL : h));
  };

  async function playDemo() {
    const id = ++runRef.current;
    playing.current = true;
    const go = async (sel: string, action: () => void, hold = 500) => {
      cursor.pointTo(sel);
      await wait(800, id);
      cursor.click();
      action();
      await wait(hold, id);
    };
    try {
      await wait(1400, id);
      await go('[data-kx="nav:plugins"]', () => setView("plugins"), 700);
      for (const p of ["seo", "cache", "security"] as PlugId[]) await go(`[data-kx="plug:${p}"]`, () => toggle(p), 650);
      await go('[data-kx="nav:pages"]', () => setView("pages"), 700);
      await go('[data-kx="edit-home"]', () => setView("editor"), 700);
      cursor.pointTo('[data-kx="heading"]');
      await wait(800, id);
      cursor.click();
      setHeadline("");
      await wait(250, id);
      for (let i = 1; i <= HEADLINE_FINAL.length; i++) { setHeadline(HEADLINE_FINAL.slice(0, i)); await wait(34, id); }
      await wait(350, id);
      await go('[data-kx="swatch:1"]', () => setColor(1), 500);
      await go('[data-kx="publish"]', () => publish(), 1500);
      await go('[data-kx="nav:dash"]', () => setView("dash"), 900);
      cursor.hide();
      playing.current = false;
    } catch { /* abort */ }
  }

  useEffect(() => {
    if (mode === "static") { setOn({ seo: true, cache: true, security: true, forms: true }); setHeadline(HEADLINE_FINAL); setColor(1); }
  }, [mode]);
  useEffect(() => {
    if (mode === "play" && active && !started.current) { started.current = true; playDemo(); }
  }, [mode, active]);
  useEffect(() => { if (!active && playing.current) finalize(); }, [active]);
  useEffect(() => { if (interrupt > 0 && playing.current) finalize(); }, [interrupt]);

  const nav: { id: string; label: string; ic: string; v?: WpView; badge?: number }[] = [
    { id: "dash", label: "Dashboard", ic: "dash", v: "dash" },
    { id: "posts", label: "Posts", ic: "pin" },
    { id: "pages", label: "Pages", ic: "file", v: "pages" },
    { id: "media", label: "Media", ic: "image" },
    { id: "look", label: "Appearance", ic: "brush" },
    { id: "plugins", label: "Plugins", ic: "plug", v: "plugins", badge: 4 - Object.values(on).filter(Boolean).length },
    { id: "settings", label: "Settings", ic: "sliders" },
  ];
  const curNav = view === "editor" ? "pages" : view;

  const metric = (name: string, val: string, pct: number, good: boolean) => (
    <div className="kxp-met" key={name}>
      <div className="kxp-met-t"><span>{name}</span><b className={good ? "g" : "a"}>{val}</b></div>
      <div className="kxp-bar"><i className={good ? "g" : "a"} style={{ width: Math.max(6, Math.min(100, pct)) + "%" }} /></div>
    </div>
  );

  return (
    <div className="kxp">
      <div className="kxp-admin">
        <span className="wpl">W</span><span>{siteName}</span>
        <span className="sep">+ New</span><span className="sep">Visit Site ↗</span>
        <span className="sp" /><span>Howdy, Client</span>
      </div>
      <div className="kxp-wrap">
        <nav className="kxp-side">
          {nav.map((n) => (
            <button key={n.id} data-kx={"nav:" + n.id} className={curNav === (n.v ?? "") ? "on" : ""}
              onClick={() => (n.v ? setView(n.v) : say("This is a live demo — try Dashboard, Pages or Plugins"))}>
              <Ic n={n.ic} size={17} /><span>{n.label}</span>{!!n.badge && <em>{n.badge}</em>}
            </button>
          ))}
        </nav>

        <main className="kxp-main">
          {view === "dash" && (
            <div className="kxp-dash">
              <div className="kxp-hello">
                <div><h3>Welcome to WordPress, Client!</h3><p>Everything you need to run your website — simple, fast and fully in your control.</p></div>
                <div className="kxp-chips"><button onClick={() => setView("pages")}>Edit your homepage</button><button onClick={() => setView("plugins")}>Manage plugins</button></div>
              </div>

              <section className="kxp-card health">
                <h4>Site Health</h4>
                <div className="kxp-gauge">
                  <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" className="bg" /><circle cx="50" cy="50" r="44" className={"fg " + tone} strokeDasharray={C} strokeDashoffset={C * (1 - tScore / 100)} /></svg>
                  <div><b>{Math.round(tScore)}</b><small>/ 100</small></div>
                </div>
                <p className={"kxp-tag " + tone}>{label}</p>
              </section>

              <section className="kxp-card">
                <h4>Performance <span className="kxp-sub">Core Web Vitals</span></h4>
                {metric("LCP", tl.toFixed(1) + " s", ((3.8 - tl) / 2.6) * 100, lcp <= 2.5)}
                {metric("CLS", tc.toFixed(2), ((0.19 - tc) / 0.16) * 100, cls <= 0.1)}
                {metric("INP", Math.round(ti) + " ms", ((360 - ti) / 230) * 100, inp <= 200)}
              </section>

              <section className="kxp-card">
                <h4>At a Glance</h4>
                <ul className="kxp-glance"><li><b>24</b> Pages</li><li><b>58</b> Posts</li><li><b>1,284</b> Media</li></ul>
                <p className="kxp-small">WordPress 6.8 · Theme: <b>Kodex Custom</b> · Plugins: <b>{Object.values(on).filter(Boolean).length}/4</b> active</p>
              </section>

              <section className="kxp-card">
                <h4>Quick Draft</h4>
                <input placeholder="Title" value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} />
                <textarea placeholder="What's on your mind?" rows={2} value={draftBody} onChange={(e) => setDraftBody(e.target.value)} />
                <button className="kxp-btn" onClick={() => {
                  if (!draftTitle.trim()) return say("Add a title first");
                  setActs((a) => [{ t: draftTitle.trim(), s: "Draft · just now", k: "draft" as const }, ...a]);
                  setDraftTitle(""); setDraftBody(""); say("Draft saved ✓");
                }}>Save Draft</button>
              </section>

              <section className="kxp-card wide">
                <h4>Activity</h4>
                <ul className="kxp-act">
                  {acts.slice(0, 5).map((a, i) => (<li key={a.t + i}><i className={a.k} /><b>{a.t}</b><span>{a.s}</span></li>))}
                </ul>
              </section>
            </div>
          )}

          {view === "pages" && (
            <div className="kxp-pages">
              <div className="kxp-title"><h3>Pages</h3><button className="kxp-btn sm">Add New</button></div>
              <table>
                <thead><tr><th>Title</th><th>Author</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {[["Home", status], ["About us", "Published"], ["Services", "Published"], ["Contact", "Published"], ["Pricing", "Draft"]].map(([t, s]) => (
                    <tr key={t}>
                      <td><b>{t}</b>{t === "Home" ? (
                        <div className="rowact"><button data-kx="edit-home" onClick={() => setView("editor")}>Edit</button> | <span>Quick Edit</span> | <span>View</span></div>
                      ) : <div className="rowact"><span>Edit</span> | <span>Quick Edit</span> | <span>View</span></div>}</td>
                      <td>Client</td><td><span className={"kxp-st " + (s === "Published" ? "pub" : "dr")}>{s}</span></td><td>Dec 2026</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {view === "editor" && (
            <div className="kxp-editor">
              <div className="kxp-etool">
                <button className="blue" aria-label="Add block"><Ic n="plus" size={16} /></button>
                <button aria-label="Undo"><Ic n="undo" size={15} /></button><button aria-label="Redo"><Ic n="redo" size={15} /></button>
                <span className="sp" />
                <span className="kxp-saved">{saving ? "Saving…" : status === "Published" ? "Published ✓" : "Draft"}</span>
                <button className="kxp-btn sm" data-kx="publish" onClick={publish}>{status === "Published" ? "Update" : "Publish"}</button>
                <button className="kxp-link" onClick={() => setView("pages")}>← Pages</button>
              </div>
              <div className="kxp-ebody">
                <div className="kxp-canvas">
                  <div className="kxp-page" style={{ textAlign: align }}>
                    <span className="kxp-pill">Web Design · Development · SEO</span>
                    <div ref={headRef} data-kx="heading" className="kxp-h1" contentEditable suppressContentEditableWarning spellCheck={false}
                      style={{ color: SWATCH[color] }} onInput={(e) => setHeadline(e.currentTarget.innerText)} />
                    <div ref={paraRef} className="kxp-p" contentEditable suppressContentEditableWarning spellCheck={false}
                      onInput={(e) => setPara(e.currentTarget.innerText)} />
                    <span className="kxp-cta" style={{ background: SWATCH[color === 0 ? 1 : color] }}>Discuss Your Project</span>
                    <div className="kxp-img" />
                  </div>
                </div>
                <aside className="kxp-inspector">
                  <h5>Heading</h5>
                  <small>Color</small>
                  <div className="kxp-swatches">{SWATCH.map((c, i) => (<button key={c} data-kx={"swatch:" + i} className={i === color ? "on" : ""} style={{ background: c }} onClick={() => setColor(i)} aria-label={"Color " + (i + 1)} />))}</div>
                  <small>Alignment</small>
                  <div className="kxp-al"><button className={align === "left" ? "on" : ""} onClick={() => setAlign("left")}>Left</button><button className={align === "center" ? "on" : ""} onClick={() => setAlign("center")}>Center</button></div>
                  <small>Visibility</small>
                  <p className="kxp-small">{status === "Published" ? "Live on your website" : "Only you can see this draft"}</p>
                </aside>
              </div>
            </div>
          )}

          {view === "plugins" && (
            <div className="kxp-plugs">
              <div className="kxp-title"><h3>Plugins</h3><span className="kxp-small">Turn features on — watch your Site Health improve</span></div>
              <div className="kxp-pgrid">
                {PLUGINS.map((p) => (
                  <div key={p.id} className={"kxp-plug" + (on[p.id] ? " on" : "")}>
                    <div><h5>{p.name}</h5><p>{p.desc}</p><em>+{p.gain} health</em></div>
                    <button role="switch" aria-checked={on[p.id]} data-kx={"plug:" + p.id} className="kxp-sw" onClick={() => toggle(p.id)}><i /></button>
                  </div>
                ))}
              </div>
              <div className="kxp-mini">Site Health <b className={tone}>{Math.round(tScore)}</b> · LCP <b>{tl.toFixed(1)}s</b></div>
            </div>
          )}
        </main>
      </div>
      <div className={"kxw-toast" + (toast ? " on" : "")}>{toast}</div>
    </div>
  );
}

/* ───────────────────────── মূল শেল ───────────────────────── */
type Props = {
  accent?: string;          // ব্র্যান্ড রং, যেমন "#6d5efc"
  defaultTab?: "code" | "wp";
  autoplay?: boolean;
  siteName?: string;        // WP অ্যাডমিন বারে দেখানো নাম
  defaultTheme?: "dark" | "light";
  height?: number;          // ডেস্কটপ উচ্চতা (px)
  labels?: { code?: string; wp?: string };
  className?: string;
};

export default function KodexWorkbench({
  accent, defaultTab = "code", autoplay = true, siteName = "Client Business", defaultTheme = "dark",
  height = 580, labels, className = "",
}: Props) {
  const [tab, setTab] = useState<"code" | "wp">(defaultTab);
  const [theme, setTheme] = useState<"dark" | "light">(defaultTheme);
  const [interrupt, setInterrupt] = useState(0);
  const [seen, setSeen] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [cur, setCur] = useState({ x: 0, y: 0, show: false });
  const [ripple, setRipple] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cursor: CursorApi = useMemo(() => ({
    pointTo: (sel) => {
      const body = bodyRef.current;
      const el = body?.querySelector(sel) as HTMLElement | null;
      if (!body || !el || el.offsetParent === null) return false;
      const b = body.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      setCur({ x: r.left - b.left + Math.min(r.width * 0.45, 70), y: r.top - b.top + r.height * 0.55, show: true });
      return true;
    },
    click: () => setRipple((n) => n + 1),
    hide: () => setCur((c) => ({ ...c, show: false })),
  }), []);

  const mode: Mode = !autoplay || reduce ? "static" : seen ? "play" : "idle";
  const style = { ["--kx-h" as string]: height + "px", ...(accent ? { ["--kx-accent" as string]: accent } : {}) } as React.CSSProperties;

  return (
    <div ref={rootRef} className={"kxw " + className} data-theme={theme} style={style}>
      <div className="kxw-shell">
        <header className="kxw-head">
          <div className="kxw-dots"><i /><i /><i /></div>
          <div className="kxw-title">{tab === "code" ? "~/client-site — Next.js" : "wp-admin — Dashboard"}</div>
          <div className="kxw-seg" role="tablist" data-tab={tab}>
            <span className="ind" />
            <button role="tab" aria-selected={tab === "code"} className={tab === "code" ? "on" : ""} onClick={() => setTab("code")}>{labels?.code ?? "Custom Code"}</button>
            <button role="tab" aria-selected={tab === "wp"} className={tab === "wp" ? "on" : ""} onClick={() => setTab("wp")}>{labels?.wp ?? "WordPress"}</button>
          </div>
          <button className="kxw-theme" aria-label="Toggle theme" onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}><Ic n={theme === "dark" ? "sun" : "moon"} /></button>
        </header>
        <div className="kxw-body" ref={bodyRef} onPointerDownCapture={() => setInterrupt((n) => n + 1)}>
          <div className={"kxw-pane" + (tab === "code" ? " on" : "")}>
            <IdePane active={tab === "code"} mode={mode} interrupt={interrupt} cursor={cursor} siteName={siteName} />
          </div>
          <div className={"kxw-pane" + (tab === "wp" ? " on" : "")}>
            <WpPane active={tab === "wp"} mode={mode} interrupt={interrupt} cursor={cursor} siteName={siteName} />
          </div>
          <div className={"kxw-cursor" + (cur.show ? " on" : "")} style={{ transform: `translate(${cur.x}px, ${cur.y}px)` }} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 3l16 8-7 2-3 7z" fill="#fff" stroke="#0b1020" strokeWidth="1.6" strokeLinejoin="round" /></svg>
            {ripple > 0 && <span key={ripple} className="kxw-ripple" />}
          </div>
        </div>
      </div>
    </div>
  );
}
