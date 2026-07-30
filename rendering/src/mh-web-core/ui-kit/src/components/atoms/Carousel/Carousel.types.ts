export type CarouselVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "quaternary";

export type CarouselSliderMode = "autoplay" | "dots" | "arrows";

export type CarouselItem = {
  id: string;
  title: string;
  imageUrl: string;
  href?: string;
  description?: string;
  eyebrow?: string;

  imageWidth?: number;
  imageHeight?: number;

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

  /** Navigation mode: "autoplay" (auto-scroll), "dots" (progress bar indicator), "arrows" (left/right buttons). Defaults based on variant. */
  sliderMode?: CarouselSliderMode;

  /** Number of cards visible on mobile viewport. Default 1. */
  mobileItemsPerView?: number;

  /** Accessible label for the carousel region. Falls back to `title` when omitted. */
  ariaLabel?: string;
  /** Text shown when items array is empty. Default "No items to display." */
  emptyStateText?: string;
  /** Accessible label for the previous button. Default "Previous items" */
  previousLabel?: string;
  /** Accessible label for the next button. Default "Next items" */
  nextLabel?: string;

  /** Placeholder flag — ready for future BFF dynamic data integration. */
  isDynamic?: boolean;

  /** Fires when the visible slide index changes. */
  onSlideChange?: (index: number) => void;
  /** Fires when a carousel item is clicked. */
  onItemClick?: (item: CarouselItem, index: number) => void;
  /** Fires when autoplay is paused by user interaction. */
  onAutoplayPause?: () => void;
  /** Fires when autoplay resumes after user interaction. */
  onAutoplayResume?: () => void;

  /** Show slide counter text (e.g. "1 / 4") next to arrow navigation. Default false. */
  showCounter?: boolean;
};
