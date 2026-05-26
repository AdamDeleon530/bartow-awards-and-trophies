const WP_BASE = "https://bartowawards.com/wp-json/wp/v2";

export interface WpPost {
  id: number;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text: string }>;
  };
}

export interface WpMedia {
  id: number;
  date: string;
  source_url: string;
  alt_text: string;
  // caption.rendered holds the gallery category (e.g. "trophies")
  caption: { rendered: string };
  // description.rendered holds the display caption shown on the card
  description: { rendered: string };
  media_details: { width: number; height: number };
}

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/gi, " ").trim();
}

export async function fetchWpPosts(perPage = 10): Promise<WpPost[]> {
  try {
    const res = await fetch(
      `${WP_BASE}/posts?_embed&per_page=${perPage}&status=publish`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchWpGallery(): Promise<WpMedia[]> {
  try {
    const res = await fetch(
      `${WP_BASE}/media?media_type=image&per_page=100`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const items: WpMedia[] = await res.json();
    // Only return images where caption matches a known gallery category
    const validCategories = ["trophies", "plaques", "awards", "figurines"];
    return items.filter((m) =>
      validCategories.includes(stripHtml(m.caption.rendered).toLowerCase())
    );
  } catch {
    return [];
  }
}
