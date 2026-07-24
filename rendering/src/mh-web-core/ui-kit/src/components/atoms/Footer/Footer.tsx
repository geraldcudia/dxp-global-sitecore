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
  appDownloadTitle = "DOWNLOAD OUR APP",
  appDownloadText = "Discover a whole new world of travel with the Minor Hotels App.",
  appStoreButton,
  googlePlayButton,
  exploreTitle = "EXPLORE",
  exploreLinks = [],
  connectTitle = "CONNECT",
  connectLinks = [],
  bottomBrandLogo,
  legalLinks,
  copyrightText = "© 2026 MINOR HOTELS. ALL RIGHTS RESERVED.",
  className,
}: FooterProps) {
  const hasExploreLinks = exploreLinks && exploreLinks.length > 0;
  const hasConnectLinks = connectLinks && connectLinks.length > 0;

  // Exact button layout properties from CSS tokens (120px x 40px, padding: 6.5px 6px 6.5px 8px, gap: 8px)
  const buttonStyleClass = "w-[120px] h-[40px] p-[6.5px_6px_6.5px_8px] flex flex-row justify-center items-start gap-[8px] rounded-[8px] border border-solid border-white/10 hover:opacity-85 transition-opacity shrink-0";

  return (
    <footer
      className={cn(
        "w-full bg-[#13213c] text-white p-[32px_16px] md:p-[48px] flex flex-col gap-[32px] md:gap-[48px] font-sans transition-colors duration-200 shrink-0",
        className
      )}
    >
      {/* Top Section: Three Columns with precise Figma widths: 666px, 327px, 327px (width limit 1440px, gap: 12px) */}
      <div className="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row items-stretch justify-between gap-[32px] md:gap-[12px]">
        
        {/* Column 1: Brand Logo & App Download (width: 666px, flex flex-col justify-between) */}
        <div className="flex flex-col justify-between h-auto md:min-h-[338px] w-full max-w-[666px] gap-8 md:gap-0 items-start">
          {/* Company Logo */}
          <div className="h-12 flex items-center justify-start">
            {companyLogo || (
              <div className="flex flex-col text-white select-none text-left">
                <span className="font-serif text-[28px] font-extrabold tracking-[0.08em] leading-none uppercase">
                  MINOR
                </span>
                <span className="text-[10px] tracking-[0.34em] font-semibold text-white/80 leading-none mt-1.5 uppercase">
                  INTERNATIONAL
                </span>
              </div>
            )}
          </div>

          {/* App Promo Block */}
          <div className="flex flex-col items-start w-full gap-[12px] md:gap-[16px]">
            <div className="flex flex-col items-start gap-[8px] md:gap-[12px] w-full">
              {appDownloadTitle && (
                <h4 className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase text-left">
                  {appDownloadTitle}
                </h4>
              )}
              {appDownloadText && (
                <p className="font-sans text-[14px] leading-[20px] font-normal text-white/80 text-left max-w-[280px]">
                  {appDownloadText}
                </p>
              )}
            </div>

            {/* Store Download Buttons (horizontal gap: 12px desktop, 8px mobile) */}
            <div className="flex flex-row items-center gap-[8px] md:gap-[12px]">
              {appStoreButton || (
                <a
                  href="#"
                  className={buttonStyleClass}
                  aria-label="Download on the App Store"
                >
                  <DynamicIcon name="app-store" className="h-full w-auto object-contain" />
                </a>
              )}
              {googlePlayButton || (
                <a
                  href="#"
                  className={buttonStyleClass}
                  aria-label="Get it on Google Play"
                >
                  <DynamicIcon name="play-store" className="h-full w-auto object-contain" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Column 2: EXPLORE (width: 327px, padding: top/bottom, left: 0) */}
        <div className="w-full max-w-[327px] flex flex-col items-start justify-start text-left py-2 md:py-6 gap-[16px] md:gap-[24px]">
          {exploreTitle && (
            <h4 className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase">
              {exploreTitle}
            </h4>
          )}
          {hasExploreLinks && (
            <ul className="flex flex-col w-full gap-[16px] md:gap-[24px]">
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="font-sans text-[16px] leading-[24px] font-medium text-white/80 hover:text-white hover:underline transition-colors focus:outline-none focus:underline"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Column 3: CONNECT (width: 327px, padding: top/bottom, left: 0) */}
        <div className="w-full max-w-[327px] flex flex-col items-start justify-start text-left py-2 md:py-6 gap-[16px] md:gap-[24px]">
          {connectTitle && (
            <h4 className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase">
              {connectTitle}
            </h4>
          )}
          {hasConnectLinks && (
            <ul className="flex flex-col w-full gap-[16px] md:gap-[24px]">
              {connectLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="font-sans text-[16px] leading-[24px] font-medium text-white/80 hover:text-white hover:underline transition-colors focus:outline-none focus:underline"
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

      {/* Bottom Regulatory & Copyright Row (width limit 1440px, border-t) */}
      <div className="w-full max-w-[1440px] mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-[24px] md:gap-[32px]">
        {/* Bottom Left: Discovery Logo */}
        <div className="flex items-center text-white select-none order-1 self-center md:self-auto shrink-0">
          {bottomBrandLogo || (
            <DynamicIcon name="gha-discovery" className="w-[150px] h-[24px] aspect-[25/4]" />
          )}
        </div>

        {/* Bottom Middle: Legal Links (horizontal gap: 16px desktop, 12px mobile) */}
        <div className="flex flex-wrap justify-center items-center gap-[12px] md:gap-[16px] order-2">
          {legalLinks}
        </div>

        {/* Bottom Right: Copyright */}
        {copyrightText && (
          <div className="font-sans text-[12px] leading-[18px] font-normal text-white/60 text-center md:text-right uppercase order-3">
            {copyrightText}
          </div>
        )}
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";
export default Footer;
