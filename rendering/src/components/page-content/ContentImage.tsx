"use client";

import React, { JSX } from "react";
import {
  Field,
  Text as ContentSdkText,
  RichText as ContentSdkRichText,
  Link as ContentSdkLink,
  LinkField,
  ImageField,
  Image as ContentSdkImage,
} from "@sitecore-content-sdk/nextjs";
import { ComponentProps } from "lib/component-props";
import { Button } from "@mhadm/core";

interface MHContentImageFields {
  Headline: Field<string>;
  Content: Field<string>;
  CTALink: LinkField;
  Image: ImageField;
}

export type MHContentImageProps = ComponentProps & {
  fields: MHContentImageFields;
};

export const Default = ({
  params,
  fields,
}: MHContentImageProps): JSX.Element => {
  const { RenderingIdentifier, styles } = params;

  if (!fields) {
    return (
      <div className="p-4 text-center text-gray-500">
        Landing Hero Fields are missing
      </div>
    );
  }

  const ctaButton = fields.CTALink ? (
    <ContentSdkLink field={fields.CTALink}>
      <Button type="primary">{fields.CTALink.value?.text}</Button>
    </ContentSdkLink>
  ) : null;

  const image = fields.Image ? (
    <ContentSdkImage
      field={fields.Image}
      className="absolute inset-0 h-full w-full object-cover"
    />
  ) : null;

  return (
    <div id={RenderingIdentifier} className={styles}>
      <section className="grid w-full grid-cols-1 overflow-hidden bg-gold-secondary-300 md:grid-cols-2">
        {/* Left Column: Content */}
        <div className="flex flex-col justify-center items-center p-8 md:p-16 lg:p-24 bg-gold-secondary-300 text-center">
          <div className="flex flex-col items-center gap-6">
            <h2 className="typography-h2 font-bold text-text-on-light-strong">
              <ContentSdkText field={fields.Headline} />
            </h2>
            <div className="font-sans text-md md:text-lg font-normal text-base-brand/80 leading-relaxed">
              <ContentSdkRichText field={fields.Content} />
            </div>
          </div>

          {/* CTA Button */}
          {ctaButton && <div className="mt-10">{ctaButton}</div>}
        </div>

        {/* Right Column: Image */}
        <div className="relative min-h-[300px] w-full md:min-h-full">
          {image && (
            <div className="absolute inset-0 h-full w-full">{image}</div>
          )}
        </div>
      </section>
    </div>
  );
};
