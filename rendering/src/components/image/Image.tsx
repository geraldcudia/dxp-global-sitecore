'use client';

import React from 'react';
import {
  Image as SitecoreImage,
  useSitecore,
  type ImageField,
  type ImageSizeParameters,
} from '@sitecore-content-sdk/nextjs';
import {
  buildContentHubSrcSet,
  type ContentHubTransformationRatio,
  type ContentHubTransformationWidth,
} from 'lib/content-hub-image';
import { cn } from 'lib/utils';

type NativeImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet'
>;

export type MHImageProps = NativeImageProps & {
  field?: ImageField;
  src?: string;
  alt?: string;
  className?: string;
  imageParams?: { [paramName: string]: string | number };
  srcSet?: string | ImageSizeParameters[];
  mediaUrlPrefix?: RegExp;
  editable?: boolean;
  transformationSrcSet?: string;
  contentHubRatio?: ContentHubTransformationRatio;
  contentHubWidths?: readonly ContentHubTransformationWidth[];
  responsiveSources?: readonly MHImageResponsiveSource[];
};

export type MHImageResponsiveSource = {
  media: string;
  sizes?: string;
  transformationSrcSet?: string;
  contentHubRatio?: ContentHubTransformationRatio;
  contentHubWidths?: readonly ContentHubTransformationWidth[];
};

function getFieldImageValue(
  field?: ImageField
): { src?: string; alt?: string } | undefined {
  return field?.value as { src?: string; alt?: string } | undefined;
}

export const MHImage: React.FC<MHImageProps> = ({
  field,
  src,
  alt,
  className,
  imageParams,
  srcSet,
  mediaUrlPrefix,
  editable = true,
  transformationSrcSet,
  contentHubRatio,
  contentHubWidths,
  responsiveSources,
  sizes,
  suppressHydrationWarning,
  ...restProps
}) => {
  const { page: sitecorePage } = useSitecore();
  const isEditing = sitecorePage?.mode?.isEditing === true;
  const shouldSuppressHydrationWarning =
    suppressHydrationWarning ?? isEditing;
  const stringSrcSet = typeof srcSet === 'string' ? srcSet : undefined;
  const sitecoreSrcSet = Array.isArray(srcSet) ? srcSet : undefined;
  const fieldValue = getFieldImageValue(field);
  const imageSrc = src ?? fieldValue?.src;
  const imageAlt = alt ?? fieldValue?.alt ?? '';
  const hasResponsiveSources = Boolean(responsiveSources?.length);
  const shouldRenderSitecoreImage =
    field &&
    !src &&
    (isEditing ||
      (!transformationSrcSet &&
        !stringSrcSet &&
        !contentHubRatio &&
        !contentHubWidths &&
        !hasResponsiveSources));

  if (!field && !imageSrc) {
    return null;
  }

  if (shouldRenderSitecoreImage) {
    return (
      <SitecoreImage
        field={field}
        className={cn(className)}
        imageParams={imageParams}
        srcSet={sitecoreSrcSet}
        mediaUrlPrefix={mediaUrlPrefix}
        editable={editable}
        {...restProps}
        suppressHydrationWarning={shouldSuppressHydrationWarning}
      />
    );
  }

  const resolvedSrcSet =
    transformationSrcSet ??
    stringSrcSet ??
    buildContentHubSrcSet({
      src: imageSrc,
      ratio: contentHubRatio,
      widths: contentHubWidths,
    });
  const resolvedResponsiveSources = (responsiveSources ?? [])
    .map((source) => ({
      ...source,
      srcSet:
        source.transformationSrcSet ??
        buildContentHubSrcSet({
          src: imageSrc,
          ratio: source.contentHubRatio,
          widths: source.contentHubWidths,
        }),
    }))
    .filter(
      (source): source is MHImageResponsiveSource & { srcSet: string } =>
        Boolean(source.srcSet)
    );

  if (resolvedResponsiveSources.length > 0) {
    return (
      <picture className="contents">
        {resolvedResponsiveSources.map((source) => (
          <source
            key={`${source.media}-${source.srcSet}`}
            media={source.media}
            srcSet={source.srcSet}
            sizes={source.sizes ?? sizes}
          />
        ))}
        <img
          src={imageSrc}
          srcSet={resolvedSrcSet}
          sizes={sizes}
          alt={imageAlt}
          className={cn(className)}
          suppressHydrationWarning={shouldSuppressHydrationWarning}
          {...restProps}
        />
      </picture>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageSrc}
      srcSet={resolvedSrcSet}
      sizes={sizes}
      alt={imageAlt}
      className={cn(className)}
      suppressHydrationWarning={shouldSuppressHydrationWarning}
      {...restProps}
    />
  );
};

export default MHImage;
