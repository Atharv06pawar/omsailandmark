import { NextResponse } from "next/server";

const PLOTS_SOURCE_URL = "https://sheetdb.io/api/v1/3pqs1e11km061";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const response = await fetch(PLOTS_SOURCE_URL, {
      cache: "no-store",
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Unable to load featured plots right now." },
        { status: 502 }
      );
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { message: "Plot data is unavailable in the expected format." },
        { status: 500 }
      );
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong while fetching featured plots." },
      { status: 500 }
    );
  }
}

