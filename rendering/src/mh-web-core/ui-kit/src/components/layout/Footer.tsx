"use client";

import { cn } from "../../lib/utils";
import type { FooterProps, FooterWrapperProps } from "./footer-types";
import {
  FooterBottomSection,
  FooterCopyRight,
  FooterLanguageSelector,
  FooterMenus,
} from "./FooterBottomSection";
import {
  FooterCenterSection,
  FooterColumnComponent,
  FooterPartners,
  TitleWithLink,
} from "./FooterCenterSection";
import {
  FooterAppDownload,
  FooterContact,
  FooterSocialMedia,
  FooterTopSection,
} from "./FooterTopSection";

type FooterWaveProps = {
  waveColor?: string;
  waveBackgroundColor?: string;
};

function FooterWave({
  waveColor = "white",
  waveBackgroundColor = "#333333",
}: FooterWaveProps) {
  return (
    <div
      data-slot="footer-wave"
      className="relative h-[71px] w-full overflow-hidden"
    >
      <svg
        width="100%"
        height="71"
        viewBox="0 0 1440 71"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <g clipPath="url(#clip0_5068_31251)">
          <rect width="1440" height="71" fill={waveBackgroundColor} />
          <path
            d="M1648.08 -761.132C1609.7 -748.727 1635.91 -767.331 1595.84 -769.612C1543.71 -772.577 1416.51 -757.464 1364.02 -761.128C1229.04 -770.548 1098.7 -759.435 963.656 -751.871C906.356 -748.662 847.795 -757.191 790.636 -751.871C767.85 -749.75 736.552 -746.645 714.219 -751.866C691.952 -757.075 651.986 -745.057 630.109 -751.866C574.72 -751.871 504.551 -757.939 456.248 -751.866C369.554 -740.966 340.265 -754.9 253.424 -761.047C210.876 -764.058 167.743 -769.685 125.088 -769.611C113.311 -769.591 0.607544 -767.49 -0.651001 -759.528C-11.4456 -691.26 -18.0649 -626.454 -23.3298 -557.465C-37.8724 -366.898 -31.1785 -175.316 -24.4731 15.7391V15.7443C-22.0989 24.6572 92.7546 25.4534 103.481 26.1981C166.678 30.5877 224.668 34.3665 287.243 18.2943C313.687 11.5024 351.341 23.1008 378.293 19.1059C434.937 10.7095 464.592 8.53021 521.382 15.7443C575.233 15.7444 641.652 18.8057 694.014 17.6302C760.28 16.1424 826.502 12.5131 892.558 6.75073C951.359 1.62158 1016.54 -2.37164 1074.25 15.7443C1122.31 26.3577 1175.19 6.49329 1224.01 12.0291C1303.7 21.0656 1386.77 32.8288 1466.02 19.1059C1504.63 12.4203 1540.73 24.5645 1578.91 15.7443C1588.48 13.5341 1696.88 -22.3391 1696.01 -19.427C1731.96 -139.927 1724.58 -273.145 1709.74 -398.515C1694.9 -523.883 1661.43 -635.576 1648.08 -761.132Z"
            fill={waveColor}
          />
        </g>
        <defs>
          <clipPath id="clip0_5068_31251">
            <rect width="1440" height="71" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Root footer wrapper. Renders wave at top, then children.
 * Use as <Footer><FooterTopSection>...</Footer></Footer>
 */
export function Footer({
  children,
  className,
  waveColor,
  waveBackgroundColor,
}: FooterWrapperProps) {
  return (
    <div
      data-slot="footer"
      className={cn("flex flex-col bg-[#333333] text-white", className)}
    >
      <FooterWave
        waveColor={waveColor}
        waveBackgroundColor={waveBackgroundColor}
      />
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Default export: props-driven layout (mapping)
// ---------------------------------------------------------------------------

/**
 * Root layout: composes Footer with sections from FooterProps.
 * Use this when you have a single config object (e.g. from Sitecore).
 *
 * Mapping:
 * - FooterTopSection: FooterContact (contact), FooterSocialMedia (socialMedia), FooterAppDownload (appDownloads)
 * - FooterCenterSection: TitleWithLink (partners title), FooterPartners (partners items)
 * - FooterBottomSection: FooterCopyRight (copyright), FooterMenus (legalLinks), FooterLanguageSelector
 */
export default function RootLayout({
  contact,
  socialMedia,
  appDownloads,
  columns = [],
  partners,
  legalLinks = [],
  copyright,
  languageSelector,
  currentLocale,
  pathname,
  className,
  waveColor,
  waveBackgroundColor,
}: FooterProps) {
  const columnCount = Math.max(1, Math.min(columns.length, 4));
  const gridColsClass =
    columnCount === 1
      ? "grid-cols-1"
      : columnCount === 2
        ? "grid-cols-1 md:grid-cols-2"
        : columnCount === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";

  const hasTop =
    (contact != null && contact.content != null) ||
    (socialMedia?.links?.length ?? 0) > 0 ||
    (appDownloads?.buttons?.length ?? 0) > 0;

  return (
    <footer className={cn("flex flex-col bg-[#333333] text-white", className)}>
      <Footer
        waveColor={waveColor}
        waveBackgroundColor={waveBackgroundColor}
      >
        <div data-slot="footer-main" className="container mx-auto px-8 py-12">
          {hasTop && (
            <FooterTopSection>
              {contact?.content != null && (
                <FooterContact
                  title={contact.title}
                  content={contact.content}
                />
              )}
              {socialMedia && socialMedia.links.length > 0 && (
                <FooterSocialMedia
                  title={socialMedia.title}
                  items={socialMedia.links}
                />
              )}
              {appDownloads && appDownloads.buttons.length > 0 && (
                <FooterAppDownload
                  title={appDownloads.title}
                  items={appDownloads.buttons}
                />
              )}
            </FooterTopSection>
          )}

          {columns.length > 0 && (
            <div
              data-slot="footer-columns-row"
              className={cn("grid gap-8", gridColsClass)}
            >
              {columns.map((column, index) => (
                <FooterColumnComponent
                  key={column.id ?? `footer-column-${index}`}
                  column={column}
                />
              ))}
            </div>
          )}
        </div>

        {partners && partners.items.length > 0 && (
          <FooterCenterSection>
            <div className="container mx-auto px-4 py-8">
              <TitleWithLink
                title={partners.title}
                linkText={partners.linkText}
                linkHref={partners.linkHref}
              />
              <FooterPartners items={partners.items} />
            </div>
          </FooterCenterSection>
        )}

        <FooterBottomSection>
          {copyright && <FooterCopyRight text={copyright} />}
          <FooterMenus items={legalLinks} />
          {languageSelector && languageSelector.languages.length > 0 && (
            <FooterLanguageSelector
              languageSelector={languageSelector}
              currentLocale={currentLocale}
              pathname={pathname}
            />
          )}
        </FooterBottomSection>
      </Footer>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Re-exports (types from footer-types, components from section files)
// ---------------------------------------------------------------------------

export type {
  FooterColumn,
  FooterLink,
  FooterProps,
  LanguageOption,
  Partner,
} from "./footer-types";
export type {
  FooterLanguageSelectorProps,
  FooterWrapperProps,
} from "./footer-types";
export {
  FooterBottomSection,
  FooterCopyRight,
  FooterLanguageSelector,
  FooterMenus,
} from "./FooterBottomSection";
export {
  FooterCenterSection,
  FooterColumnComponent,
  FooterPartners,
  TitleWithLink,
} from "./FooterCenterSection";
export {
  FooterAppDownload,
  FooterContact,
  FooterSocialMedia,
  FooterTopSection,
} from "./FooterTopSection";
