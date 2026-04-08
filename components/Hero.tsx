import {
  ArrowRight,
  MapPinned,
  MessageCircleMore,
  PhoneCall,
  ShieldCheck
} from "lucide-react";
import { buildWhatsAppHref, siteConfig } from "@/lib/site";

const highlights = [
  "Clear-title documentation for confident buying",
  "Road-touch layouts and ready infrastructure",
  "Assistance from first visit to final paperwork"
];

const premiumCards = [
  {
    title: "Title-ready inventory",
    copy: "Plots screened for documentation clarity before they reach the shortlist."
  },
  {
    title: "Built for end use and investment",
    copy: "Location-focused options suited for future homes, resale, or portfolio growth."
  },
  {
    title: "Trusted guidance",
    copy: "Support across legal checks, loan coordination, and site visits."
  }
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,107,0,0.12),transparent_30%),linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(255,250,246,1)_100%)]" />
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            <ShieldCheck className="h-4 w-4" />
            Premium plots. Trusted process.
          </div>

          <h1 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl lg:text-7xl">
            Premium NA Plots with Clear Titles &amp; Ready Infrastructure
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-ink/70 sm:text-lg">
            Discover investment-ready and end-use plots backed by transparent guidance,
            legal support, and thoughtfully developed layouts in fast-growing locations.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-white transition hover:bg-accentDark"
            >
              <MessageCircleMore className="h-5 w-5" />
              WhatsApp Us
            </a>
            <a
              href={siteConfig.callHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-7 py-4 text-base font-medium text-ink transition hover:border-accent/40 hover:bg-surface"
            >
              <PhoneCall className="h-5 w-5" />
              Call Team
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-black/5 bg-surface px-4 py-4 text-sm leading-6 text-ink/75"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-10 top-8 -z-10 h-56 rounded-full bg-accent/20 blur-[120px]" />
          <div className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-[0_20px_60px_rgba(34,34,34,0.08)] sm:p-8">
            <div className="rounded-[1.75rem] border border-black/5 bg-surface p-6">
              <div className="flex items-center justify-between border-b border-black/5 pb-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-ink/45">
                    Curated Experience
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
                    The smarter way to shortlist plots
                  </h2>
                </div>
                <div className="hidden h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent sm:flex">
                  <MapPinned className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {premiumCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-3xl border border-black/5 bg-white p-5 transition hover:border-accent/40 hover:shadow-[0_16px_40px_rgba(255,107,0,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                      <ArrowRight className="h-5 w-5 text-accent" />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-ink/65">{card.copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-accent/20 bg-white p-5 text-sm leading-7 text-ink/70">
                Every enquiry is geared toward faster shortlisting, site-visit planning, and
                confident decisions with less back-and-forth.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
