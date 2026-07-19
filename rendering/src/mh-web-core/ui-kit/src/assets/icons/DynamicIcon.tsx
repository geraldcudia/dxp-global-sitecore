/* eslint-disable @next/next/no-img-element -- Icon URL fallbacks can come from API or CMS hosts outside Next image config. */
import React from "react";
import type { ReactNode, SVGProps } from "react";

import {
  generatedIconRegistry,
  hasGeneratedIcon,
  type GeneratedIconName,
} from "./registry.generated";

export type DynamicIconProps = SVGProps<SVGSVGElement> & {
  name?: GeneratedIconName | string | null;
  url?: string | null;
  fallback?: ReactNode;
};

/**
 * Resolves a string icon id into the generated icon registry.
 * @param {string | null | undefined} name - Icon id from API or local config.
 * @returns {GeneratedIconName | null} Resolved icon id when it exists.
 */
export function resolveGeneratedIconName(
  name?: string | null,
): GeneratedIconName | null {
  if (!name || !hasGeneratedIcon(name)) {
    return null;
  }

  return name as GeneratedIconName;
}

/**
 * Renders an SVG icon by registry name with optional URL and node fallbacks.
 * @param {DynamicIconProps} props - Icon lookup props and SVG attributes.
 * @returns {JSX.Element | null} Generated icon component or fallback content.
 */
export function DynamicIcon({
  name,
  url,
  fallback = null,
  className,
  role,
  "aria-hidden": ariaHidden,
  ...svgProps
}: DynamicIconProps) {
  const resolvedName = resolveGeneratedIconName(name);

  if (!resolvedName) {
    if (url) {
      return (
        <img
          src={url}
          alt=""
          className={className}
          loading="lazy"
          role={role}
          aria-hidden={ariaHidden}
        />
      );
    }

    return fallback ? <>{fallback}</> : null;
  }

  const IconComponent = generatedIconRegistry[resolvedName];
  return (
    <IconComponent
      className={className}
      role={role}
      aria-hidden={ariaHidden}
      {...svgProps}
    />
  );
}
