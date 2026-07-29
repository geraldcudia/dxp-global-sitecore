"use client";

import { DynamicIcon } from "../../assets/icons/DynamicIcon";
import { cn } from "../../lib/utils";
import type { FooterColumn, FooterWrapperProps, Partner } from "./footer-types";

export function FooterCenterSection({
  children,
  className,
}: FooterWrapperProps) {
  return (
    <div
      data-slot="footer-center"
      className={cn("border-t border-white/20 bg-[#333333]", className)}
    >
      {children}
    </div>
  );
}

/**
 * Title with optional link. Maps to: partners (title + linkText + linkHref).
 */
export function TitleWithLink({
  title,
  linkText,
  linkHref,
}: {
  title?: string;
  linkText?: string;
  linkHref?: string;
}) {
  if (!title && !linkText) return null;
  return (
    <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <p data-slot="footer-partners-title" className="text-sm text-white/80">
        {title}
        {linkText && linkHref && (
          <>
            {" "}
            <a
              data-slot="footer-partners-link"
              href={linkHref}
              className="hover:text-text-white underline transition-colors"
            >
              {linkText}
            </a>
          </>
        )}
      </p>
    </div>
  );
}

/**
 * Partners logos. Maps to: partners (items).
 */
export function FooterPartners({ items }: { items: Partner[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 md:justify-start">
      {items.map((partner, index) => {
        const logo =
          partner.iconId || partner.iconUrl ? (
            <DynamicIcon
              name={partner.iconId}
              url={partner.iconUrl}
              fallback={partner.icon}
              className="h-8 w-auto object-contain opacity-70 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
              aria-hidden
            />
          ) : partner.icon ? (
            partner.icon
          ) : null;

        if (!logo) {
          return null;
        }

        const key = partner.id ?? `footer-partner-${index}`;

        return partner.href ? (
          <a
            key={key}
            data-slot="footer-partner-logo"
            href={partner.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center"
            aria-label={partner.name}
          >
            {logo}
          </a>
        ) : (
          <div
            key={key}
            data-slot="footer-partner-logo"
            className="flex items-center justify-center"
          >
            {logo}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Footer column (links or custom content). Used by RootLayout for columns.
 */
export function FooterColumnComponent({ column }: { column: FooterColumn }) {
  return (
    <div data-slot="footer-column" className="flex flex-col gap-3">
      {column.title && (
        <h3
          data-slot="footer-column-title"
          className="text-sm font-semibold text-white"
        >
          {column.title}
        </h3>
      )}
      {column.content ? (
        <div data-slot="footer-column-content">{column.content}</div>
      ) : column.links ? (
        <ul data-slot="footer-column-links" className="flex flex-col gap-2">
          {column.links.map((link, index) => (
            <li key={link.id ?? `footer-column-link-${index}`}>
              <a
                data-slot="footer-link"
                href={link.href}
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
