import { Clock3, MapPinned, MessageCircleMore, PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Contact</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Let&apos;s plan your site visit and next steps
          </h2>
          <p className="mt-4 text-base leading-8 text-ink/65">
            Start with a WhatsApp message for inventory details, pricing, or site-visit scheduling.
            If a direct number is configured, visitors can also call straight from the site.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-black/5 bg-surface p-6 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
              <MessageCircleMore className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-ink">WhatsApp Support</h3>
            <p className="mt-3 text-sm leading-7 text-ink/65">
              Share your preferred location, budget, or usage goal and get a faster shortlist response.
            </p>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentDark"
            >
              Message Now
            </a>
          </div>

          <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
              <PhoneCall className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-ink">Call Assistance</h3>
            <p className="mt-3 text-sm leading-7 text-ink/65">
              {siteConfig.hasDirectPhone
                ? "Speak with the team directly for availability, legal guidance, and scheduling."
                : "Use the contact section as your callback request point until a direct number is added."}
            </p>
            <a
              href={siteConfig.callHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/40 hover:bg-surface"
            >
              Call Team
            </a>
          </div>

          <div className="rounded-[1.75rem] border border-black/5 bg-surface p-6 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
              <MapPinned className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-ink">Visit Planning</h3>
            <p className="mt-3 text-sm leading-7 text-ink/65">
              Coordinate site visits, compare shortlisted locations, and get the documentation conversation started.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium text-ink/75">
              <Clock3 className="h-4 w-4 text-accent" />
              Fast WhatsApp-first response flow
            </div>
          </div>
        </div>
      </div>

      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(255,107,0,0.28)] transition hover:bg-accentDark"
      >
        <MessageCircleMore className="h-5 w-5" />
        WhatsApp Us
      </a>
    </section>
  );
}
