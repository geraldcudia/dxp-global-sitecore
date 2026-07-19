export type CarouselSpotlightLayout = "split" | "spotlight";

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

  /** Background image URL covering the entire split section (split layout only) */
  backgroundImage?: string;
  /** Left (image) section width ratio (1-100), default 50 (50%). Accepts integers up to 100. */
  leftRatio?: number;
};
