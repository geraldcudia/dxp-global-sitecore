'use client';

import React, { type JSX } from 'react';
import { Link, LinkField, Field, ImageField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { Button } from '@mhadm/core';

/**
 * Button type options
 */
type ButtonType = 'primary' | 'default' | 'ghost' | 'link';
type ButtonSize = 'small' | 'medium' | 'large';

/**
 * Sitecore Button Fields
 */
export type MHButtonFields = {
  fields: {
    buttonLink: LinkField;
    buttonLabel?: Field<string>;
    icon?: ImageField;
  };
  params?: {
    ButtonType?: string;
    ButtonSize?: string;
    HtmlType?: string;
    Danger?: string;
    Block?: string;
    isPageEditing?: boolean;
  };
  page?: { mode?: { isEditing?: boolean } };
};

export type MHButtonComponentProps = ComponentProps & MHButtonFields;

/**
 * Convert Sitecore param to ButtonType
 */
const toButtonType = (v?: string): ButtonType => {
  const normalized = v?.toLowerCase();
  if (normalized === 'primary' || normalized === 'default' || normalized === 'ghost' || normalized === 'link') {
    return normalized;
  }
  return 'default';
};

/**
 * Convert Sitecore param to ButtonSize
 */
const toButtonSize = (v?: string): ButtonSize => {
  const normalized = v?.toLowerCase();
  if (normalized === 'small' || normalized === 'medium' || normalized === 'large') {
    return normalized as ButtonSize;
  }
  if (normalized === 'default') {
    return 'medium';
  }
  if (normalized === 'extralarge') {
    return 'large';
  }
  return 'medium';
};

/**
 * Link validation
 */
const linkIsValid = (link: LinkField) => {
  const href = link?.value?.href || link?.value?.url;
  return (
    !!link?.value?.text &&
    !!href &&
    href !== 'http://' &&
    href !== 'http://#' &&
    href !== '#'
  );
};

/**
 * Default Button Component
 */
const Default = (props: MHButtonComponentProps): JSX.Element | null => {
  const { fields, params, page } = props;

  const { buttonLink, buttonLabel, icon } = fields || {};
  const isEditing = params?.isPageEditing || page?.mode?.isEditing;

  if (!isEditing && !linkIsValid(buttonLink)) return null;

  // Map Sitecore params to button props
  const type = toButtonType(params?.ButtonType);
  const size = toButtonSize(params?.ButtonSize);
  const htmlType = (params?.HtmlType?.toLowerCase() || 'button') as 'button' | 'submit' | 'reset';
  const danger = params?.Danger === 'true' || params?.Danger === '1';
  const block = params?.Block === 'true' || params?.Block === '1';
  const loading = false; // Can be extended with a field if needed
  const label = buttonLabel?.value || buttonLink?.value?.text || 'Button';
  const prefix = icon?.value?.src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={icon.value.src}
      alt={(icon.value.alt as string) || ''}
      className="h-4 w-4"
      aria-hidden="true"
    />
  ) : undefined;

  const editableContent = buttonLink?.value ? (
    <Link field={buttonLink} editable={true} />
  ) : (
    <span className="text-gray-400">Add button link...</span>
  );

  if (isEditing) {
    return (
      <Button
        type={type}
        size={size}
        htmlType={htmlType}
        danger={danger}
        block={block}
        loading={loading}
        prefix={prefix}
      >
        {editableContent}
      </Button>
    );
  }

  if (!buttonLink?.value?.href) return null;

  return (
    <Button
      type={type}
      size={size}
      htmlType={htmlType}
      danger={danger}
      block={block}
      loading={loading}
      prefix={prefix}
      onClick={() => {
        const href = buttonLink?.value?.href;
        if (href) window.location.href = href;
      }}
    >
      {label}
    </Button>
  );
};

export { Default };
