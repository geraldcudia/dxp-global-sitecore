export type CarouselSpotlightLayout = "primary" | "secondary";

export type CarouselSpotlightItem = {
  id: string;
  title: string;
  imageUrl: string;
  href?: string;

  imageWidth?: number;
  imageHeight?: number;
  descriptionHeading?: string;
  descriptionSubtext?: string;
  /** CTA label for the link (default "discover more") */
  ctaLabel?: string;

  subtitle?: string;
  description?: string;
};

export type CarouselSpotlightProps = {
  layout: CarouselSpotlightLayout;
  items: CarouselSpotlightItem[];
  eyebrow?: string;
  sectionTitle?: string;
  sectionLink?: { label: string; href: string };
  className?: string;

  /** Background image URL covering the entire primary section (primary layout only) */
  backgroundImage?: string;
  /** Left (image) section width ratio (1-100), default 50 (50%). Accepts integers up to 100. */
  leftRatio?: number;

  /** Accessible label for the primary layout carousel region. Default "Property showcase". */
  primaryAriaLabel?: string;
  /** Accessible label for the secondary layout carousel region. Falls back to `sectionTitle`. */
  secondaryAriaLabel?: string;
  /** Text shown when items array is empty. Default "No items to display." */
  emptyStateText?: string;
  /** Accessible label for the previous button. Default "Previous item" */
  previousLabel?: string;
  /** Accessible label for the next button. Default "Next item" */
  nextLabel?: string;
  /** Default CTA label when item has no ctaLabel. Default "discover more" */
  defaultCtaLabel?: string;
  /** CTA label for secondary active card. Default "Explore more" */
  exploreMoreLabel?: string;

  /** Show/hide the slide counter (e.g. "1 / 5"). Default true. */
  showCounter?: boolean;
  /** Label for the "View All Offers" button below navigation (primary layout only). */
  viewAllOffersLabel?: string;
  /** URL for the "View All Offers" button below navigation (primary layout only). */
  viewAllOffersHref?: string;

  /** Placeholder flag — ready for future BFF dynamic data integration. */
  isDynamic?: boolean;

  /** Fires when the visible slide index changes. */
  onSlideChange?: (index: number) => void;
  /** Fires when a secondary layout item is clicked. */
  onItemClick?: (item: CarouselSpotlightItem, index: number) => void;
};
