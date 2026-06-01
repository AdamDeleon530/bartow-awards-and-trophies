const WP_BASE = "https://bartowawards.com/wp-json/wp/v2";

function strip(html: string) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&amp;/gi, "&")
    .replace(/&nbsp;/gi, " ")
    .replace(/&[a-z]+;/gi, " ")
    .trim();
}

export interface PageSeo {
  title: string;
  description: string;
}

export interface PageContent {
  title: string;
  excerpt: string;
  content: string;
  heroImageUrl: string;
  // Custom fields registered on the page post type
  hero_badge: string;
  heading_highlight: string;
  cta_primary_label: string;
  cta_secondary_label: string;
  sticky_bar_text: string;
  tip_title: string;
  tip_body: string;
  disclaimer: string;
  seo: PageSeo;
}

export async function fetchPageContent(slug: string): Promise<PageContent | null> {
  try {
    const res = await fetch(
      `${WP_BASE}/pages?slug=${encodeURIComponent(slug)}&_fields=title,excerpt,content,hero_badge,heading_highlight,cta_primary_label,cta_secondary_label,sticky_bar_text,tip_title,tip_body,disclaimer,yoast_head_json,_links&_embed=wp:featuredmedia`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const pages = await res.json();
    const page = pages[0];
    if (!page) return null;
    return {
      title:                strip(page.title?.rendered   || ""),
      excerpt:              strip(page.excerpt?.rendered || ""),
      content:              page.content?.rendered       || "",
      heroImageUrl:         page._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? "",
      hero_badge:           page.hero_badge           || "",
      heading_highlight:    page.heading_highlight    || "",
      cta_primary_label:    page.cta_primary_label    || "",
      cta_secondary_label:  page.cta_secondary_label  || "",
      sticky_bar_text:      page.sticky_bar_text      || "",
      tip_title:            page.tip_title            || "",
      tip_body:             page.tip_body             || "",
      disclaimer:           page.disclaimer           || "",
      seo: {
        title:       page.yoast_head_json?.title       || "",
        description: page.yoast_head_json?.description || "",
      },
    };
  } catch {
    return null;
  }
}
