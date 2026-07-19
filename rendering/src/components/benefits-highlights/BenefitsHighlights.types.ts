import { ComponentProps } from "lib/component-props";
import {
  Field,
  LinkField,
  ImageField,
  RichTextField,
} from "@sitecore-content-sdk/nextjs";

/**
 * Represents a single Keypoint item inside the BenefitsHighlights component
 */
export interface KeypointItem {
  id?: string;
  name?: string;
  Number: {
    jsonValue: Field<string>;
  };
  Heading: {
    jsonValue: Field<string>;
  };
  Description: {
    jsonValue: RichTextField;
  };
}

/**
 * Represents the authorable fields of the BenefitsHighlights component
 */
export interface BenefitsHighlightsFields {
  Eyebrow?: {
    jsonValue: Field<string>;
  };
  Title?: {
    jsonValue: Field<string>;
  };
  Description?: {
    jsonValue: RichTextField;
  };
  CTA?: {
    jsonValue: LinkField;
  };
  Image?: {
    jsonValue: ImageField;
  };
  Keypoints?: {
    results: KeypointItem[];
  };
}

/**
 * Represents the rendering parameters of the BenefitsHighlights component
 */
export interface BenefitsHighlightsParams {
  [key: string]: string | undefined;
  Theme?: "light" | "dark";
  CSSStyles?: string;
}

/**
 * Props for the BenefitsHighlights component
 */
export interface BenefitsHighlightsProps extends ComponentProps {
  fields: {
    data: {
      datasource: BenefitsHighlightsFields;
    };
  };
  params: ComponentProps["params"] & BenefitsHighlightsParams;
}
