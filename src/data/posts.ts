export interface Post {
  id: string;
  date: string;         // ISO date string, e.g. "2026-05-15"
  body: string;         // Post text
  imageUrl?: string;    // Optional — put files in /public/posts/ and reference as "/posts/my-image.jpg"
  linkUrl?: string;     // Optional external link
}

export const posts: Post[] = [
  {
    id: "1",
    date: "2026-05-15",
    body: "We have some great gift ideas for any graduate! Stop by and see what we have.",
    imageUrl: "/posts/post-1.jpg",
  },
  {
    id: "2",
    date: "2026-05-14",
    body: "Blowing off a little steam on a busy day at Bartow Awards & Gift Shop. Now we feel like some chicken wings! 🍗 Yummy",
    imageUrl: "/posts/post-2.jpg",
  },
  {
    id: "3",
    date: "2026-05-14",
    body: "Our shirt collection is getting bigger.... Stand by for a huge announcement concerning our Hawaiian shirt extravaganza! We'll be representing so many high schools and elementary schools around the area. All sizes available. Perfect for a graduation gift — let us know what you think. We need two and a half weeks to get them in your hands.",
    imageUrl: "/posts/post-3.jpg",
  },
  {
    id: "4",
    date: "2026-05-09",
    body: "Looking for a great gift for your mom or just someone special in your life? Stop by and check out our wind chime collection!",
    imageUrl: "/posts/post-4.jpg",
  },
  {
    id: "5",
    date: "2026-05-09",
    body: "Happy Saturday ❤️ Don't forget Mother's Day is this Sunday. We have some great unique gift items for moms. Open today 10 til 2! Stop in and check out Kitty's Corner Gift Shop.",
    imageUrl: "/posts/post-5.jpg",
  },
];
