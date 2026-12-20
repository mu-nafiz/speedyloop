import { ArrowLeft } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-paper px-4 py-20 text-center">
      <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-semibold text-muted">
        404
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        The page you&apos;re looking for may have moved or isn&apos;t published yet.
      </p>
      <GlowButton href="/" icon={<ArrowLeft className="h-4 w-4" />} className="mt-7">
        Back to Home
      </GlowButton>
    </div>
  );
}
