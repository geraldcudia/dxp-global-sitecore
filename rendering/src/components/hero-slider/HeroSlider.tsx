"use client";

import React from "react";
import {
  ComponentParams,
  Text as SitecoreText,
  Field,
  FileField,
  ImageField,
  LinkField,
  RichText as SitecoreRichText,
  Image,
  Link,
} from "@sitecore-content-sdk/nextjs";
import { ComponentProps } from "lib/component-props";
import { Hero, Typography, Button, type HeroItem } from "@mhadm/ui-kit";

interface HeroSliderItem {
  id: string;
  mediaType: { jsonValue: Field<string> };
  heroImage: { jsonValue: ImageField };
  heroGIF: { jsonValue: ImageField };
  heroVideo: { jsonValue: FileField };
  videoPosterImage: { jsonValue: ImageField };
  title: { jsonValue: Field<string> };
  subTitle: { jsonValue: Field<string> };
  primaryCTA: { jsonValue: LinkField };
  secondaryCTA: { jsonValue: LinkField };
  autoPlay: { jsonValue: Field<boolean> };
  mute: { jsonValue: Field<boolean> };
  loop: { jsonValue: Field<boolean> };
  showControls: { jsonValue: Field<boolean> };
}

interface HeroSliderFields {
  id: string;
  headline: { jsonValue: Field<string> };
  subHeadline: { jsonValue: Field<string> };
  children?: { results: HeroSliderItem[] };
}

export interface HeroSliderParams extends ComponentParams {
  CSSStyles: string;
}

export interface HeroSliderProps extends ComponentProps {
  fields: {
    data: {
      datasource: HeroSliderFields;
    };
  };
  params: ComponentProps["params"] & HeroSliderProps;
}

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

function mapHeroSliderItemToHeroItem(item?: HeroSliderItem): HeroItem {
  if (!item) {
    return {
      mediaType: undefined,
      image: undefined,
      gif: undefined,
      video: undefined,
      videoPosterImage: undefined,
      title: undefined,
      subtitle: undefined,
      primaryCTA: undefined,
      secondaryCTA: undefined,
      autoPlay: undefined,
      mute: undefined,
      loop: undefined,
      showControls: undefined,
    };
  }

  const mediaType = asString(item.mediaType?.jsonValue?.value);
  const subtitleText = toPlainText(asString(item.subTitle?.jsonValue?.value));
  const titleValue = asString(item.title?.jsonValue?.value);
  const titleNode = titleValue ? (
    <Typography variant="hero" color="white">
      {titleValue}
    </Typography>
  ) : undefined;

  const subtitleNode = subtitleText ? (
    <Typography variant="body-l" color="white">
      {subtitleText}
    </Typography>
  ) : undefined;

  const primaryCTAValue = item.primaryCTA?.jsonValue?.value;
  const primaryCTAHref =
    asString(primaryCTAValue?.href) || asString(primaryCTAValue?.url);
  const primaryCTAText =
    asString(primaryCTAValue?.text) || asString(primaryCTAValue?.title);
  const primaryCTATarget = asString(primaryCTAValue?.target);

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

  const secondaryCTAValue = item.secondaryCTA?.jsonValue?.value;
  const secondaryCTAHref =
    asString(secondaryCTAValue?.href) || asString(secondaryCTAValue?.url);
  const secondaryCTAText =
    asString(secondaryCTAValue?.text) || asString(secondaryCTAValue?.title);
  const secondaryCTATarget = asString(secondaryCTAValue?.target);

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

  return {
    mediaType,
    image: item.heroImage?.jsonValue?.value
      ? {
          src: asString(item.heroImage?.jsonValue?.value?.src),
          alt: asString(item.heroImage?.jsonValue?.value?.alt),
        }
      : undefined,
    gif: item.heroGIF?.jsonValue?.value
      ? {
          src: asString(item.heroGIF?.jsonValue?.value?.src),
          alt: asString(item.heroGIF?.jsonValue?.value?.alt),
        }
      : undefined,
    video: item.heroVideo?.jsonValue?.value
      ? {
          src: asString(item.heroVideo?.jsonValue?.value?.src),
          extension: asString(item.heroVideo?.jsonValue?.value?.extension),
          mimeType: asString(item.heroVideo?.jsonValue?.value?.mimeType),
        }
      : undefined,
    videoPosterImage: item.videoPosterImage?.jsonValue?.value
      ? {
          src: asString(item.videoPosterImage?.jsonValue?.value?.src),
          alt: asString(item.videoPosterImage?.jsonValue?.value?.alt),
        }
      : undefined,
    title: titleNode,
    subtitle: subtitleNode,
    primaryCTA: primaryCTANode,
    secondaryCTA: secondaryCTANode,
    autoPlay: asBoolean(item.autoPlay?.jsonValue?.value),
    mute: asBoolean(item.mute?.jsonValue?.value),
    loop: asBoolean(item.loop?.jsonValue?.value),
    showControls: asBoolean(item.showControls?.jsonValue?.value),
  };
}

