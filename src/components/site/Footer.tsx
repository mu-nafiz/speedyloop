import Link from "next/link";
import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { AnimatedFooterWordmark } from "./AnimatedFooterWordmark";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();

  const socials = [
    {
      name: "GitHub",
      href: settings.social_links.github || "https://github.com/speedyloop",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: settings.social_links.linkedin || "https://linkedin.com/company/speedyloop",
      icon: Linkedin,
    },
    {
      name: "Instagram",
      href: settings.social_links.instagram || "https://instagram.com/speedyloop",
      icon: Instagram,
    },
    {
      name: "Facebook",
      href: settings.social_links.facebook || "https://facebook.com/speedyloop",
      icon: Facebook,
    },
  ];

  return (
    <footer className="bg-dark-surface text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block" aria-label="SpeedyLoop Home">
              <img
                src="/brand/logo-horizontal-white.svg"
                alt="SpeedyLoop"
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              {settings.description}
            </p>
            <p className="mt-4 text-xs text-white/50">{settings.location}</p>

            {/* Glossy Pill Social Icon Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="btn-glossy btn-glossy-dark !h-10 !w-10 !p-0"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/templates" className="hover:text-white">
                    Templates
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="hover:text-white">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/services#ai-automation" className="hover:text-white">
                    AI Automation
                  </Link>
                </li>
                <li>
                  <Link href="/services#ai-agents" className="hover:text-white">
                    AI Agents
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#business-process-automation"
                    className="hover:text-white"
                  >
                    Process Automation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#website-design-development"
                    className="hover:text-white"
                  >
                    Website Design & Dev
                  </Link>
                </li>
                <li>
                  <Link href="/templates" className="hover:text-white">
                    Templates Store
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                Connect & Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="hover:text-white"
                  >
                    {settings.contact_email}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${(settings.whatsapp_number || "8801540380805").replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp: +{(settings.whatsapp_number || "8801540380805").replace(/[^\d]/g, "")}
                  </a>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {year} {settings.company_name}. All rights reserved.</p>
          <p>Practical intelligence. Faster operations. Better business workflows.</p>
        </div>

        {/* Continuous Animated Oversized Footer Wordmark */}
        <AnimatedFooterWordmark />
      </div>
    </footer>
  );
}
