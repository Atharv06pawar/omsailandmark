import { Instagram, Mail, MessageCircleMore, PhoneCall } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  const phoneLines = siteConfig.hasDirectPhone
    ? [siteConfig.contactPhone]
    : ["+91 XXXXX XXXXX", "+91 XXXXX XXXXX"];

  return (
    <footer className="border-t border-black/5 bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex max-w-lg flex-col items-center text-center lg:items-start lg:text-left">
          <BrandLogo className="mx-auto lg:mx-0" />
          <p className="mt-4 font-display text-3xl font-semibold text-ink">
            {siteConfig.name}
          </p>
          <p className="mt-3 text-sm leading-7 text-ink/65">
            Premium NA plots, transparent guidance, and a smoother property-buying experience.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 text-sm text-ink/70">
            {phoneLines.map((phone) => (
              <div
                key={phone}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-black/5 bg-surface px-4 py-3 lg:justify-start"
              >
                <PhoneCall className="h-4 w-4 text-accent" />
                <span>{phone}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accentDark"
            >
              <MessageCircleMore className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com/yourhandle"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-surface text-ink transition hover:border-accent/40 hover:text-accent"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="mailto:yourgmail@gmail.com"
              aria-label="Gmail"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-surface text-ink transition hover:border-accent/40 hover:text-accent"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="grid gap-8 text-center lg:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Quick Links
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-5 text-sm text-ink/60 lg:justify-start">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Connect
            </p>
            <div className="mt-4 grid gap-3 text-sm text-ink/70">
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                WhatsApp enquiries
              </a>
              <a
                href="https://instagram.com/yourhandle"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                Instagram: @yourhandle
              </a>
              <a
                href="mailto:yourgmail@gmail.com"
                className="transition hover:text-accent"
              >
                Gmail: yourgmail@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
