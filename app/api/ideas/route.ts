import { NextRequest, NextResponse } from "next/server";

const API_BASE = "https://suitmedia-backend.suitdev.com/api/ideas";

// Proxy to the Suitmedia API. The browser calls this same-origin route,
// which forwards the request server-side (avoiding CORS and the 405 the
// upstream returns when called without proper headers).
export async function GET(request: NextRequest) {
  const incoming = request.nextUrl.searchParams;

  const target = new URL(API_BASE);
  target.searchParams.set("page[number]", incoming.get("page") ?? "1");
  target.searchParams.set("page[size]", incoming.get("size") ?? "10");
  target.searchParams.append("append[]", "small_image");
  target.searchParams.append("append[]", "medium_image");
  target.searchParams.set("sort", incoming.get("sort") ?? "-published_at");

  try {
    const res = await fetch(target.toString(), {
      headers: {
        Accept: "application/json",
        "User-Agent": "suitmedia-ideas/1.0",
      },
      // Revalidate periodically; list content changes rarely.
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream responded with ${res.status}` },
        { status: res.status }
      );
    }

    const json = await res.json();
    return NextResponse.json(json);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to reach upstream API" },
      { status: 502 }
    );
  }
}