export const Default = (props: HeroSliderProps) => {
  const [isEditorExpanded, setIsEditorExpanded] = React.useState(false);

  if (!props) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-4 text-xs text-red-600">
        HeroSlider structural properties missing.
      </div>
    );
  }

  const { fields, params, page } = props;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  const customStyles = params?.CSSStyles || "";
  const heroSliderItems = datasource?.children?.results ?? [];
  const heroItems = heroSliderItems.map((item) =>
    mapHeroSliderItemToHeroItem(item),
  );
  const headlineField = datasource?.headline?.jsonValue;
  const subHeadlineField = datasource?.subHeadline?.jsonValue;
  const hasHeroSlides = heroSliderItems.length > 0;

  if (!datasource) {
    return (
      <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
        Hero slider datasource is not configured yet. Add the component data in
        Sitecore to populate this section.
      </div>
    );
  }

  // Flawless Sitecore Experience Editor view for Content Authors
  if (isEditing) {
    return (
      <div className="w-full font-sans my-8">
        <div className="max-w-[1344px] mx-auto px-4 mb-6 text-slate-800">
          {/* Accordion Trigger Header */}
          <div
            className="bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-300 rounded-t-xl px-4 py-3 flex items-center justify-between cursor-pointer select-none font-semibold text-slate-800 text-sm"
            onClick={() => setIsEditorExpanded(!isEditorExpanded)}
          >
            <div className="flex items-center gap-2">
              <span>🛠️</span>
              <span className="font-bold">Hero Slider Component Editor</span>
              <span className="text-xs bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Edit Mode Active
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 font-normal">
                {isEditorExpanded
                  ? "Click to collapse editor"
                  : "Click to expand to edit fields"}
              </span>
              <span
                className="text-lg transition-transform duration-200"
                style={{
                  transform: isEditorExpanded
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                }}
              >
                ▶
              </span>
            </div>
          </div>

          {/* Collapsible Edit Panels */}
          <div className={isEditorExpanded ? "block" : "hidden"}>
            <div className="p-5 bg-white border-x border-b border-slate-300 rounded-b-xl flex flex-col gap-6 font-sans text-slate-800">
              {/* Section 1: Parent Global Header Configuration */}
              <div className="border-b border-slate-100 pb-5">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  📝 Section 1: Hero Slider Parent Configurations
                </h3>
                <div className="flex flex-col gap-4 pl-4 border-l-2 border-slate-200">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Global Center Overlay Headline (Editable)
                    </label>
                    <div className="text-xl font-extrabold text-slate-900 border border-slate-200 p-2 rounded bg-slate-50 uppercase">
                      <SitecoreText field={headlineField} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Global Center Overlay Subheadline (Rich Text Editable)
                    </label>
                    <div className="text-sm text-slate-600 border border-slate-200 p-2 rounded bg-slate-50">
                      <SitecoreRichText field={subHeadlineField} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Individual Child Slide Cards Area */}
              <div>
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  🎠 Section 2: Individual Slides ({heroSliderItems.length}{" "}
                  slides configured)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-4 border-l-2 border-slate-200">
                  {heroSliderItems.length === 0 ? (
                    <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-lg bg-slate-50 text-sm text-slate-400">
                      No slide items added yet. Click &quot;Manage Items&quot;
                      to add slide cards to this Hero Slider.
                    </div>
                  ) : (
                    heroSliderItems.map((item, index) => {
                      const slideMediaType = asString(
                        item.mediaType?.jsonValue?.value,
                      );
                      return (
                        <div
                          key={item.id || index}
                          className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-4 relative"
                        >
                          <span className="absolute top-2 right-2 text-[10px] font-bold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded font-sans">
                            Slide #{index + 1}
                          </span>

                          {/* Slide Title */}
                          <div className="flex flex-col gap-1 mt-2">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Slide Headline Title (Editable):
                            </span>
                            <div className="font-semibold text-sm border border-slate-200 p-1.5 rounded bg-white">
                              <SitecoreText field={item.title?.jsonValue} />
                            </div>
                          </div>

                          {/* Slide Subtitle */}
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Slide Description Subtitle (Editable):
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                              <SitecoreText field={item.subTitle?.jsonValue} />
                            </div>
                          </div>

                          {/* Slide Media Configurations */}
                          <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-2">
                            {/* MediaType Diagnostic */}
                            <div className="col-span-2 text-xs">
                              <span className="text-[10px] text-slate-400 uppercase font-semibold block mb-1">
                                Media Type selected on this slide:
                              </span>
                              <span className="p-1 border border-slate-200 rounded bg-white font-mono text-[11px]">
                                {slideMediaType || "None (uses fallback Image)"}
                              </span>
                            </div>

                            {/* Image Crop */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                                Image Crop:
                              </span>
                              <div className="border border-slate-200 p-1.5 rounded bg-white flex items-center justify-center min-h-[80px] overflow-hidden">
                                <Image
                                  field={item.heroImage?.jsonValue}
                                  className="max-h-16 object-contain"
                                />
                              </div>
                            </div>

                            {/* GIF Crop */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                                GIF Crop:
                              </span>
                              <div className="border border-slate-200 p-1.5 rounded bg-white flex items-center justify-center min-h-[80px] overflow-hidden">
                                <Image
                                  field={item.heroGIF?.jsonValue}
                                  className="max-h-16 object-contain"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Links */}
                          <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-2">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                                Primary CTA:
                              </span>
                              <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                                <Link
                                  field={item.primaryCTA?.jsonValue}
                                  className="text-blue-500 underline"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                                Secondary CTA:
                              </span>
                              <div className="border border-slate-200 p-1.5 rounded bg-white text-xs">
                                <Link
                                  field={item.secondaryCTA?.jsonValue}
                                  className="text-blue-500 underline"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Video details diagnostics */}
                          <div className="border-t border-slate-200 pt-2 grid grid-cols-3 gap-1.5 text-[9px] font-mono text-center">
                            <div>
                              <div className="text-[8px] text-slate-400 uppercase font-semibold">
                                AutoPlay:
                              </div>
                              <span>
                                {item.autoPlay?.jsonValue?.value
                                  ? "True"
                                  : "False"}
                              </span>
                            </div>
                            <div>
                              <div className="text-[8px] text-slate-400 uppercase font-semibold">
                                Mute:
                              </div>
                              <span>
                                {item.mute?.jsonValue?.value ? "True" : "False"}
                              </span>
                            </div>
                            <div>
                              <div className="text-[8px] text-slate-400 uppercase font-semibold">
                                Loop:
                              </div>
                              <span>
                                {item.loop?.jsonValue?.value ? "True" : "False"}
                              </span>
                            </div>
                          </div>

                          {/* Video Poster Image crop */}
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">
                              Video Poster (Editable):
                            </span>
                            <div className="border border-slate-200 p-1.5 rounded bg-white flex items-center justify-center min-h-[50px]">
                              <Image
                                field={item.videoPosterImage?.jsonValue}
                                className="max-h-12 object-contain"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Component Preview Section */}
        <section
          className={`relative w-full h-[80vh] min-h-125 overflow-hidden bg-gray-900 text-white ${customStyles}`}
        >
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-20 w-full max-w-3xl text-center px-4 pointer-events-none">
            <h1 className="pointer-events-auto text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-md uppercase">
              {headlineField ? (
                <SitecoreText field={headlineField} />
              ) : (
                "Hero Slider"
              )}
            </h1>

            <div className="pointer-events-auto mt-2 text-sm md:text-base font-medium text-gray-200 drop-shadow-sm tracking-wide">
              {subHeadlineField ? (
                <SitecoreRichText field={subHeadlineField} />
              ) : (
                <span className="text-white/80">
                  Add supporting copy for this hero slider.
                </span>
              )}
            </div>
          </div>
          {!hasHeroSlides ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 px-6">
              <div className="max-w-md rounded-lg border border-dashed border-white/30 bg-black/40 p-6 text-center backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                  Hero slider content not configured
                </p>
                <p className="mt-2 text-sm text-white/70">
                  Add one or more slides to this hero slider component.
                </p>
              </div>
            </div>
          ) : (
            <Hero items={heroItems} className={customStyles} />
          )}
        </section>
      </div>
    );
  }

  return (
    <section
      className={`relative w-full h-[80vh] min-h-125 overflow-hidden bg-gray-900 text-white ${customStyles}`}
    >
      <div className="absolute top-12 left-1/2 -translate-x-1/2 z-20 w-full max-w-3xl text-center px-4 pointer-events-none">
        <h1 className="pointer-events-auto text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-md uppercase">
          {headlineField ? (
            <SitecoreText field={headlineField} />
          ) : (
            "Hero Slider"
          )}
        </h1>

        <div className="pointer-events-auto mt-2 text-sm md:text-base font-medium text-gray-200 drop-shadow-sm tracking-wide">
          {subHeadlineField ? (
            <SitecoreRichText field={subHeadlineField} />
          ) : (
            <span className="text-white/80">
              Add supporting copy for this hero slider.
            </span>
          )}
        </div>
      </div>
      {!hasHeroSlides && isEditing ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 px-6">
          <div className="max-w-md rounded-lg border border-dashed border-white/30 bg-black/40 p-6 text-center backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              Hero slider content not configured
            </p>
            <p className="mt-2 text-sm text-white/70">
              Add one or more slides to this hero slider component.
            </p>
          </div>
        </div>
      ) : (
        <Hero items={heroItems} className={customStyles} />
      )}
    </section>
  );
};
