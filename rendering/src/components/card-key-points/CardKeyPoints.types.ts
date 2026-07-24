import { ComponentProps } from "lib/component-props";
import {
  Field,
  LinkField,
  ImageField,
  RichTextField,
} from "@sitecore-content-sdk/nextjs";

/**
 * Represents a single Keypoint item inside the CardKeyPoints component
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
 * Represents the authorable fields of the CardKeyPoints component
 */
export interface CardKeyPointsFields {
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
 * Represents the rendering parameters of the CardKeyPoints component
 */
export interface CardKeyPointsParams {
  [key: string]: string | undefined;
  Theme?: "light" | "dark";
  CSSStyles?: string;
}

/**
 * Props for the CardKeyPoints component
 */
export interface CardKeyPointsProps extends ComponentProps {
  fields: {
    data: {
      datasource: CardKeyPointsFields;
    };
  };
  params: ComponentProps["params"] & CardKeyPointsParams;
}
