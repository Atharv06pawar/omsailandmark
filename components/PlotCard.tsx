"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Plot } from "@/lib/api";
import { buildWhatsAppHref } from "@/lib/site";

function formatPrice(value: string) {
  const rawValue = value.trim();

  if (!rawValue) {
    return "Price on request";
  }

  if (/[a-zA-Z]/.test(rawValue)) {
    return rawValue;
  }

  const numericValue = Number(rawValue.replace(/[^0-9.]/g, ""));

  if (!Number.isFinite(numericValue) || numericValue <= 0) {
    return rawValue;
  }

  return new Intl.NumberFormat("en-IN", {
    currency: "INR",
    maximumFractionDigits: 0,
    style: "currency"
  }).format(numericValue);
}

function truncateDescription(value: string, maxLength: number) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength).trimEnd()}...`;
}

type PlotCardProps = {
  index: number;
  plot: Plot;
};

export default function PlotCard({ plot, index }: PlotCardProps) {
  const imageSrc = plot.image
    ? `/api/image?url=${encodeURIComponent(plot.image)}`
    : null;
  const enquiryHref = buildWhatsAppHref(
    `Hi, I'm interested in ${plot.title} in ${plot.location}. Please share details.`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ amount: 0.2, once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-[0_18px_50px_rgba(34,34,34,0.08)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={plot.title}
            fill
            priority={index < 3}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(255,107,0,0.18),transparent_40%),linear-gradient(180deg,#fff6ef_0%,#f5f5f5_100%)] px-8 text-center font-display text-3xl font-semibold text-ink/85">
            {plot.title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-accent shadow-sm backdrop-blur">
          Featured Plot
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-ink">{plot.title}</h3>
            <div className="mt-3 flex items-center gap-2 text-sm text-ink/65">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{plot.location}</span>
            </div>
          </div>
          <p className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
            {formatPrice(plot.price)}
          </p>
        </div>

        <p className="mt-5 flex-1 text-sm leading-7 text-ink/65">
          {truncateDescription(plot.description, 150)}
        </p>

        <a
          href={enquiryHref}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentDark"
        >
          Enquire Now
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}
