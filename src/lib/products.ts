import type { UnsplashImage } from "@/lib/placeholder-content";

export interface Product {
  title: string;
  href: string;
  image: UnsplashImage;
}

export const products: Product[] = [
  {
    title: "Merbau",
    href: "/services/decking",
    image: {
      id: "photo-1632359552106-2599db65f51c",
      alt: "Close-up of hardwood deck boards",
    },
  },
  {
    title: "Spotted Gum",
    href: "/services/decking",
    image: {
      id: "photo-1574120583586-de8847ae992c",
      alt: "Warm timber decking on a multi-level outdoor deck",
    },
  },
  {
    title: "Composite Decking",
    href: "/services/decking",
    image: {
      id: "photo-1613544723412-b331bda01e87",
      alt: "Modern composite deck with outdoor dining furniture",
    },
  },
  {
    title: "Hardwood Frame",
    href: "/services/decking",
    image: {
      id: "photo-1773430267658-6d281d8bbc33",
      alt: "Hardwood deck frame and joists during construction",
    },
  },
  {
    title: "Pergolas",
    href: "/services/outdoor-living",
    image: {
      id: "photo-1755816764831-2803235f0099",
      alt: "Wooden pergola over an outdoor living area",
    },
  },
  {
    title: "Outdoor Living",
    href: "/services/outdoor-living",
    image: {
      id: "photo-1716904519810-349244919824",
      alt: "Outdoor living deck with dining table and barbecue",
    },
  },
];
