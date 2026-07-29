import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import { Typography, type TypographyVariant } from "./typography";

const meta: Meta<typeof Typography> = {
  title: "Atoms/Typography",
  component: Typography,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "hero",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "sh1",
        "sh2",
        "sh3",
        "sh4",
        "button-l",
        "button-m",
        "button-s",
        "wide-button-l",
        "wide-button-m",
        "wide-button-s",
        "body-l",
        "body-m",
        "body-s",
        "caption",
      ],
    },
    color: {
      control: "select",
      options: [
        "on-light-strong",
        "on-light-medium",
        "on-light-subtle",
        "on-light-muted",
        "on-dark-strong",
        "on-dark-medium",
        "on-dark-subtle",
        "on-dark-muted",
        "ink",
        "slate",
        "misty",
        "linen",
        "brass",
        "white",
        "primary",
        "secondary",
        "tertiary",
        "muted",
        "inherit",
      ],
    },
    italic: {
      control: "boolean",
    },
    as: {
      control: "text",
    },
  },
  args: {
    variant: "body-m",
    color: "ink",
    italic: false,
    children: "Live unforgettable moments across Asia.",
  },
};

export default meta;
type Story = StoryObj<typeof Typography>;

export const Default: Story = {};

const CodeSnippet = ({ code }: { code: string }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mt-2.5 flex items-center gap-2 max-w-full">
      <code className="text-[11px] font-mono bg-neutral-50 text-neutral-600 px-2.5 py-1 rounded-md border border-neutral-200/60 select-all break-all overflow-x-auto max-w-full">
        {code}
      </code>
      <button
        onClick={handleCopy}
        className="text-[10px] font-sans font-medium bg-neutral-100 hover:bg-neutral-200 text-neutral-600 px-2 py-1 rounded border border-neutral-200 hover:border-neutral-300 transition-all duration-150 cursor-pointer select-none shrink-0 shadow-sm active:scale-95"
        title="Copy to clipboard"
      >
        {copied ? (
          <span className="text-emerald-600 font-semibold">Copied!</span>
        ) : (
          "Copy"
        )}
      </button>
    </div>
  );
};

