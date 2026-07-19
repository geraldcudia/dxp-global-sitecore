import { cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

type ButtonType = "primary" | "default" | "ghost" | "link";
type ButtonSize = "small" | "medium" | "large";

type ButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "type" | "disabled" | "prefix"
> & {
  htmlType?: "button" | "submit" | "reset";
  type?: ButtonType;
  size?: ButtonSize;
  danger?: boolean;
  block?: boolean;
  loading?: boolean;
  loadingLabel?: React.ReactNode;
  disabled?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  width?: string | number;
};

const buttonVariants = cva(
  "inline-flex items-center justify-center overflow-hidden whitespace-nowrap font-sans font-medium tracking-normal transition-[background-color,border-color,box-shadow,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 disabled:pointer-events-none cursor-pointer [font-feature-settings:'kern'_0]",
  {
    variants: {
      type: {
        primary:
          "uppercase tracking-wide border-0 bg-brand-1000 text-white font-medium hover:bg-brand-600 disabled:bg-gray-neutral-200 disabled:text-gray-neutral-600",
        default:
          "uppercase tracking-wide border border-brand-1000 bg-white text-brand-1000 font-medium hover:border-brand-600 hover:text-brand-600 disabled:text-gray-neutral-600 disabled:border-gray-neutral-600",
        ghost:
          "uppercase tracking-wide border border-transparent bg-transparent text-brand-1000 hover:bg-gray-light-50 hover:text-brand-1000 active:border-transparent active:bg-transparent disabled:border-transparent disabled:bg-transparent disabled:text-gray-neutral-600",
        link: "uppercase tracking-wide border-0 bg-transparent text-brand-1000 hover:underline hover:text-brand-600 active:text-brand-1000 disabled:text-gray-neutral-600",
      },
      size: {
        small: "gap-1 px-[12px] py-[8px] text-sm leading-[1.1]",
        medium: "gap-1 px-[20px] py-[12px] text-md leading-[1.1]",
        large: "gap-1.5 px-[24px] py-[16px] text-lg leading-[1.1]",
      },
      danger: {
        true: "",
        false: "",
      },
      block: {
        true: "w-full min-w-0",
        false: "",
      },
    },
    compoundVariants: [
      {
        type: "primary",
        danger: true,
        className:
          "border-[#d92d20] bg-[#d92d20] text-white hover:border-[#b42318] hover:bg-[#b42318] active:border-[#912018] active:bg-[#912018]",
      },
      {
        type: "default",
        danger: true,
        className:
          "border-[#fda29b] bg-white text-[#b42318] hover:bg-[#fef3f2] hover:text-[#912018] active:border-[#b42318]",
      },
      {
        type: "ghost",
        danger: true,
        className:
          "border-transparent bg-transparent text-[#b42318] hover:bg-[#fef3f2] hover:text-[#912018] active:border-[#b42318]",
      },
      {
        type: "link",
        danger: true,
        className:
          "border-transparent bg-transparent text-[#b42318] hover:text-[#912018] hover:underline active:border-[#b42318]",
      },
      {
        type: "link",
        size: "small",
        className: "h-auto gap-1 px-0 py-0 text-sm leading-[1.1]",
      },
      {
        type: "link",
        size: "medium",
        className: "h-auto gap-1 px-0 py-0 text-md leading-[1.1]",
      },
      {
        type: "link",
        size: "large",
        className: "h-auto gap-1.5 px-0 py-0 text-lg leading-[1.1]",
      },
    ],
    defaultVariants: {
      type: "default",
      size: "medium",
      danger: false,
      block: false,
    },
  }
);

const spinnerSizes: Record<ButtonSize, number> = {
  small: 16,
  medium: 20,
  large: 24,
};

function LoadingSpinner({ size }: { size: ButtonSize }): React.JSX.Element {
  const spinnerSize = spinnerSizes[size];

  return (
    <DynamicIcon
      name="spinner"
      data-slot="button-spinner"
      className="shrink-0 animate-spin"
      style={{ width: spinnerSize, height: spinnerSize, color: "#A4A7AE" }}
      aria-hidden="true"
    />
  );
}

function Button({
  className,
  htmlType = "button",
  type = "default",
  size = "medium",
  danger = false,
  block = false,
  loading = false,
  loadingLabel,
  disabled = false,
  prefix,
  suffix,
  leadingIcon,
  trailingIcon,
  children,
  width,
  ...props
}: ButtonProps) {
  const hasWidthOverride =
    typeof className === "string" && /(^|\s)!?(w|min-w)-/.test(className);
  const isDisabled = disabled;
  const isDanger = danger && !isDisabled;
  const isLoading = loading;
  const isInteractionDisabled = isDisabled || isLoading;
  const loadingClass =
    isLoading
      ? type === "primary"
        ? "border-0 bg-brand-1000 text-white"
        : type === "default"
          ? "border-brand-1000 bg-[#fafafa] text-brand-1000"
          : type === "ghost"
            ? "border-transparent bg-[#fafafa] text-brand-1000"
            : "border-transparent bg-transparent text-brand-1000"
      : null;

  const finalPrefix = leadingIcon ?? prefix;
  const finalSuffix = trailingIcon ?? suffix;

  return (
    <button
      type={htmlType}
      data-slot="button"
      data-type={type}
      data-size={size}
      data-loading={isLoading ? "true" : undefined}
      className={cn(
        buttonVariants({ type, size, danger: isDanger, block }),
        hasWidthOverride && "min-w-0",
        isInteractionDisabled && "pointer-events-none",
        isLoading && "cursor-wait",
        loadingClass,
        className
      )}
      disabled={isDisabled}
      style={{
        width,
        minWidth: width ? "0px" : undefined,
        ...props.style,
      }}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || undefined}
      {...props}
    >
      {isLoading ? <LoadingSpinner size={size} /> : null}
      {finalPrefix ? (
        <span data-slot="button-prefix" className="inline-flex items-center">
          {finalPrefix}
        </span>
      ) : null}
      <span data-slot="button-text" className="inline-flex items-center">
        {isLoading && loadingLabel !== undefined ? loadingLabel : children}
      </span>
      {finalSuffix ? (
        <span data-slot="button-suffix" className="inline-flex items-center">
          {finalSuffix}
        </span>
      ) : null}
    </button>
  );
}

export { Button };
export type { ButtonProps };
