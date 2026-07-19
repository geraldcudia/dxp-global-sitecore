export type CarouselVariant = "autoplay-overlay" | "variable-width" | "badge-price-overlay" | "things-to-do";

export type CarouselItem = {
  id: string;
  title: string;
  imageUrl: string;
  href?: string;
  description?: string;
  eyebrow?: string;

  badgeLabel?: string;
  price?: number;
  currency?: string;
  priceLabelPrefix?: string;
  priceLabelSuffix?: string;

  tag?: string;
  rating?: string;
};

export type CarouselProps = {
  variant: CarouselVariant;
  title: string;
  /** Optional eyebrow text displayed above the title (e.g. "curated experiences") */
  eyebrow?: string;
  items: CarouselItem[];
  visibleCards?: number;
  className?: string;
  autoplayInterval?: number;
  background?: string;
  /** Title + eyebrow color. Defaults to #13213C (ink). Useful when background is dark. */
  titleColor?: string;
};
