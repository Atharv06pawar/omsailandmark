"use client";

import { fetchPlots, type Plot } from "@/lib/api";
import { Filter, RefreshCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import PlotCard from "./PlotCard";

type ViewState = "loading" | "success" | "error";

function PlotCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-[0_18px_50px_rgba(34,34,34,0.08)]">
      <div className="aspect-[4/3] animate-pulse bg-surface" />
      <div className="space-y-4 p-6">
        <div className="h-6 w-3/4 animate-pulse rounded-full bg-surface" />
        <div className="h-4 w-1/2 animate-pulse rounded-full bg-surface" />
        <div className="h-8 w-1/3 animate-pulse rounded-full bg-surface" />
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded-full bg-surface" />
          <div className="h-4 w-11/12 animate-pulse rounded-full bg-surface" />
          <div className="h-4 w-4/5 animate-pulse rounded-full bg-surface" />
        </div>
        <div className="h-12 w-full animate-pulse rounded-full bg-surface" />
      </div>
    </div>
  );
}

export default function FeaturedPlots() {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [status, setStatus] = useState<ViewState>("loading");
  const [error, setError] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All locations");

  useEffect(() => {
    let isMounted = true;

    const loadPlots = async () => {
      setStatus("loading");
      setError("");

      try {
        const data = await fetchPlots();

        if (!isMounted) {
          return;
        }

        setPlots(data);
        setStatus("success");
      } catch (loadError) {
        if (!isMounted) {
          return;
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load featured plots right now."
        );
        setStatus("error");
      }
    };

    void loadPlots();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRetry = async () => {
    setStatus("loading");
    setError("");

    try {
      const data = await fetchPlots();
      setPlots(data);
      setStatus("success");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load featured plots right now."
      );
      setStatus("error");
    }
  };

  const locations = useMemo(() => {
    const uniqueLocations = Array.from(
      new Set(plots.map((plot) => plot.location.trim()).filter(Boolean))
    );

    return ["All locations", ...uniqueLocations];
  }, [plots]);

  useEffect(() => {
    if (!locations.includes(selectedLocation)) {
      setSelectedLocation("All locations");
    }
  }, [locations, selectedLocation]);

  const filteredPlots = useMemo(() => {
    if (selectedLocation === "All locations") {
      return plots;
    }

    return plots.filter((plot) => plot.location === selectedLocation);
  }, [plots, selectedLocation]);

  return (
    <section id="featured" className="bg-surface px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Featured Plots
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Live inventory from our featured plot collection
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-ink/65">
              Fresh inventory is loaded dynamically so visitors can browse current
              opportunities with location details, pricing, and a direct enquiry path.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-[1.5rem] border border-black/5 bg-white p-4 shadow-sm">
            <label
              htmlFor="location-filter"
              className="flex items-center gap-2 text-sm font-medium text-ink/70"
            >
              <Filter className="h-4 w-4 text-accent" />
              Filter by location
            </label>
            <select
              id="location-filter"
              value={selectedLocation}
              onChange={(event) => setSelectedLocation(event.target.value)}
              className="mt-3 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-accent/50"
            >
              {locations.map((location) => (
                <option key={location} value={location} className="bg-white">
                  {location}
                </option>
              ))}
            </select>
            <p className="mt-3 text-sm text-ink/45">
              Showing {filteredPlots.length} of {plots.length || 0} plots
            </p>
          </div>
        </div>

        <div className="mt-12">
          {status === "loading" ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <PlotCardSkeleton key={`plot-skeleton-${index}`} />
              ))}
            </div>
          ) : null}

          {status === "error" ? (
            <div className="rounded-[2rem] border border-red-200 bg-red-50 p-8 text-center">
              <p className="text-lg font-semibold text-ink">
                Featured plots could not be loaded.
              </p>
              <p className="mt-2 text-sm leading-7 text-ink/70">{error}</p>
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentDark"
              >
                <RefreshCcw className="h-4 w-4" />
                Try Again
              </button>
            </div>
          ) : null}

          {status === "success" && filteredPlots.length === 0 ? (
            <div className="rounded-[2rem] border border-black/5 bg-white p-8 text-center shadow-sm">
              <p className="text-lg font-semibold text-ink">
                No plots match the selected location.
              </p>
              <p className="mt-2 text-sm leading-7 text-ink/65">
                Switch back to all locations to browse the full featured inventory.
              </p>
            </div>
          ) : null}

          {status === "success" && filteredPlots.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredPlots.map((plot, index) => (
                <PlotCard key={`${plot.id}-${index}`} plot={plot} index={index} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
