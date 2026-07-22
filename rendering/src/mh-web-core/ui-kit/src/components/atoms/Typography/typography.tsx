import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../../../lib/utils";

const typographyVariants = cva(
  "transition-colors duration-200", // Smooth transitions for theme/color changes
  {
    variants: {
      variant: {
        // Display styles (Manuka, display font)
        hero: "font-display text-display-3xl leading-display-3xl font-bold tracking-normal",
        h1: "font-display text-display-2xl leading-display-2xl font-bold tracking-normal",
        h2: "font-display text-display-xl leading-display-xl font-bold tracking-normal",
        h3: "font-display text-display-lg leading-display-lg font-bold tracking-normal",
        "h3-responsive":
          "font-display text-[clamp(54px,7vw,72px)] leading-[clamp(48px,6vw,64px)] font-bold tracking-normal",
        h4: "font-display text-display-md leading-display-md font-bold tracking-normal",
        h5: "font-display text-display-sm leading-display-sm font-bold tracking-normal",

        // Subheading styles (Plus Jakarta Sans, uppercase, tracking-wider 20%)
        sh1: "font-sans text-2xl font-medium tracking-wider uppercase",
        sh2: "font-sans text-xl font-medium tracking-wider uppercase",
        sh3: "font-sans text-lg font-medium tracking-wider uppercase",
        sh4: "font-sans text-md font-medium tracking-wider uppercase",
        "sh4-responsive":
          "font-sans text-[clamp(10px,3vw,16px)] font-medium tracking-wider uppercase",

        // Body styles (Plus Jakarta Sans, regular)
        "body-l": "font-sans text-lg font-regular tracking-normal",
        "body-m": "font-sans text-md font-regular tracking-normal",
        "body-s": "font-sans text-sm font-regular tracking-normal",
        caption: "font-sans text-xs font-regular tracking-normal",
      },
      color: {
        ink: "text-brand-1000",
        slate: "text-brand-700",
        misty: "text-brand-200",
        linen: "text-gold-secondary-200",
        brass: "text-gold-secondary-600",
        white: "text-white",
        primary: "text-text-primary",
        secondary: "text-text-secondary",
        tertiary: "text-text-tertiary",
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
