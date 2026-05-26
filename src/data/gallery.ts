export type GalleryCategory = "trophies" | "plaques" | "awards" | "figurines";

export const galleryCategories: {
  id: GalleryCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "trophies", label: "Trophies" },
  { id: "plaques", label: "Plaques" },
  { id: "awards", label: "Awards" },
  { id: "figurines", label: "Figurines & Gifts" },
];

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category: GalleryCategory;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "g6",
    src: "/images/gallery_6.jpg",
    alt: "Wall display of trophy cups in gold and silver",
    caption: "A full selection of cup trophies in every size",
    category: "trophies",
  },
  {
    id: "g13",
    src: "/images/gallery_13.jpg",
    alt: "Classic tall column trophies on display",
    caption: "Classic column trophies — gold, silver, and custom heights",
    category: "trophies",
  },
  {
    id: "g12",
    src: "/images/gallery_12.jpg",
    alt: "Football and sport figurine trophies",
    caption: "Sport figurine trophies — football, bodybuilding, and more",
    category: "trophies",
  },
  {
    id: "g11",
    src: "/images/gallery_11.jpg",
    alt: "Sport medals, shield trophies, and golf trophies",
    caption: "Sport medals and themed trophies for leagues and tournaments",
    category: "trophies",
  },
  {
    id: "g7",
    src: "/images/gallery_7.jpg",
    alt: "Large wall of custom plaques in various finishes",
    caption: "Our in-store plaque display — dozens of styles and finishes",
    category: "plaques",
  },
  {
    id: "g5",
    src: "/images/gallery_5.jpg",
    alt: "Car show trophies including a spark plug trophy",
    caption: "Custom car show trophies — Friday Fest Cruise-in and more",
    category: "awards",
  },
  {
    id: "g10",
    src: "/images/gallery_10.jpg",
    alt: "Engraved clock awards on display",
    caption: "Personalized clock awards — elegant gifts for any occasion",
    category: "awards",
  },
  {
    id: "g3",
    src: "/images/gallery_3.jpg",
    alt: "Flame cauldron award",
    caption: "Unique custom awards — one-of-a-kind recognition pieces",
    category: "awards",
  },
  {
    id: "g4",
    src: "/images/gallery_4.jpg",
    alt: "Cornhole board and novelty trophies",
    caption: "Fun novelty trophies for any event or league",
    category: "awards",
  },
  {
    id: "g8",
    src: "/images/gallery_8.jpg",
    alt: "Mixed display of name plates, figurines, and awards",
    caption: "Name tags, desk nameplates, and custom recognition awards",
    category: "awards",
  },
  {
    id: "g1",
    src: "/images/gallery_1.jpg",
    alt: "Bald eagle figurines with American flags",
    caption:
      "Patriotic eagle figurines — perfect for military or civic recognition",
    category: "figurines",
  },
  {
    id: "g2",
    src: "/images/gallery_2.jpg",
    alt: "Military soldier figurine trophies",
    caption: "Custom military figurine trophies honoring service members",
    category: "figurines",
  },
  {
    id: "g9",
    src: "/images/gallery_9.jpg",
    alt: "Eagle awards, military figurines, and patriotic trophies on display",
    caption: "Patriotic and military awards — a specialty of ours",
    category: "figurines",
  },
];

// Team member photos — used on the About page
export interface TeamMember {
  id: string;
  src: string;
  alt: string;
  name?: string;
  caption?: string;
}

export const teamMembers: TeamMember[] = [
  // {
  //   id: "tm1",
  //   src: "/images/lori_with_trophies.jpg",
  //   alt: "Staff member with trophy display case",
  //   caption: "Our team knows awards inside and out",
  // },
  {
    id: "tm2",
    src: "/images/lori_with_superman.jpg",
    alt: "Lori at our previous location",
    name: "Lori",
  },
  {
    id: "tm3",
    src: "/images/sean_with_superman.jpg",
    alt: "Sean at our previous location",
    name: "Sean",
  },
  {
    id: "tm4",
    src: "/images/kristen_with_superman.jpg",
    alt: "Team member at our previous location",
    name: "Kristen",
  },
];
