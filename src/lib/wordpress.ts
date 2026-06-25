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
  caption: { rendered: string };
  description: { rendered: string };
  media_details: { width: number; height: number };
}

export interface WpTeamMember {
  id: number;
  title: { rendered: string };
  menu_order: number;
  member_role: string;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text: string }>;
  };
}

export interface WpCatalogItem {
  id: number;
  title: { rendered: string };
  menu_order: number;
  iframe_url: string;
}

export interface WpTrustItem {
  id: number;
  title: { rendered: string };
  menu_order: number;
  icon_name: string;
}

export interface WpFeature {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  menu_order: number;
  icon_name: string;
}

export interface WpPage {
  id: number;
  slug: string;
  content: { rendered: string };
}

export function stripHtml(html: string) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&amp;/gi, "&")
    .replace(/&nbsp;/gi, " ")
    .replace(/&[a-z]+;/gi, " ")
    .trim();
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
    const validCategories = ["trophies", "plaques", "awards", "figurines", "kittys_corner"];
    return items.filter((m) =>
      validCategories.includes(stripHtml(m.caption.rendered).toLowerCase())
    );
  } catch {
    return [];
  }
}

export async function fetchTeamMembers(): Promise<WpTeamMember[]> {
  try {
    const res = await fetch(
      `${WP_BASE}/team_members?_embed&status=publish&per_page=20&orderby=menu_order&order=asc`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchCatalogItems(): Promise<WpCatalogItem[]> {
  try {
    const res = await fetch(
      `${WP_BASE}/catalog_items?status=publish&per_page=50&orderby=menu_order&order=asc`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchTrustItems(): Promise<WpTrustItem[]> {
  try {
    const res = await fetch(
      `${WP_BASE}/trust_items?status=publish&per_page=20&orderby=menu_order&order=asc`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchFeatures(): Promise<WpFeature[]> {
  try {
    const res = await fetch(
      `${WP_BASE}/features?status=publish&per_page=20&orderby=menu_order&order=asc`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchPageBySlug(slug: string): Promise<WpPage | null> {
  try {
    const res = await fetch(
      `${WP_BASE}/pages?slug=${encodeURIComponent(slug)}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const pages: WpPage[] = await res.json();
    return pages[0] ?? null;
  } catch {
    return null;
  }
}

export async function fetchTeamPhoto(): Promise<{ src: string; alt: string } | null> {
  try {
    const res = await fetch(
      `${WP_BASE}/media?media_type=image&search=team_photo&per_page=10`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const items: WpMedia[] = await res.json();
    const item = items.find(
      (m) => stripHtml(m.caption.rendered).toLowerCase() === "team_photo"
    );
    if (!item) return null;
    return { src: item.source_url, alt: item.alt_text || "The Bartow Awards & Gifts crew" };
  } catch {
    return null;
  }
}

export async function fetchMediaBySlug(slug: string): Promise<{ src: string; alt: string } | null> {
  try {
    const res = await fetch(
      `${WP_BASE}/media?slug=${encodeURIComponent(slug)}&_fields=source_url,alt_text`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const items = await res.json();
    const item = items[0];
    if (!item) return null;
    return { src: item.source_url, alt: item.alt_text || slug };
  } catch {
    return null;
  }
}
