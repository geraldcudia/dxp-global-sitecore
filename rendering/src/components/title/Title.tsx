import {
  Text,
  TextField,
  Field,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import {
  Typography,
  TypographyColor,
  TypographyVariant,
} from '@mhadm/ui-kit/components/atoms/Typography/typography';
import { NoDataFallback } from 'src/utils/NoDataFallback';
import React, { JSX } from 'react';

type MHTitleFields = {
  TitleText: TextField;
  Color: Field<string>;
  isItalic: Field<boolean>;
  As: TextField;
};

type MHTitleProps = ComponentProps & {
fields?: MHTitleFields;
   
};

const MHTitleBase = (props: MHTitleProps, variantStyle: TypographyVariant) => {
  const { fields } = props;

  if (!fields) {
    return <NoDataFallback componentName="MHTitle" />;
  }

  const { TitleText, Color, isItalic, As } = fields;

  const title = (
    <Typography
      as={(As?.value as React.ElementType)}
      variant={variantStyle}
      color={(Color?.value as TypographyColor) || 'primary'}
      italic={isItalic?.value || false}
    >
      <Text field={TitleText} />
    </Typography>
  );

  return title;
};

export const Default = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'body-m');
};

export const Hero = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'hero');
};

export const H1 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'h1');
};

export const H2 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'h2');
};

export const H3 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'h3');
};

export const H4 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'h4');
};

export const H5 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'h5');
};

export const Subheading = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'sh1');
};

export const Subheading2 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'sh2');
};

export const Subheading3 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'sh3');
};

export const Subheading4 = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'sh4');
};

export const BodyL = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'body-l');
};

export const BodyS = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'body-s');
};

export const Caption = (props: MHTitleProps): JSX.Element => {
  return MHTitleBase(props, 'caption');
};

