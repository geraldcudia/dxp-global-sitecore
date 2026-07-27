"use client";

import type { ReactNode } from "react";

import { DynamicIcon } from "../../assets/icons/DynamicIcon";
import { cn } from "../../lib/utils";
import type {
  AppDownloadButton,
  FooterWrapperProps,
  SocialMediaLink,
} from "./footer-types";

export function FooterTopSection({ children, className }: FooterWrapperProps) {
  return (
    <div
      data-slot="footer-top-row"
      className={cn("mb-8 grid grid-cols-1 gap-8 md:grid-cols-3", className)}
    >
      {children}
    </div>
  );
}

/**
 * Contact block. Accepts rich text content (e.g. from Sitecore).
 * Props: title?: string, content: ReactNode
 */
export function FooterContact({
  title,
  content,
}: {
  title?: string;
  content: ReactNode;
}) {
  return (
    <div data-slot="footer-contact" className="flex flex-col gap-3">
      {title && (
        <h3
          data-slot="footer-contact-title"
          className="text-sm font-semibold text-white"
        >
          {title}
        </h3>
      )}
      <div
        data-slot="footer-contact-content"
        className="flex flex-col gap-2 text-sm text-white/80 [&_a]:transition-colors [&_a:hover]:text-white"
      >
        {content}
      </div>
    </div>
  );
}

/**
 * Social media block. Maps to: socialMedia (title + links).
 */
export function FooterSocialMedia({
  title,
  items,
}: {
  title?: string;
  items: SocialMediaLink[];
}) {
  return (
    <div data-slot="footer-social-media" className="flex flex-col gap-3">
      {title && (
        <h3
          data-slot="footer-social-media-title"
          className="text-sm font-semibold text-white"
        >
          {title}
        </h3>
      )}
      <div className="flex items-center gap-3">
        {items.map((link, index) => {
          const icon =
            link.iconId || link.iconUrl ? (
              <DynamicIcon
                name={link.iconId}
                url={link.iconUrl}
                fallback={link.icon}
                className="h-6 w-6 object-contain"
                aria-hidden
              />
            ) : link.icon ? (
              link.icon
            ) : null;
          const key = link.id ?? `footer-social-${index}`;

          return (
            <a
              key={key}
              data-slot="footer-social-media-link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center transition-opacity hover:opacity-70"
              aria-label={link.name}
            >
              {icon}
            </a>
          );
        })}
      </div>
    </div>
  );
}

/**
 * App download block. Maps to: appDownloads (title + buttons).
 */
export function FooterAppDownload({
  title,
  items,
}: {
  title?: string;
  items: AppDownloadButton[];
}) {
  return (
    <div data-slot="footer-app-downloads" className="flex flex-col gap-3">
      {title && (
        <h3
          data-slot="footer-app-downloads-title"
          className="text-sm font-semibold text-white"
        >
          {title}
        </h3>
      )}
      <div className="flex items-center gap-3">
        {items.map((button, index) => {
          const icon =
            button.iconId || button.iconUrl ? (
              <DynamicIcon
                name={button.iconId}
                url={button.iconUrl}
                fallback={button.icon}
                className="h-6 w-auto object-contain"
                aria-hidden
              />
            ) : button.icon ? (
              button.icon
            ) : null;
          const key = button.id ?? `footer-app-${index}`;

          return (
            <a
              key={key}
              data-slot="footer-app-download-button"
              href={button.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center transition-opacity hover:opacity-70"
              aria-label={button.label}
            >
              {icon}
            </a>
          );
        })}
      </div>
    </div>
  );
}
