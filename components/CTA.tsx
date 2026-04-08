import { MessageCircleMore, PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function CTA() {
  return (
    <section className="bg-surface px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-accent/20 bg-[linear-gradient(135deg,rgba(255,247,240,1),rgba(255,255,255,1))] p-8 text-ink shadow-glow sm:p-10 lg:p-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              Ready To Enquire
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Shortlist your next plot with confidence and quicker support
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-ink/75">
              Reach out for current availability, pricing details, site-visit scheduling,
              and guided support on legal and loan questions.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold text-white transition hover:bg-accentDark"
            >
              <MessageCircleMore className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a
              href={siteConfig.callHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-4 text-sm font-semibold text-ink transition hover:bg-surface"
            >
              <PhoneCall className="h-5 w-5" />
              Call Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
