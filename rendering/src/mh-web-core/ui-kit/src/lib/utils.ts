import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "typography-hero",
        "typography-h1",
        "typography-h2",
        "typography-h3",
        "typography-h4",
        "typography-h5",
        "typography-subheading-sm",
        "typography-subheading-md",
        "typography-subheading-lg",
        "typography-subheading-xl",
        "typography-subheading-2xl",
        "typography-body-xs",
        "typography-body-sm",
        "typography-body-md",
        "typography-body-lg",
        "typography-body-xl",
        "typography-body-2xl",
        "typography-caption",
        "typography-button-sm",
        "typography-button-md",
        "typography-button-lg",
        "typography-button-wide-sm",
        "typography-button-wide-md",
        "typography-button-wide-lg",
        "text-xs",
        "text-sm",
        "text-base",
        "text-lg",
        "text-xl",
        "text-2xl",
        "text-3xl",
        "text-4xl",
        "text-5xl",
        "text-6xl",
        "text-7xl",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
