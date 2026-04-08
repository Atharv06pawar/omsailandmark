import { Building2, Handshake, Scale, WalletCards } from "lucide-react";

const services = [
  {
    title: "Plot Development",
    description:
      "Professionally planned plot layouts with attention to access roads, usability, and long-term value.",
    icon: Building2
  },
  {
    title: "Buy & Sell Assistance",
    description:
      "Support for buyers and sellers to move faster with the right plot matching, visits, and negotiations.",
    icon: Handshake
  },
  {
    title: "Legal Support",
    description:
      "Clear guidance around documentation, title checks, and transaction confidence before you commit.",
    icon: Scale
  },
  {
    title: "Loan Assistance",
    description:
      "Help with financing pathways so serious buyers can move from enquiry to ownership with less friction.",
    icon: WalletCards
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Services</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Built around a smoother plot-buying journey
          </h2>
          <p className="mt-4 text-base leading-8 text-ink/65">
            Every service is designed to remove friction, reduce uncertainty, and
            keep buyers moving confidently from discovery to deal closure.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-[0_16px_40px_rgba(34,34,34,0.06)] transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(255,107,0,0.1)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink/65">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
