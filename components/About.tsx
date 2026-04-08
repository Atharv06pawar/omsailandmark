import { Compass, Landmark, ShieldCheck } from "lucide-react";

const pillars = [
  {
    title: "Location-led shortlisting",
    copy: "We focus on practical growth corridors and everyday usability before anything makes the featured list.",
    icon: Compass
  },
  {
    title: "Clear documentation mindset",
    copy: "Transparency stays central so buyers can move ahead with better clarity and fewer surprises.",
    icon: ShieldCheck
  },
  {
    title: "End-to-end transaction support",
    copy: "From the first conversation to legal and loan guidance, the process stays connected and human.",
    icon: Landmark
  }
];

export default function About() {
  return (
    <section id="about" className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">About Om Sai Landmark</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
            A premium real estate experience rooted in trust
          </h2>
          <p className="mt-6 text-base leading-8 text-ink/65">
            Om Sai Landmark is built for buyers who want more than listings. The
            focus is on credible NA plot opportunities, thoughtful handholding,
            and the kind of transparent process that makes site visits and final decisions feel easier.
          </p>
          <p className="mt-4 text-base leading-8 text-ink/65">
            Whether the goal is a future home, a strategic land investment, or a
            better resale opportunity, the journey is designed to feel informed, premium, and clear from the start.
          </p>
        </div>

        <div className="grid gap-5">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="rounded-[1.75rem] border border-black/5 bg-surface p-6 transition hover:border-accent/40 hover:bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-ink/65">{pillar.copy}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
