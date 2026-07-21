import { ComponentProps } from "lib/component-props";
import { Field, LinkField, ImageField } from "@sitecore-content-sdk/nextjs";

/**
 * Represents a single Carousel item under the Carousel datasource
 */
export interface CarouselItemField {
  id: string;
  name?: string;
  Title: {
    jsonValue: Field<string>;
  };
  Image: {
    jsonValue: ImageField;
  };
  Link?: {
    jsonValue: LinkField;
  };
  Eyebrow?: {
    jsonValue: Field<string>;
  };
  BadgeLabel?: {
    jsonValue: Field<string>;
  };
  Price?: {
    jsonValue: Field<number | string>;
  };
  Currency?: {
    jsonValue: Field<string>;
  };
  PriceLabelPrefix?: {
    jsonValue: Field<string>;
  };
  PriceLabelSuffix?: {
    jsonValue: Field<string>;
  };
}

/**
 * Represents the authorable fields of the Carousel component
 */
export interface CarouselFields {
  Title?: {
    jsonValue: Field<string>;
  };
  Eyebrow?: {
    jsonValue: Field<string>;
  };
  /** Toggle — placeholder flag for future BFF dynamic data integration */
  IsDynamic?: {
    jsonValue: Field<string>;
  };
  /** Accessible label for the carousel region */
  AriaLabel?: {
    jsonValue: Field<string>;
  };
  /** Empty state message */
  EmptyStateText?: {
    jsonValue: Field<string>;
  };
  /** Previous button label */
  PreviousLabel?: {
    jsonValue: Field<string>;
  };
  /** Next button label */
  NextLabel?: {
    jsonValue: Field<string>;
  };
  Items?: {
    results: CarouselItemField[];
  };
}

/**
 * Represents the rendering parameters of the Carousel component
 */
export interface CarouselParams {
  [key: string]: string | undefined;
  Variant?:
    | "discovery-carousel"
    | "destination-showcase"
    | "offers-showcase"
    | "activity-guide-carousel";
  AutoplayInterval?: string;
  CSSStyles?: string;
  Background?: string;
  TitleColor?: string;
  ShowCounter?: string;
  ComponentID?: string;
  PropertyID?: string;
  ExperienceID?: string;
}

/**
 * Props for the Carousel component
 */
export interface CarouselSitecoreProps extends ComponentProps {
  fields: {
    data: {
      datasource: CarouselFields;
    };
  };
  params: ComponentProps["params"] & CarouselParams;
}
