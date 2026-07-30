"use client";

import {
  ComponentParams,
  ComponentRendering,
  Field,
  FileField,
  ImageField,
  LinkField,
  RichTextField,
  AppPlaceholder,
  NextjsContentSdkComponent,
} from "@sitecore-content-sdk/nextjs";
import React, { JSX } from "react";
import { Hero, Typography, Button, type HeroItem } from "@mhadm/ui-kit";
import { useSitecore } from "@sitecore-content-sdk/nextjs";

interface HeroBannerFields {
  MediaType: Field<string>;
  HeroImage: ImageField;
  HeroGIF: ImageField;
  HeroVideo: FileField;
  VideoPosterImage: ImageField;
  Title: Field<string>;
  SubTitle: RichTextField;
  PrimaryCTA: LinkField;
  SecondaryCTA: LinkField;
  AutoPlay?: Field<boolean>;
  Mute?: Field<boolean>;
  Loop?: Field<boolean>;
  ShowControls?: Field<boolean>;
}

type HeroBannerProps = {
  rendering: ComponentRendering & {
    params: ComponentParams;
    fields: HeroBannerFields;
  };
  componentMap: Map<string, NextjsContentSdkComponent>;
};

function toPlainText(input: string | undefined): string {
  if (!input) return "";
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function asString(input: unknown): string | undefined {
  if (typeof input === "string") {
    return input;
  }
  return undefined;
}

function asBoolean(input: unknown): boolean | undefined {
  if (typeof input === "boolean") {
    return input;
  }
  return undefined;
}

const FALLBACKS = {
  title: "Where Every Journey Becomes Your Story",
  subtitle: "560+ properties worldwide",
};

export const Default = ({
  rendering,
  componentMap,
}: HeroBannerProps): JSX.Element => {
  const { page } = useSitecore();
  const { fields } = rendering;
  const mediaType = asString(fields.MediaType?.value);
  const subtitleText = toPlainText(asString(fields.SubTitle?.value));

  const titleValue = fields.Title?.value || FALLBACKS.title;
  const titleNode = (
    <Typography variant="h1" color="white">
      {titleValue}
    </Typography>
  );

  const finalSubtitleText = subtitleText || FALLBACKS.subtitle;
  const subtitleNode = (
    <Typography variant="body-l" color="white">
      {finalSubtitleText}
    </Typography>
  );

  const primaryCTAHref =
    asString(fields.PrimaryCTA?.value?.href) ||
    asString(fields.PrimaryCTA?.value?.url);
  const primaryCTAText =
    asString(fields.PrimaryCTA?.value?.text) ||
    asString(fields.PrimaryCTA?.value?.title);
  const primaryCTATarget = asString(fields.PrimaryCTA?.value?.target);

  const primaryCTANode = primaryCTAHref ? (
    <a
      href={primaryCTAHref}
      target={primaryCTATarget}
      rel="noopener noreferrer"
    >
      <Button type="primary" size="large">
        {primaryCTAText || "Learn More"}
      </Button>
    </a>
  ) : undefined;

  const secondaryCTAHref =
    asString(fields.SecondaryCTA?.value?.href) ||
    asString(fields.SecondaryCTA?.value?.url);
  const secondaryCTAText =
    asString(fields.SecondaryCTA?.value?.text) ||
    asString(fields.SecondaryCTA?.value?.title);
  const secondaryCTATarget = asString(fields.SecondaryCTA?.value?.target);

  const secondaryCTANode = secondaryCTAHref ? (
    <a
      href={secondaryCTAHref}
      target={secondaryCTATarget}
      rel="noopener noreferrer"
    >
      <Button
        type="default"
        size="large"
        className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
      >
        {secondaryCTAText || "Learn More"}
      </Button>
    </a>
  ) : undefined;

  const heroItem: HeroItem = {
    mediaType,
    image: fields.HeroImage?.value
      ? {
          src: asString(fields.HeroImage.value.src),
          alt: asString(fields.HeroImage.value.alt),
        }
      : undefined,
    gif: fields.HeroGIF?.value
      ? {
          src: asString(fields.HeroGIF.value.src),
          alt: asString(fields.HeroGIF.value.alt),
        }
      : undefined,
    video: fields.HeroVideo?.value
      ? {
          src: asString(fields.HeroVideo.value.src),
          extension: asString(fields.HeroVideo.value.extension),
          mimeType: asString(fields.HeroVideo.value.mimeType),
        }
      : undefined,
    videoPosterImage: fields.VideoPosterImage?.value
      ? {
          src: asString(fields.VideoPosterImage.value.src),
          alt: asString(fields.VideoPosterImage.value.alt),
        }
      : undefined,
    title: titleNode,
    subtitle: subtitleNode,
    primaryCTA: primaryCTANode,
    secondaryCTA: secondaryCTANode,
    autoPlay: asBoolean(fields.AutoPlay?.value),
    mute: asBoolean(fields.Mute?.value),
    loop: asBoolean(fields.Loop?.value),
    showControls: asBoolean(fields.ShowControls?.value),
  };

  return (
    <Hero items={[heroItem]}>
      <AppPlaceholder
        name="hero-banner-search-{*}"
        rendering={rendering}
        componentMap={componentMap}
        page={page}
      />
    </Hero>
  );
};
