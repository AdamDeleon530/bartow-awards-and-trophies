import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

function requireAuth() {
  const cookieStore = cookies();
  // @ts-expect-error - cookies() returns a ReadonlyRequestCookies in some Next versions
  const auth = cookieStore.get?.("admin_auth") ?? (cookieStore as unknown as Map<string, { value: string }>).get("admin_auth");
  return auth?.value === "1";
}

// Minimal scrape of sport-catalog.com trophies listing page
async function scrapeSportCatalog(): Promise<{ scraped: number; sample: string[] }> {
  const urls = [
    "https://www.sport-catalog.com/trophies.html",
    "https://www.sport-catalog.com/plaques.html",
    "https://www.sport-catalog.com/medals.html",
    "https://www.sport-catalog.com/medal-cups.html",
    "https://www.sport-catalog.com/ribbons.html",
  ];

  const results: string[] = [];

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; BartowAwards/1.0)" },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) continue;
      const html = await res.text();

      // Extract product names from h3/h4 or .product-title elements
      const matches = html.match(/class="[^"]*product[^"]*"[^>]*>\s*<[^>]+>([^<]{5,80})</gi) ?? [];
      for (const m of matches.slice(0, 5)) {
        const text = m.replace(/<[^>]+>/g, "").trim();
        if (text) results.push(`[sport-catalog] ${text}`);
      }
    } catch {
      // ignore individual page failures
    }
  }

  return { scraped: urls.length, sample: results.slice(0, 20) };
}

// Minimal scrape of premiersportawards.com
async function scrapePremierSport(): Promise<{ scraped: number; sample: string[] }> {
  const urls = [
    "https://www.premiersportawards.com/trophies",
    "https://www.premiersportawards.com/medals",
    "https://www.premiersportawards.com/plaques",
  ];

  const results: string[] = [];

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; BartowAwards/1.0)" },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) continue;
      const html = await res.text();

      const matches = html.match(/<h[234][^>]*>([^<]{5,80})<\/h[234]>/gi) ?? [];
      for (const m of matches.slice(0, 5)) {
        const text = m.replace(/<[^>]+>/g, "").trim();
        if (text) results.push(`[premier] ${text}`);
      }
    } catch {
      // ignore
    }
  }

  return { scraped: urls.length, sample: results.slice(0, 20) };
}

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const supplier: string = body.supplier ?? "all";

  const output: Record<string, unknown> = {};

  if (supplier === "all" || supplier === "sport-catalog") {
    output["sport-catalog"] = await scrapeSportCatalog();
  }
  if (supplier === "all" || supplier === "premier-sport") {
    output["premier-sport"] = await scrapePremierSport();
  }

  return NextResponse.json({
    ok: true,
    message: "Scrape complete. Review samples below and update products.ts as needed.",
    results: output,
    timestamp: new Date().toISOString(),
  });
}
