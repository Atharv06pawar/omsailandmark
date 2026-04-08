export type Plot = {
  description: string;
  id: string;
  image: string;
  location: string;
  price: string;
  title: string;
};

function normalizeText(value: unknown, fallback = "") {
  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number") {
    return value.toString();
  }

  return fallback;
}

function normalizePlot(plot: unknown, index: number): Plot {
  const record = typeof plot === "object" && plot !== null ? plot : {};

  return {
    description: normalizeText(
      "description" in record ? record.description : "",
      "Reach out for complete plot details."
    ),
    id: normalizeText("id" in record ? record.id : "", `plot-${index + 1}`),
    image: normalizeText("image" in record ? record.image : ""),
    location: normalizeText(
      "location" in record ? record.location : "",
      "Location available on enquiry"
    ),
    price: normalizeText("price" in record ? record.price : "", "Price on request"),
    title: normalizeText("title" in record ? record.title : "", `Featured Plot ${index + 1}`)
  };
}

export async function fetchPlots() {
  const response = await fetch("/api/plots", {
    cache: "no-store"
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as
      | { message?: string }
      | null;

    throw new Error(payload?.message ?? "Unable to fetch plots.");
  }

  const data = (await response.json()) as unknown;

  if (!Array.isArray(data)) {
    throw new Error("Plot data is unavailable in the expected format.");
  }

  return data.map((plot, index) => normalizePlot(plot, index));
}

