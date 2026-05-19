import PostsCarousel, { type FeedItem } from "./PostsCarousel";

const FEED_URL = "https://rss.app/feeds/0OYMHTSIN9n2tneH.xml";

function getText(xml: string, tag: string): string {
  const m =
    xml.match(new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, "i")) ??
    xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return m ? m[1].trim() : "";
}

function getAttr(xml: string, tag: string, attr: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*\\s${attr}="([^"]*)"`, "i"));
  return m ? m[1].replace(/&amp;/g, "&") : "";
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();
}

function parseItems(xml: string): FeedItem[] {
  const items: FeedItem[] = [];
  const re = /<item[^>]*>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = re.exec(xml)) !== null) {
    const block = match[1];
    const title = stripHtml(getText(block, "title"));
    const link = getText(block, "link") || getAttr(block, "link", "href");
    const pubDate = getText(block, "pubDate");
    const imageUrl =
      getAttr(block, "media:content", "url") ||
      getAttr(block, "enclosure", "url") ||
      undefined;

    if (title) {
      items.push({
        id: getText(block, "guid") || link || String(items.length),
        date: pubDate,
        body: title,
        imageUrl: imageUrl || undefined,
        linkUrl: link || undefined,
      });
    }
  }
  return items;
}

async function fetchItems(): Promise<FeedItem[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return parseItems(await res.text());
  } catch {
    return [];
  }
}

export default async function RssFeed() {
  const items = await fetchItems();
  return <PostsCarousel items={items} />;
}
