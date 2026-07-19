import { ComponentProps } from 'lib/component-props';
import { Field, ImageField } from '@sitecore-content-sdk/nextjs';

/**
 * Represents the flat authorable fields of the ConfirmationCard component in Sitecore
 */
export interface ConfirmationCardFields {
  ConfirmationLabel?: Field<string>;
  MainLabelBefore?: Field<string>;
  MainLabelAfter?: Field<string>;
  BookingRefLabel?: Field<string>;
  ConfirmationSentToLabel?: Field<string>;
  BackgroundImage?: ImageField;
}

/**
 * Represents the rendering parameters for the ConfirmationCard component
 */
export interface ConfirmationCardParams {
  [key: string]: string | undefined;
  CSSStyles?: string;
}

/**
 * Props for the ConfirmationCard component with direct fields mapping
 */
export interface ConfirmationCardProps extends ComponentProps {
  fields: ConfirmationCardFields;
  params: ComponentProps['params'] & ConfirmationCardParams;
}
