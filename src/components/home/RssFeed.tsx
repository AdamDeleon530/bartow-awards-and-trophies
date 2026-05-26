import PostsCarousel, { type FeedItem } from "./PostsCarousel";
import { fetchWpPosts } from "@/lib/wordpress";

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/gi, " ").trim();
}

export default async function RssFeed() {
  const posts = await fetchWpPosts(10);

  const items: FeedItem[] = posts.map((post) => ({
    id: String(post.id),
    date: post.date,
    body: stripHtml(post.title.rendered),
    imageUrl: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    linkUrl: post.link,
  }));

  return <PostsCarousel items={items} />;
}
