"use client";

import * as React from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export type FooterLinkItem = {
  /** Label of the link */
  text: string;
  /** Destination URL */
  href: string;
};

export type FooterProps = {
  // ─── Brand & Logo Column ──────────────────────────────────────────────────
  /** Custom logo node for Column 1, e.g. Minor International */
  companyLogo?: React.ReactNode;

  // ─── App Promo Block ──────────────────────────────────────────────────────
  /** Bold uppercase download header, e.g. "DOWNLOAD OUR APP" */
  appDownloadTitle?: string;
  /** Descriptive body text for the app promo */
  appDownloadText?: string;
  /** Rendered App Store download button node */
  appStoreButton?: React.ReactNode;
  /** Rendered Google Play download button node */
  googlePlayButton?: React.ReactNode;

  // ─── Link Columns ─────────────────────────────────────────────────────────
  /** Uppercase title for the second column, e.g. "EXPLORE" */
  exploreTitle?: string;
  /** Array of navigation links for the second column */
  exploreLinks?: FooterLinkItem[];
  /** Uppercase title for the third column, e.g. "CONNECT" */
  connectTitle?: string;
  /** Array of social media / connection links for the third column */
  connectLinks?: FooterLinkItem[];

  // ─── Bottom Regulatory & Copyright Row ────────────────────────────────────
  /** Rendered Discovery brand logo node on bottom left */
  bottomBrandLogo?: React.ReactNode;
  /** Rendered row of legal notice / policy links in the center */
  legalLinks?: React.ReactNode;
  /** Copyright statement text on bottom right, e.g. "© 2026 MINOR HOTELS. ALL RIGHTS RESERVED." */
  copyrightText?: string;

  /** Optional custom CSS classes for the outer container */
  className?: string;
};

export const Footer = React.memo(function Footer({
  companyLogo,
  appDownloadTitle,
  appDownloadText,
  appStoreButton,
  googlePlayButton,
  exploreTitle,
  exploreLinks = [],
  connectTitle,
  connectLinks = [],
  bottomBrandLogo,
  legalLinks,
  copyrightText,
  className,
}: FooterProps) {
  const hasExploreLinks = exploreLinks && exploreLinks.length > 0;
  const hasConnectLinks = connectLinks && connectLinks.length > 0;

  return (
    <footer
      className={cn(
        "w-full bg-[#13213c] text-white p-[32px_16px] md:p-[48px] flex flex-col gap-[32px] md:gap-[48px] font-sans transition-colors duration-200 shrink-0",
        className,
      )}
    >
      {/* Top Section: 2 Columns — Brand+App | Link Columns Container (Figma: 666px | flex-1, gap 12px) */}
      <div className="w-full flex flex-col md:flex-row items-stretch justify-between gap-[32px] md:gap-[12px]">
        {/* Column 1: Brand Logo & App Download */}
        <div className="flex flex-col justify-between w-full md:flex-[1_0_0] gap-8 md:gap-0 items-center md:items-start md:self-stretch md:py-[8px]">
          {/* Company Logo */}
          <div className="h-12 flex items-center justify-center md:justify-start">
            {companyLogo || (
              <DynamicIcon name="minor-icon" className="h-12 w-auto" />
            )}
          </div>

          {/* App Promo Block */}
          <div className="flex flex-col items-center md:items-start w-full gap-[12px] md:gap-[16px]">
            <div className="flex flex-col items-center md:items-start gap-[4px] md:gap-[8px] w-full">
              {appDownloadTitle && (
                <h4 className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase text-center md:text-left">
                  {appDownloadTitle}
                </h4>
              )}
              {appDownloadText && (
                <p className="font-sans text-[14px] leading-[20px] font-normal text-white text-center md:text-left">
                  {appDownloadText}
                </p>
              )}
            </div>

            {/* Store Download Buttons */}
            <div className="flex flex-row items-center gap-[2px] md:gap-[12px]">
              {appStoreButton}
              {googlePlayButton}
            </div>
          </div>
        </div>

        {/* Link Columns Container: EXPLORE + CONNECT side by side */}
        <div className="w-full md:flex-[1_0_0] flex flex-col md:flex-row items-stretch justify-between gap-[24px] md:gap-[12px]">
          {/* EXPLORE Column */}
          <div className="w-full md:flex-[1_0_0] flex flex-col items-center md:items-start justify-start text-center md:text-left gap-[16px]">
            {exploreTitle && (
              <h4 className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase opacity-50 text-center md:text-left">
                {exploreTitle}
              </h4>
            )}
            {hasExploreLinks && (
              <ul className="flex flex-col md:w-full gap-[16px]">
                {exploreLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="font-sans text-[16px] leading-[24px] font-medium text-white hover:text-white hover:underline transition-colors focus:outline-none focus:underline text-center md:text-left"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* CONNECT Column */}
          <div className="w-full md:flex-[1_0_0] flex flex-col items-center md:items-start justify-start text-center md:text-left gap-[16px]">
            {connectTitle && (
              <h4 className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase opacity-50 text-center md:text-left">
                {connectTitle}
              </h4>
            )}
            {hasConnectLinks && (
              <ul className="flex flex-col md:w-full gap-[16px]">
                {connectLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="font-sans text-[16px] leading-[24px] font-medium text-white hover:text-white hover:underline transition-colors focus:outline-none focus:underline text-center md:text-left"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Divider 1440p× 1px */}
      <div className="w-full h-[1px] bg-white/10" />

      {/* Bottom Regulatory & Copyright Row */}
      <div className="w-full pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-[24px] md:gap-[12px]">
        {/* Bottom Left: Discovery Logo — 404px */}
        <div className="w-full md:w-[404px] flex items-center text-white select-none shrink-0 justify-center md:justify-start">
          {bottomBrandLogo}
        </div>

        {/* Bottom Middle: Legal Links — 427px */}
        <div className="w-full md:flex-[1_0_0] flex flex-wrap md:flex-nowrap justify-center items-center gap-[12px] md:gap-[16px] shrink-0 [&>*]:whitespace-nowrap">
          {legalLinks}
        </div>

        {/* Bottom Right: Copyright — 404px */}
        {copyrightText && (
          <div className="w-full md:w-[404px] font-sans text-[12px] leading-[18px] font-normal text-white text-center md:text-right uppercase shrink-0">
            {copyrightText}
          </div>
        )}
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";
export default Footer;
