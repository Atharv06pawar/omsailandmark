import { BadgeCheck, CircleCheckBig } from "lucide-react";

const reasons = [
  "100% Clear Titles",
  "Developed Infrastructure",
  "Transparent Process",
  "Legal & Loan Support",
  "Trusted Since 2018"
];

export default function WhyChooseUs() {
  return (
    <section className="bg-surface px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_18px_50px_rgba(34,34,34,0.07)] sm:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Why Choose Us</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Premium guidance without the confusion
          </h2>
          <p className="mt-5 text-base leading-8 text-ink/65">
            Om Sai Landmark keeps every conversation focused on transparency,
            documentation confidence, and practical on-ground support for serious buyers.
          </p>

          <div className="mt-8 rounded-[1.5rem] border border-accent/20 bg-accent/10 p-5 text-sm leading-7 text-ink/70">
            Buyers get a clearer path from shortlist to site visit, legal review,
            funding support, and final closure.
          </div>
        </div>

        <div className="grid gap-4">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="flex items-center gap-4 rounded-[1.5rem] border border-black/5 bg-white px-5 py-5 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                <CircleCheckBig className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-ink">{reason}</p>
                <p className="mt-1 text-sm text-ink/55">
                  Trusted support built for confident decision-making.
                </p>
              </div>
              <BadgeCheck className="hidden h-5 w-5 text-ink/20 sm:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