export const ScaleGallery = () => {
  const displayVariants: {
    label: string;
    variant: TypographyVariant;
    details: string;
  }[] = [
    {
      label: "Hero",
      variant: "hero",
      details:
        "170px (10.625rem) / Line-height: 154px (9.625rem) | Tracking: 0%",
    },
    {
      label: "Heading 1",
      variant: "h1",
      details: "128px (8rem) / Line-height: 116px (7.25rem) | Tracking: 0%",
    },
    {
      label: "Heading 2",
      variant: "h2",
      details: "96px (6rem) / Line-height: 86px (5.375rem) | Tracking: 0%",
    },
    {
      label: "Heading 3",
      variant: "h3",
      details: "72px (4.5rem) / Line-height: 64px (4.0rem) | Tracking: 0%",
    },
    {
      label: "Heading 4",
      variant: "h4",
      details: "54px (3.375rem) / Line-height: 48px (3.0rem) | Tracking: 0%",
    },
    {
      label: "Heading 5",
      variant: "h5",
      details: "40px (2.5rem) / Line-height: 36px (2.25rem) | Tracking: 0%",
    },
  ];

  const subheadingVariants: {
    label: string;
    variant: TypographyVariant;
    details: string;
  }[] = [
    {
      label: "Subheading 1",
      variant: "sh1",
      details: "40px (2.5rem) / Line-height: 56px (3.5rem) | Tracking: 20%",
    },
    {
      label: "Subheading 2",
      variant: "sh2",
      details: "30px (1.875rem) / Line-height: 42px (2.625rem) | Tracking: 20%",
    },
    {
      label: "Subheading 3",
      variant: "sh3",
      details: "22px (1.375rem) / Line-height: 30px (1.875rem) | Tracking: 20%",
    },
    {
      label: "Subheading 4",
      variant: "sh4",
      details: "16px (1.0rem) / Line-height: 24px (1.5rem) | Tracking: 20%",
    },
  ];

  const buttonVariants: {
    label: string;
    variant: TypographyVariant;
    details: string;
    sampleText: string;
  }[] = [
    {
      label: "Button Large",
      variant: "button-l",
      details: "22px (1.375rem) / Line-height: 28px (1.75rem) | Tracking: 0%",
      sampleText: "Large Action Button",
    },
    {
      label: "Button Medium",
      variant: "button-m",
      details: "16px (1.0rem) / Line-height: 24px (1.5rem) | Tracking: 0%",
      sampleText: "Medium Action Button",
    },
    {
      label: "Button Small",
      variant: "button-s",
      details: "14px (0.875rem) / Line-height: 20px (1.25rem) | Tracking: 0%",
      sampleText: "Small Action Button",
    },
    {
      label: "Wide Button Large",
      variant: "wide-button-l",
      details:
        "22px (1.375rem) / Line-height: 28px (1.75rem) | Tracking: 2.2px (Uppercase)",
      sampleText: "Wide Large Action Button",
    },
    {
      label: "Wide Button Medium",
      variant: "wide-button-m",
      details:
        "16px (1.0rem) / Line-height: 24px (1.5rem) | Tracking: 1.6px (Uppercase)",
      sampleText: "Wide Medium Action Button",
    },
    {
      label: "Wide Button Small",
      variant: "wide-button-s",
      details:
        "14px (0.875rem) / Line-height: 20px (1.25rem) | Tracking: 1.4px (Uppercase)",
      sampleText: "Wide Small Action Button",
    },
  ];

  const bodyVariants: {
    label: string;
    variant: TypographyVariant;
    details: string;
  }[] = [
    {
      label: "Body L",
      variant: "body-l",
      details: "22px (1.375rem) / Line-height: 30px (1.875rem) | Tracking: 0%",
    },
    {
      label: "Body M",
      variant: "body-m",
      details: "16px (1.0rem) / Line-height: 24px (1.5rem) | Tracking: 0%",
    },
    {
      label: "Body S",
      variant: "body-s",
      details: "14px (0.875rem) / Line-height: 20px (1.25rem) | Tracking: 0%",
    },
    {
      label: "Caption / Body XS",
      variant: "caption",
      details: "12px (0.75rem) / Line-height: 18px (1.125rem) | Tracking: 0%",
    },
  ];

  return (
    <div className="flex flex-col gap-12 bg-neutral-50 p-8 min-h-screen">
      <div>
        <h1 className="typography-h5 font-bold text-text-on-light-strong mb-2">
          Typography Scale
        </h1>
        <p className="typography-body-md text-text-on-light-medium font-sans">
          Visual presentation of all system-designed typography roles and token
          definitions.
        </p>
      </div>

      {/* Display Section */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-8 flex flex-col gap-6">
        <h2 className="text-lg font-sans font-semibold border-b border-neutral-100 pb-3 text-base-brand">
          Hero & Page Headers (Manuka)
        </h2>
        <div className="flex flex-col gap-8">
          {displayVariants.map((item) => (
            <div
              key={item.variant}
              className="flex flex-col md:flex-row md:items-baseline gap-4 justify-between border-b border-neutral-50 pb-6 last:border-0 last:pb-0"
            >
              <div className="flex flex-col gap-1 shrink-0 w-64 font-sans">
                <span className="text-sm font-semibold text-brand-700">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {item.details}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <Typography variant={item.variant} color="ink">
                  {item.label} Text
                </Typography>
                <CodeSnippet
                  code={`<Typography variant="${item.variant}" color="ink">${item.label} Text</Typography>`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subheadings Section */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-8 flex flex-col gap-6">
        <h2 className="text-lg font-sans font-semibold border-b border-neutral-100 pb-3 text-base-brand">
          Subheadings (Plus Jakarta Sans Uppercase)
        </h2>
        <div className="flex flex-col gap-8">
          {subheadingVariants.map((item) => (
            <div
              key={item.variant}
              className="flex flex-col md:flex-row md:items-baseline gap-4 justify-between border-b border-neutral-50 pb-6 last:border-0 last:pb-0"
            >
              <div className="flex flex-col gap-1 shrink-0 w-64 font-sans">
                <span className="text-sm font-semibold text-brand-700">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {item.details}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <Typography variant={item.variant} color="ink">
                  Live unforgettable moments
                </Typography>
                <CodeSnippet
                  code={`<Typography variant="${item.variant}" color="ink">Live unforgettable moments</Typography>`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Button Styles Section */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-8 flex flex-col gap-6">
        <h2 className="text-lg font-sans font-semibold border-b border-neutral-100 pb-3 text-base-brand">
          Buttons & Interactive Typography (Plus Jakarta Sans Medium)
        </h2>
        <div className="flex flex-col gap-8">
          {buttonVariants.map((item) => (
            <div
              key={item.variant}
              className="flex flex-col md:flex-row md:items-baseline gap-4 justify-between border-b border-neutral-50 pb-6 last:border-0 last:pb-0"
            >
              <div className="flex flex-col gap-1 shrink-0 w-64 font-sans">
                <span className="text-sm font-semibold text-brand-700">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {item.details}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <Typography variant={item.variant} color="ink">
                  {item.sampleText}
                </Typography>
                <CodeSnippet
                  code={`<Typography variant="${item.variant}" color="ink">${item.sampleText}</Typography>`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Body & Copy Section */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-8 flex flex-col gap-6">
        <h2 className="text-lg font-sans font-semibold border-b border-neutral-100 pb-3 text-base-brand">
          Body & Copy (Plus Jakarta Sans Regular)
        </h2>
        <div className="flex flex-col gap-8">
          {bodyVariants.map((item) => (
            <div
              key={item.variant}
              className="flex flex-col md:flex-row md:items-baseline gap-4 justify-between border-b border-neutral-50 pb-6 last:border-0 last:pb-0"
            >
              <div className="flex flex-col gap-1 shrink-0 w-64 font-sans">
                <span className="text-sm font-semibold text-brand-700">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {item.details}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <Typography variant={item.variant} color="slate">
                  Every crackle of the fire, every rustle of the leaves, every
                  stretch of open sky is designed to make your heart slow down,
                  your breath deepen, and your soul truly live in the moment.
                </Typography>
                <CodeSnippet
                  code={`<Typography variant="${item.variant}" color="slate">Every crackle of the fire, every rustle of the leaves, every stretch of open sky...</Typography>`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
