import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../../../lib/utils";

const typographyVariants = cva(
  "transition-colors duration-200", // Smooth transitions for theme/color changes
  {
    variants: {
      variant: {
        // Display styles (Manuka, display font)
        hero: "typography-hero",
        h1: "typography-h1",
        h2: "typography-h2",
        h3: "typography-h3",
        h4: "typography-h4",
        h5: "typography-h5",

        // Subheading styles (Plus Jakarta Sans, uppercase, tracking 20%, medium weight)
        sh1: "typography-subheading-2xl uppercase tracking-[0.2em] font-medium",
        sh2: "typography-subheading-xl uppercase tracking-[0.2em] font-medium",
        sh3: "typography-subheading-lg uppercase tracking-[0.2em] font-medium",
        sh4: "typography-subheading-md uppercase tracking-[0.2em] font-medium",
        // Button styles (Plus Jakarta Sans, medium)
        "button-l": "typography-button-lg",
        "button-m": "typography-button-md",
        "button-s": "typography-button-sm",

        // Wide Button styles (Plus Jakarta Sans, medium, uppercase, tracking 10%)
        "wide-button-l": "typography-button-wide-lg uppercase",
        "wide-button-m": "typography-button-wide-md uppercase",
        "wide-button-s": "typography-button-wide-sm uppercase",

        // Body styles (Plus Jakarta Sans, regular)
        "body-l": "typography-body-lg",
        "body-m": "typography-body-md",
        "body-s": "typography-body-sm",
        caption: "typography-caption font-normal",
      },
      color: {
        // New Semantic Design System Tokens (Company B / Minor Hotels)
        "on-light-strong": "text-text-on-light-strong",
        "on-light-medium": "text-text-on-light-medium",
        "on-light-subtle": "text-text-on-light-subtle",
        "on-light-muted": "text-text-on-light-muted",

        "on-dark-strong": "text-text-on-dark-strong",
        "on-dark-medium": "text-text-on-dark-medium",
        "on-dark-subtle": "text-text-on-dark-subtle",
        "on-dark-muted": "text-text-on-dark-muted",

        // Legacy mappings mapped to new semantic tokens for backward-compatibility
        ink: "text-text-on-light-strong",
        slate: "text-text-on-light-medium",
        misty: "text-brand-minor-sky-blue-300",
        linen: "text-text-on-dark-medium",
        brass: "text-brand-minor-gold-700",
        white: "text-text-on-dark-strong",
        primary: "text-text-on-light-strong",
        secondary: "text-text-on-light-medium",
        tertiary: "text-text-on-light-subtle",
        muted: "text-text-on-light-muted",
        inherit: "text-inherit",
      },
    },
    defaultVariants: {
      variant: "body-m",
      color: "inherit",
    },
  },
);

export type TypographyVariant = NonNullable<
  VariantProps<typeof typographyVariants>["variant"]
>;
export type TypographyColor = NonNullable<
  VariantProps<typeof typographyVariants>["color"]
>;

export type TypographyProps<T extends React.ElementType = React.ElementType> = {
  as?: T;
  variant?: TypographyVariant;
  color?: TypographyColor;
  className?: string;
  italic?: boolean;
  children?: React.ReactNode;
} & React.ComponentPropsWithoutRef<T>;

export function Typography<T extends React.ElementType = "p">({
  as,
  variant = "body-m",
  color = "inherit",
  className,
  italic = false,
  children,
  ...props
}: TypographyProps<T>) {
  // Determine standard semantic HTML tag based on variant if "as" is not specified
  const Component =
    as ||
    (variant === "hero" || variant === "h1"
      ? "h1"
      : variant === "h2"
        ? "h2"
        : variant === "h3"
          ? "h3"
          : variant === "h4"
            ? "h4"
            : variant === "h5"
              ? "h5"
              : variant.startsWith("sh")
                ? "h6"
                : variant === "caption"
                  ? "span"
                  : "p");

  return (
    <Component
      className={cn(
        typographyVariants({ variant, color }),
        italic && "italic",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

Typography.displayName = "Typography";
