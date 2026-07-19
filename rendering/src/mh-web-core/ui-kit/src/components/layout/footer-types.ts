import type * as React from "react";

/**
 * Link item for footer navigation.
 * `id` is optional; components will generate one when missing.
 */
export type FooterLink = {
  id?: string;
  label: string;
  href: string;
};

/**
 * Contact information item.
 * `id` is optional; components will generate one when missing.
 */
export type ContactItem = {
  id?: string;
  label: string;
  value: string;
  href?: string;
  type?: "email" | "phone" | "text" | "link";
};

/**
 * Social media link.
 * `id` is optional; components will generate one when missing.
 */
export type SocialMediaLink = {
  id?: string;
  name: string;
  href: string;
  icon?: React.ReactNode;
  iconId?: string;
  iconUrl?: string;
};

/**
 * App download button.
 * `id` is optional; components will generate one when missing.
 */
export type AppDownloadButton = {
  id?: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
  iconId?: string;
  iconUrl?: string;
  platform: "app-store" | "google-play" | "custom";
};

/**
 * Partner information.
 * `id` is optional; components will generate one when missing.
 */
export type Partner = {
  id?: string;
  name: string;
  /**
   * Optional React icon component for the partner logo.
   * Prefer this when using design system icons.
   */
  icon?: React.ReactNode;
  iconId?: string;
  /**
   * Fallback URL for image-based logos.
   */
  iconUrl?: string;
  href?: string;
};

/**
 * Footer column configuration.
 * Supports dynamic content via React.ReactNode for Sitecore placeholders.
 * `id` is optional; components will generate one when missing.
 */
export type FooterColumn = {
  id?: string;
  title?: string;
  /**
   * For simple link lists
   */
  links?: FooterLink[];
  /**
   * For rich text or custom components (Sitecore placeholder)
   */
  content?: React.ReactNode;
};

/**
 * Language option for language selector.
 * `id` is optional; components will generate one when missing.
 */
export type LanguageOption = {
  id?: string;
  code: string;
  label: string;
  flag?: React.ReactNode;
  flagUrl?: string;
  href?: string;
};

/**
 * Footer component props
 * Designed to be highly configurable for Sitecore integration
 */
export type FooterProps = {
  /**
   * Contact information section (rich text content from CMS/Sitecore).
   */
  contact?: {
    title?: string;
    content?: React.ReactNode;
  };
  /**
   * Social media links section
   */
  socialMedia?: {
    title?: string;
    links: SocialMediaLink[];
  };
  /**
   * App download buttons section
   */
  appDownloads?: {
    title?: string;
    buttons: AppDownloadButton[];
  };
  /**
   * Configurable columns (1-4+)
   * Each column can contain links or custom content (Sitecore placeholders)
   */
  columns?: FooterColumn[];
  /**
   * Partners section
   */
  partners?: {
    title?: string;
    description?: string;
    linkText?: string;
    linkHref?: string;
    items: Partner[];
  };
  /**
   * Legal links in bottom bar
   */
  legalLinks?: FooterLink[];
  /**
   * Copyright text
   */
  copyright?: string;
  /**
   * Language selector
   */
  languageSelector?: {
    currentLanguage: LanguageOption;
    languages: LanguageOption[];
    /** Called when user selects a different language (e.g. to navigate to locale path) */
    onLanguageChange?: (code: string) => void;
  };
  /**
   * Current locale code (e.g. "en", "th", "zh")
   * Used for default language change navigation if onLanguageChange is not provided
   */
  currentLocale?: string;
  /**
   * Current pathname without locale prefix (e.g. "/", "/")
   * Used for default language change navigation if onLanguageChange is not provided
   */
  pathname?: string;
  /**
   * Custom className
   */
  className?: string;
  /**
   * FooterWave path color (default: "white")
   */
  waveColor?: string;
  /**
   * FooterWave background color (default: "#333333")
   */
  waveBackgroundColor?: string;
};

/**
 * Props for root/section wrappers (Footer, FooterTopSection, etc.)
 */
export type FooterWrapperProps = {
  children: React.ReactNode;
  className?: string;
  /** Wave path color (default: "white") */
  waveColor?: string;
  /** Wave background color behind the path (default: "#333333") */
  waveBackgroundColor?: string;
};

/**
 * Props for FooterLanguageSelector
 */
export type FooterLanguageSelectorProps = {
  languageSelector: NonNullable<FooterProps["languageSelector"]>;
  currentLocale?: string;
  pathname?: string;
};
