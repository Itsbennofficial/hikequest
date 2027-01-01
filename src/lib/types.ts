export type Stat = { value: string; label: string };

export type Site = {
  name: string;
  shortName: string;
  tagline: string;
  phone: string;
  phoneE164: string;
  whatsapp: string;
  email: string;
  location: string;
  hours: string;
  socials: Record<"facebook" | "instagram" | "tiktok", string>;
  stats: Stat[];
  mission: string;
  vision: string;
  values: string[];
  about: string;
};

export type HeroSlide = {
  image: string;
  eyebrow: string;
  title: string;
  highlight: string;
  body: string;
};

export type Highlight = { name: string; detail: string };

export type Adventure = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  priceKsh: number;
  /** Top of a price band. Zero means there is no band, just `priceKsh`. */
  priceToKsh: number;
  /** Qualifier shown beside the price, e.g. why local hikes differ. */
  priceNote: string;
  duration: string;
  difficulty: string;
  groupSize: string;
  location: string;
  image: string;
  featured: boolean;
  sort: number;
  description: string;
  includes: string[];
  highlights: Highlight[];
};

export type EventItem = {
  slug: string;
  title: string;
  subtitle: string;
  startsAt: string;
  locationFrom: string;
  locationTo: string;
  distanceKm: number;
  feeKsh: number;
  feeLabel: string;
  image: string;
  /** Portrait event poster, shown whole. Distinct from the landscape `image`
   *  used behind the hero and on cards. Empty when there is no poster. */
  poster: string;
  includes: string[];
  payNote: string;
  status: "upcoming" | "past" | "cancelled";
  featured: boolean;
  description: string;
};

export type GalleryItem = { slug: string; title: string; category: string };

export type Merch = {
  slug: string;
  name: string;
  priceKsh: number;
  image: string;
  /** Reverse view of the garment. Empty when there is only one photo. */
  imageBack: string;
  sizes: string[];
  inStock: boolean;
  description: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  publishedAt: string;
  category: string;
  body: string;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
  isSample: boolean;
};

export type Faq = { q: string; a: string };

export type SiteContent = {
  site: Site;
  heroSlides: HeroSlide[];
  adventures: Adventure[];
  events: EventItem[];
  gallery: GalleryItem[];
  merchandise: Merch[];
  posts: Post[];
  testimonials: Testimonial[];
  faqs: Faq[];
};
