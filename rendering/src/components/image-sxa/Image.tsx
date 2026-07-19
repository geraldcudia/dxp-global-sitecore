'use client';

import {
  Field,
  ImageField,
  Image as ContentSdkHtmlImage,
  Link as ContentSdkLink,
  LinkField,
  NextImage as ContentSdkNextImage,
  Text,
} from "@sitecore-content-sdk/nextjs";
import React from "react";
import { ComponentProps } from "lib/component-props";

interface ImageFields {
  Image: ImageField;
  ImageCaption: Field<string>;
  TargetUrl: LinkField;
}

interface ImageProps extends ComponentProps {
  fields: ImageFields;
}

const ImageWrapper: React.FC<{
  className: string;
  id?: string;
  children: React.ReactNode;
}> = ({ className, id, children }) => (
  <div className={className.trim()} id={id}>
    <div className="component-content">{children}</div>
  </div>
);

const ImageDefault: React.FC<ImageProps> = ({ params }) => (
  <ImageWrapper className={`component image ${params.styles}`}>
    <span className="is-empty-hint">Image</span>
  </ImageWrapper>
);

function hasPositiveDimension(value: unknown): boolean {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0;
  }

  if (typeof value === "string") {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) && parsed > 0;
  }

  return false;
}

type SitecoreImageRendererProps = React.ComponentProps<
  typeof ContentSdkNextImage
>;

const SitecoreImageRenderer: React.FC<SitecoreImageRendererProps> = ({
  field,
  fill,
  ...props
}) => {
  const imageValue = field?.value as
    | { width?: unknown; height?: unknown }
    | undefined;
  const hasRequiredDimensions =
    hasPositiveDimension(imageValue?.width) && hasPositiveDimension(imageValue?.height);

  if (!fill && !hasRequiredDimensions) {
    return <ContentSdkHtmlImage field={field} {...props} />;
  }

  return <ContentSdkNextImage field={field} fill={fill} {...props} />;
};

export const Banner: React.FC<ImageProps> = ({ params, fields }) => {
  const { styles, RenderingIdentifier: id } = params;
  const imageField = fields.Image && {
    ...fields.Image,
    value: {
      ...fields.Image.value,
      style: { objectFit: "cover", width: "100%", height: "100%" },
    },
  };

  return (
    <div className={`component hero-banner ${styles}`.trim()} id={id}>
      <div className="component-content sc-sxa-image-hero-banner">
        <SitecoreImageRenderer
          field={imageField}
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
};

export const Default: React.FC<ImageProps> = (props) => {
  const { fields, params, page } = props;
  const { styles, RenderingIdentifier: id } = params;

  if (!fields) {
    return <ImageDefault {...props} />;
  }

  const Image = () => <SitecoreImageRenderer field={fields.Image} />;
  const shouldWrapWithLink =
    !page.mode.isEditing && fields.TargetUrl?.value?.href;

  return (
    <ImageWrapper className={`component image ${styles}`} id={id}>
      {shouldWrapWithLink ? (
        <ContentSdkLink field={fields.TargetUrl}>
          <Image />
        </ContentSdkLink>
      ) : (
        <Image />
      )}
      <Text
        tag="span"
        className="image-caption field-imagecaption"
        field={fields.ImageCaption}
      />
    </ImageWrapper>
  );
};
