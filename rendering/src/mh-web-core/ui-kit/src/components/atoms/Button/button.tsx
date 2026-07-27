"use client";

import React from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export type ButtonType =
  | "primary"
  | "secondary"
  | "tertiary"
  | "default"
  | "ghost"
  | "link";
export type ButtonSize = "L" | "M" | "S" | "large" | "medium" | "small";
export type ButtonSurface = "on-light" | "on-dark" | "light" | "dark";

export interface ButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "type" | "prefix"
> {
  /** The style variant of the button: primary, secondary, tertiary, default, ghost, or link */
  type?: ButtonType;
  /** Alias for style variant */
  variant?: ButtonType;
  /** The native HTML button type attribute */
  htmlType?: "button" | "submit" | "reset";
  /** Size of the button: L (Large), M (Medium), S (Small) */
  size?: ButtonSize;
  /** The theme/background surface context: on-light or on-dark */
  surface?: ButtonSurface;
  /** Whether the button is in a loading state */
  loading?: boolean;
  /** Whether the button should render in a high-alert/danger style */
  danger?: boolean;
  /** Leading icon (rendered to the left of label) */
  prefix?: React.ReactNode;
  /** Alias for leading icon */
  iconLeft?: React.ReactNode;
  /** Trailing icon (rendered to the right of label) */
  suffix?: React.ReactNode;
  /** Alias for trailing icon */
  iconRight?: React.ReactNode;
  /** Whether the button should stretch to fill its parent container width */
  fullWidth?: boolean;
  /** Alias for fullWidth */
  block?: boolean;
}

