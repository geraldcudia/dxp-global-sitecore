import { ComponentProps } from "lib/component-props";
import { Field, LinkField, ImageField } from "@sitecore-content-sdk/nextjs";

/**
 * Represents a single Carousel item under the Carousel datasource
 */
export interface CarouselItemField {
  id: string;
  name?: string;
  title: {
    jsonValue: Field<string>;
  };
  image: {
    jsonValue: ImageField;
  };
  link?: {
    jsonValue: LinkField;
  };
  eyebrow?: {
    jsonValue: Field<string>;
  };
  badgeLabel?: {
    jsonValue: Field<string>;
  };
  price?: {
    jsonValue: Field<number | string>;
  };
  currency?: {
    jsonValue: Field<string>;
  };
  priceLabelPrefix?: {
    jsonValue: Field<string>;
  };
  priceLabelSuffix?: {
    jsonValue: Field<string>;
  };
  rating?: {
    jsonValue: Field<string>;
  };
  tag?: {
    jsonValue: Field<string>;
  };
  description?: {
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
  isDynamic?: string; // String parameter that we parse as boolean
  Variant?: "primary" | "secondary" | "tertiary" | "quaternary";
  AutoplayInterval?: string; // String parameter that we parse as integer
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
