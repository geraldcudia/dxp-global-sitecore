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
  Variant?: "autoplay-overlay" | "variable-width" | "badge-price-overlay" | "things-to-do";
  AutoplayInterval?: string; // String parameter that we parse as integer
  CSSStyles?: string;
  Background?: string;
  TitleColor?: string;
  ComponentID?: string; // Will be use to fetch information from an external API.
  PropertyID?: string; // Will be use to fetch information from an external API.
  ExperienceID?: string; // Will be use to fetch information from an external API.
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