/**
 * Pixel-Perfect Button Component matching Figma Specifications (node-id 7102:19412)
 * Supports Primary, Secondary, Tertiary variants across L, M, S sizes and on-light/on-dark surfaces.
 * Maintains full backward compatibility with legacy props (default, ghost, link, danger).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      type = "primary",
      variant,
      htmlType = "button",
      size = "M",
      surface = "on-light",
      loading = false,
      danger = false,
      prefix,
      iconLeft,
      suffix,
      iconRight,
      fullWidth = false,
      block = false,
      disabled,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    // Resolve variant and size aliases
    const resolvedType = variant || type;

    // Map backward compatible legacy types to modern design system equivalents
    const designSystemType =
      resolvedType === "default"
        ? "secondary"
        : resolvedType === "ghost" || resolvedType === "link"
          ? "tertiary"
          : resolvedType;

    const isLarge = size === "L" || size === "large";
    const isSmall = size === "S" || size === "small";
    const isMedium =
      size === "M" || size === "medium" || (!isLarge && !isSmall);
    const resolvedSize = isLarge ? "L" : isSmall ? "S" : "M";

    const isFullWidth = fullWidth || block;
    const resolvedSurface =
      surface === "on-dark" || surface === "dark" ? "on-dark" : "on-light";

    // Typography Mapping
    const typographyClass =
      resolvedSize === "L"
        ? "typography-button-wide-lg"
        : resolvedSize === "S"
          ? "typography-button-wide-sm"
          : "typography-button-wide-md";

    // Spacing Mapping (Padding and gap as defined by Figma Spec)
    // Sizing Specification (7102:19521):
    // L: gap 8px (inline-md), px 24px (padding-2xl), py 16px (padding-lg)
    // M: gap 8px (inline-md), px 20px (padding-xl), py 12px (padding-md)
    // S: gap 8px (inline-md), px 12px (padding-md), py 8px (padding-xs)
    const paddingAndGapClass =
      designSystemType === "tertiary"
        ? "px-0 py-0 gap-[var(--spacing-inline-md,8px)]"
        : resolvedSize === "L"
          ? "px-[var(--spacing-padding-2xl,24px)] py-[var(--spacing-padding-lg,16px)] gap-[var(--spacing-inline-md,8px)]"
          : resolvedSize === "S"
            ? "px-[var(--spacing-padding-md,12px)] py-[var(--spacing-padding-xs,8px)] gap-[var(--spacing-inline-md,8px)]"
            : "px-[var(--spacing-padding-xl,20px)] py-[var(--spacing-padding-md,12px)] gap-[var(--spacing-inline-md,8px)]";

    // Style Mapping for each combination of Type, Surface, and state
    let buttonStyleClass = "";

    if (danger) {
      buttonStyleClass = cn(
        "bg-[#d43838] text-white border border-transparent", // functional-error-500
        "hover:bg-[#b22929]", // functional-error-600
        "disabled:bg-[#facece] disabled:text-[#8e2020] disabled:pointer-events-none", // disabled error colors
      );
    } else if (designSystemType === "primary") {
      if (resolvedSurface === "on-light") {
        buttonStyleClass = cn(
          "bg-action-on-light-primary-bg-enabled text-action-on-light-primary-fg-enabled",
          "hover:bg-action-on-light-primary-bg-hover",
          "disabled:bg-action-on-light-primary-bg-disabled disabled:text-action-on-light-primary-fg-disabled disabled:pointer-events-none",
        );
      } else {
        // on-dark
        buttonStyleClass = cn(
          "bg-action-on-dark-primary-bg-enabled text-action-on-dark-primary-fg-enabled",
          "hover:bg-action-on-dark-primary-bg-hover",
          "disabled:bg-action-on-dark-primary-bg-disabled disabled:text-action-on-dark-primary-fg-disabled disabled:pointer-events-none",
        );
      }
    } else if (designSystemType === "secondary") {
      if (resolvedSurface === "on-light") {
        buttonStyleClass = cn(
          "bg-transparent border border-action-on-light-secondary-ol-enabled text-action-on-light-secondary-fg-enabled",
          "hover:border-action-on-light-secondary-ol-hover hover:text-action-on-light-secondary-fg-hover hover:bg-action-on-light-secondary-bg-hover",
          "disabled:border-action-on-light-secondary-ol-disabled disabled:text-action-on-light-secondary-fg-disabled disabled:bg-transparent disabled:pointer-events-none",
        );
      } else {
        // on-dark
        buttonStyleClass = cn(
          "bg-transparent border border-action-on-dark-secondary-ol-enabled text-action-on-dark-secondary-fg-enabled",
          "hover:border-action-on-dark-secondary-ol-hover hover:text-action-on-dark-secondary-fg-hover hover:bg-action-on-dark-secondary-bg-hover",
          "disabled:border-action-on-dark-secondary-ol-disabled disabled:text-action-on-dark-secondary-fg-disabled disabled:bg-transparent disabled:pointer-events-none",
        );
      }
    } else if (designSystemType === "tertiary") {
      if (resolvedSurface === "on-light") {
        buttonStyleClass = cn(
          "bg-transparent border-none text-action-on-light-tertiary-fg-enabled relative pb-0.5",
          "hover:text-action-on-light-tertiary-fg-hover",
          "disabled:text-action-on-light-tertiary-fg-disabled disabled:pointer-events-none",
        );
      } else {
        // on-dark
        buttonStyleClass = cn(
          "bg-transparent border-none text-action-on-dark-tertiary-fg-enabled relative pb-0.5",
          "hover:text-action-on-dark-tertiary-fg-hover",
          "disabled:text-action-on-dark-tertiary-fg-disabled disabled:pointer-events-none",
        );
      }
    }

    // Combine loading state or native disabled state
    const isDisabled = disabled || loading;

    // Helper to render icon element
    const renderIcon = (icon: React.ReactNode, key: string) => {
      if (!icon) return null;
      if (React.isValidElement(icon)) {
        return (
          <span
            className="inline-flex shrink-0 size-6 items-center justify-center"
            key={key}
          >
            {icon}
          </span>
        );
      }
      if (typeof icon === "string") {
        return (
          <DynamicIcon
            name={icon}
            className="size-6 shrink-0 inline-block"
            key={key}
            aria-hidden="true"
          />
        );
      }
      return null;
    };

    const leftIcon = renderIcon(iconLeft || prefix, "left-icon");
    const rightIcon = renderIcon(iconRight || suffix, "right-icon");

    const showUnderline =
      designSystemType === "tertiary" && !leftIcon && !rightIcon;

    return (
      <button
        ref={ref}
        type={htmlType}
        disabled={isDisabled}
        className={cn(
          "inline-flex items-center justify-center transition-all duration-300 font-sans select-none cursor-pointer uppercase font-medium antialiased",
          "rounded-md", // radiusMd (8px)
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-ol-focus focus-visible:ring-offset-2", // Accessibility requirement
          isFullWidth ? "w-full flex" : "w-max",
          typographyClass,
          paddingAndGapClass,
          buttonStyleClass,
          className,
        )}
        {...props}
      >
        {/* Loading Spinner */}
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 size-5 text-current shrink-0 inline-block"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}

        {/* Left Icon (only if not loading, or keep icon space) */}
        {!loading && leftIcon}

        {/* Button Label */}
        {children && (
          <span className="relative inline-flex items-center justify-center text-center tracking-[inherit]">
            {children}
          </span>
        )}

        {/* Right Icon */}
        {rightIcon}

        {/* Custom Underline for Tertiary Variant */}
        {showUnderline && (
          <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-current transition-transform duration-300" />
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
