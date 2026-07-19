'use client';

import React, { type JSX } from 'react';
import { Image, Link, type ImageField, type LinkField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { sanitizeSitecoreLinkField } from 'lib/sanitize-sitecore-link-field';

/**
 * IconLink component fields
 */
export type IconLinkFields = {
  fields?: {
    /** Optional logo/icon image — when present the image is rendered as the clickable element */
    Image?: ImageField;
    /** The navigation link — href and link text are both sourced from this field */
    Link?: LinkField;
  };
};

export type IconLinkProps = ComponentProps & IconLinkFields;

/**
 * Composite link component: optional icon image + link text.
 *
 * Renders like the original support links:
 * - Image (if any) inline-left at icon size, text to the right, all one clickable link
 * - Editing mode → separated editable fields in a visible card
 */
export const Default = ({ fields, page }: IconLinkProps): JSX.Element | null => {
  const { isEditing } = page.mode;
  const image = fields?.Image;
  const link = fields?.Link;

  const safeLinkField = sanitizeSitecoreLinkField(link);
  const linkText = safeLinkField?.value?.text || safeLinkField?.value?.title || '';
  const hasImage = Boolean(image?.value?.src);
  const hasLink = Boolean(safeLinkField?.value?.href || safeLinkField?.value?.url);

  if (!isEditing && !hasLink) return null;

  if (isEditing) {
    return (
      <div className="flex min-h-[72px] w-full flex-col items-start gap-2 rounded-md border-2 border-dashed border-blue-300 bg-white p-3">
        <span className="text-xs font-semibold text-blue-400">IconLink</span>
        <div className="flex flex-wrap items-center gap-3">
          {image && (
            <Image
              field={image}
              editable
              className="h-10 w-auto object-contain"
            />
          )}
          <Link
            field={safeLinkField || { value: {} }}
            editable
            className="text-sm text-blue-500 underline"
          />
        </div>
      </div>
    );
  }

  // Published view: single link with optional icon left + text right,
  // matching the original LoginFooterLinksBlock support link style.
  return (
    <Link
      field={safeLinkField!}
      className="text-text-brand-secondary flex items-center gap-2 text-sm font-semibold underline"
    >
      {hasImage && (
        <Image
          field={image!}
          className="h-4 w-4 shrink-0 object-contain"
        />
      )}
      {linkText}
    </Link>
  );
};
