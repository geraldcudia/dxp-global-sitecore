import {
  ComponentParams,
  ComponentRendering,
  Field,
  ImageField,
  LinkField,
} from "@sitecore-content-sdk/nextjs";

export interface CarouselSpotlightSlideField {
  title?: { jsonValue?: Field<string> };
  subTitle?: { jsonValue?: Field<string> };
  description?: { jsonValue?: Field<string> };
  CTALink?: { jsonValue?: LinkField };
  image?: { jsonValue?: ImageField };
}

export interface CarouselSpotlightDatasource {
  title?: { jsonValue?: Field<string> };
  subTitle?: { jsonValue?: Field<string> };
  CTALink?: { jsonValue?: LinkField };
  propertyID?: { jsonValue?: Field<string> };
  /** Toggle — placeholder flag for future BFF dynamic data integration */
  IsDynamic?: { jsonValue?: Field<string> };
  /** Accessible label for the split layout carousel region */
  SplitAriaLabel?: { jsonValue?: Field<string> };
  /** Accessible label for the spotlight layout carousel region */
  SpotlightAriaLabel?: { jsonValue?: Field<string> };
  /** Empty state message */
  EmptyStateText?: { jsonValue?: Field<string> };
  /** Previous button label */
  PreviousLabel?: { jsonValue?: Field<string> };
  /** Next button label */
  NextLabel?: { jsonValue?: Field<string> };
  /** Default CTA label when item has no ctaLabel */
  DefaultCtaLabel?: { jsonValue?: Field<string> };
  /** CTA label for spotlight active card */
  ExploreMoreLabel?: { jsonValue?: Field<string> };
  /** Label for "View All Offers" button below navigation (split layout only) */
  ViewAllOffersLabel?: { jsonValue?: Field<string> };
  /** Link for "View All Offers" button below navigation (split layout only) */
  ViewAllOffersLink?: { jsonValue?: LinkField };
  children?: { results?: CarouselSpotlightSlideField[] };
  backgroundImage?: { jsonValue?: ImageField };
}

export interface CarouselSpotlightParams {
  [key: string]: string | undefined;
  leftRatio?: string;
  /** Show/hide the slide counter (e.g. "1 / 5"). Default "true". */
  showCounter?: string;
  CSSStyles?: string;
}

export type CarouselSpotlightSitecoreProps = {
  rendering?: ComponentRendering;
  params?: ComponentParams & CarouselSpotlightParams;
  fields?: {
    data?: {
      datasource?: CarouselSpotlightDatasource;
    };
  };
};
