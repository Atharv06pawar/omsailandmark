import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const imageUrl = request.nextUrl.searchParams.get("url");

  if (!imageUrl) {
    return new Response("Missing image url.", { status: 400 });
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(imageUrl);
  } catch {
    return new Response("Invalid image url.", { status: 400 });
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return new Response("Unsupported image protocol.", { status: 400 });
  }

  try {
    const upstreamResponse = await fetch(parsedUrl.toString(), {
      cache: "force-cache",
      headers: {
        Accept: "image/*"
      }
    });

    if (!upstreamResponse.ok) {
      return new Response("Unable to fetch remote image.", {
        status: upstreamResponse.status
      });
    }

    const arrayBuffer = await upstreamResponse.arrayBuffer();
    const contentType =
      upstreamResponse.headers.get("content-type") ?? "image/jpeg";

    return new Response(arrayBuffer, {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
        "Content-Disposition": "inline",
        "Content-Type": contentType
      }
    });
  } catch {
    return new Response("Remote image proxy failed.", { status: 502 });
  }
}
