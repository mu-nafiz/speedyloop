import Link from "next/link";
import { Facebook, Github, Instagram, Linkedin, Youtube } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { AnimatedFooterWordmark } from "./AnimatedFooterWordmark";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  const cleanWa = (settings.whatsapp_number || "8801540380805").replace(
    /[^\d]/g,
    ""
  );

  const socials = [
    {
      name: "GitHub",
      href: settings.social_links.github || "https://github.com/mu-nafiz",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: settings.social_links.linkedin || "https://www.linkedin.com/in/mu-nafiz/",
      icon: Linkedin,
    },
    {
      name: "Instagram",
      href: settings.social_links.instagram || "https://www.instagram.com/mu.nafiz/",
      icon: Instagram,
    },
    {
      name: "Facebook",
      href: settings.social_links.facebook || "https://www.facebook.com/kodexcanvas",
      icon: Facebook,
    },
    {
      name: "YouTube",
      href:
        settings.social_links.youtube ||
        "https://www.youtube.com/channel/UCUNghI5qTP_4i51x8mtlCDQ",
      icon: Youtube,
    },
  ];

  return (
    <footer className="bg-dark-surface text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block" aria-label="KodexCanvas Home">
              <img
                src="/brand/logo-horizontal-white.svg"
                alt="KodexCanvas"
                width={156}
                height={28}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75">
              {settings.description}
            </p>
            <p className="mt-4 text-xs text-white/60">Remote collaboration</p>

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
              <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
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
              <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/services/custom-web-development" className="hover:text-white">
                    Custom Web Dev
                  </Link>
                </li>
                <li>
                  <Link href="/services/wordpress-development" className="hover:text-white">
                    WordPress Dev
                  </Link>
                </li>
                <li>
                  <Link href="/services/website-redesign" className="hover:text-white">
                    Website Redesign
                  </Link>
                </li>
                <li>
                  <Link href="/services/seo" className="hover:text-white">
                    SEO Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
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
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp: +{cleanWa}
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

        <div className="flex flex-col items-start justify-between gap-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {year} {settings.company_name}. All rights reserved.</p>
          <p>Thoughtful design. Reliable development. Better digital experiences.</p>
        </div>

        {/* Full-width Responsive Oversized Footer Wordmark */}
        <AnimatedFooterWordmark />
      </div>
    </footer>
  );
}
