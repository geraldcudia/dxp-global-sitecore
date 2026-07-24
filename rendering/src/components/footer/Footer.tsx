"use client";

import React, { useMemo } from "react";
import { Text, Link, Image, useSitecore } from "@sitecore-content-sdk/nextjs";
import NextLink from "next/link";
import { Footer as FooterAtom } from "@mhadm/core";
import { FooterProps } from "./Footer.types";
import { DynamicIcon } from "../../mh-web-core/ui-kit/src/assets/icons/DynamicIcon";

// Unified static fallback data representing design requirements
const FALLBACKS = {
  appDownloadTitle: "DOWNLOAD OUR APP",
  appDownloadText:
    "Discover a whole new world of travel with the Minor Hotels App.",
  exploreTitle: "EXPLORE",
  connectTitle: "CONNECT",
  copyright: "© 2026 MINOR HOTELS. ALL RIGHTS RESERVED.",
  exploreLinks: [
    { text: "Destinations", href: "/destinations" },
    { text: "Dining", href: "/dining" },
    { text: "Explore", href: "/explore" },
    { text: "Our Brands", href: "/our-brands" },
    { text: "Offers", href: "/offers" },
    { text: "MINOR Discovery", href: "/minor-discovery" },
    { text: "Support", href: "/support" },
  ],
  connectLinks: [
    { text: "Facebook", href: "https://facebook.com" },
    { text: "YouTube", href: "https://youtube.com" },
    { text: "Instagram", href: "https://instagram.com" },
    { text: "X", href: "https://x.com" },
    { text: "TikTok", href: "https://tiktok.com" },
  ],
  legalLinks: {
    legalNotice: { href: "/legal-notice", text: "LEGAL NOTICE" },
    privacyPolicy: { href: "/privacy-policy", text: "PRIVACY POLICY" },
    cookiePolicy: { href: "/cookie-policy", text: "COOKIE POLICY" },
    termsAndConditions: {
      href: "/terms-and-conditions",
      text: "TERMS AND CONDITIONS",
    },
  },
};

export const Default = (props: FooterProps) => {
  // Defensive check against missing props object
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs">
        Footer structural properties missing.
      </div>
    );
  }

  const { fields, page } = props;
  const isEditing = page?.mode?.isEditing;

  // Extract variables with structure guards
  const companyLogoField = fields?.CompanyLogo;
  const companyLogoLinkField = fields?.CompanyLogoLink;
  const appDownloadTitleVal = fields?.AppDownloadTitle?.value || FALLBACKS.appDownloadTitle;
  const appDownloadTextVal = fields?.AppDownloadText?.value || FALLBACKS.appDownloadText;
  const copyrightTextVal = fields?.Copyright?.value || FALLBACKS.copyright;
  const exploreTitleVal = fields?.ExploreTitle?.value || FALLBACKS.exploreTitle;
  const connectTitleVal = fields?.ConnectTitle?.value || FALLBACKS.connectTitle;

  // Process explore links
  const exploreLinksList = useMemo(() => {
    const rawLinks = fields?.ExploreLinks || [];
    if (rawLinks.length > 0) {
      return rawLinks.map((item) => ({
        text: item.fields?.Link?.value?.text || "Explore Link",
        href: item.fields?.Link?.value?.href || "#",
      }));
    }
    return FALLBACKS.exploreLinks;
  }, [fields?.ExploreLinks]);

  // Process connect links
  const connectLinksList = useMemo(() => {
    const rawLinks = fields?.ConnectLinks || [];
    if (rawLinks.length > 0) {
      return rawLinks.map((item) => ({
        text: item.fields?.Link?.value?.text || "Connect Link",
        href: item.fields?.Link?.value?.href || "#",
      }));
    }
    return FALLBACKS.connectLinks;
  }, [fields?.ConnectLinks]);

  // Buttons exact design-token layout styles
  const buttonStyleClass = "w-[120px] h-[40px] p-[6.5px_6px_6.5px_8px] flex flex-row justify-center items-start gap-[8px] rounded-[8px] border border-solid border-white/10 hover:opacity-85 transition-opacity shrink-0";

  // 1. NON-EDITING MODE: Delegate visual and structural rendering to our new high-fidelity <Footer /> atom
  if (!isEditing) {
    const logoNode = companyLogoField?.value?.src ? (
      <div className="max-h-12 max-w-[200px] overflow-hidden flex items-center justify-start">
        {companyLogoLinkField?.value?.href ? (
          <Link field={companyLogoLinkField}>
            <Image
              field={companyLogoField}
              className="max-h-12 w-auto object-contain"
            />
          </Link>
        ) : (
          <Image
            field={companyLogoField}
            className="max-h-12 w-auto object-contain"
          />
        )}
      </div>
    ) : null;

    const appStoreBtnNode = fields?.AppStoreLink?.value?.href ? (
      <Link
        field={fields.AppStoreLink}
        className={buttonStyleClass}
      >
        {fields?.AppStoreIcon?.value?.src ? (
          <Image
            field={fields.AppStoreIcon}
            className="h-full w-auto object-contain"
          />
        ) : (
          <DynamicIcon name="app-store" className="h-full w-auto object-contain" />
        )}
      </Link>
    ) : (
      <a
        href="#"
        className={buttonStyleClass}
        aria-label="Download on the App Store"
      >
        <DynamicIcon name="app-store" className="h-full w-auto object-contain" />
      </a>
    );

    const googlePlayBtnNode = fields?.GooglePlayLink?.value?.href ? (
      <Link
        field={fields.GooglePlayLink}
        className={buttonStyleClass}
      >
        {fields?.GooglePlayIcon?.value?.src ? (
          <Image
            field={fields.GooglePlayIcon}
            className="h-full w-auto object-contain"
          />
        ) : (
          <DynamicIcon name="play-store" className="h-full w-auto object-contain" />
        )}
      </Link>
    ) : (
      <a
        href="#"
        className={buttonStyleClass}
        aria-label="Get it on Google Play"
      >
        <DynamicIcon name="play-store" className="h-full w-auto object-contain" />
      </a>
    );

    const bottomLogoNode = fields?.BottomBrandLogo?.value?.src ? (
      <div className="max-h-6 flex items-center shrink-0">
        <Image
          field={fields.BottomBrandLogo}
          className="max-h-6 w-auto object-contain"
        />
      </div>
    ) : (
      <DynamicIcon name="gha-discovery" className="w-[150px] h-[24px] aspect-[25/4]" />
    );

    const legalLinksNode = (
      <>
        {fields?.LegalNotice?.value?.href ? (
          <Link
            field={fields.LegalNotice}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.legalNotice.href}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.legalNotice.text}
          </NextLink>
        )}

        {fields?.PrivacyPolicy?.value?.href ? (
          <Link
            field={fields.PrivacyPolicy}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.privacyPolicy.href}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.privacyPolicy.text}
          </NextLink>
        )}

        {fields?.CookiePolicy?.value?.href ? (
          <Link
            field={fields.CookiePolicy}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.cookiePolicy.href}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.cookiePolicy.text}
          </NextLink>
        )}

        {fields?.TermsAndCondition?.value?.href ? (
          <Link
            field={fields.TermsAndCondition}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.termsAndConditions.href}
            className="text-white/60 hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.termsAndConditions.text}
          </NextLink>
        )}
      </>
    );

    return (
      <FooterAtom
        companyLogo={logoNode}
        appDownloadTitle={appDownloadTitleVal}
        appDownloadText={appDownloadTextVal}
        appStoreButton={appStoreBtnNode}
        googlePlayButton={googlePlayBtnNode}
        exploreTitle={exploreTitleVal}
        exploreLinks={exploreLinksList}
        connectTitle={connectTitleVal}
        connectLinks={connectLinksList}
        bottomBrandLogo={bottomLogoNode}
        legalLinks={legalLinksNode}
        copyrightText={copyrightTextVal}
      />
    );
  }

  // 2. EXPERIENCE EDITOR (EDITING) MODE: Render Sitecore editable blocks inline for authors
  return (
    <footer className="w-full bg-[#13213c] text-white p-[32px_16px] md:p-[48px] flex flex-col gap-[32px] md:gap-[48px] font-sans transition-colors duration-200">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row items-stretch justify-between gap-[32px] md:gap-[12px]">
        {/* Column 1 */}
        <div className="flex flex-col justify-between h-auto md:min-h-[338px] w-full max-w-[666px] gap-8 md:gap-0 items-start">
          <div className="border border-dashed border-gray-700 p-2 rounded bg-gray-900/40 w-full text-left">
            <p className="text-[10px] text-gray-400 mb-1">Company Logo (Edit):</p>
            <Image field={fields?.CompanyLogo} className="max-h-12 w-auto object-contain" />
          </div>

          <div className="flex flex-col items-start w-full gap-[12px] md:gap-[16px]">
            <div className="flex flex-col items-start gap-[8px] md:gap-[12px] w-full">
              <div className="border border-dashed border-gray-700 p-1 w-full text-left bg-gray-900/5">
                <Text field={fields?.AppDownloadTitle} className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase text-left w-full" />
              </div>
              <div className="border border-dashed border-gray-700 p-1 w-full text-left bg-gray-900/5">
                <Text field={fields?.AppDownloadText} className="font-sans text-[14px] leading-[20px] font-normal text-white/80 text-left max-w-[280px]" />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 p-2.5 border border-dashed border-gray-700 rounded bg-gray-900/40 w-full">
              <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">Store Badges (Edit):</p>
              <div className="flex gap-4">
                <div className="flex flex-col items-start bg-gray-900/60 p-2 rounded flex-1">
                  <span className="text-[8px] text-gray-500 uppercase font-bold mb-1">App Store:</span>
                  <Link field={fields?.AppStoreLink} className="text-[9px] text-blue-400 underline mb-1" />
                  <Image field={fields?.AppStoreIcon} className="h-10 w-auto object-contain" />
                </div>
                <div className="flex flex-col items-start bg-gray-900/60 p-2 rounded flex-1">
                  <span className="text-[8px] text-gray-500 uppercase font-bold mb-1">Google Play:</span>
                  <Link field={fields?.GooglePlayLink} className="text-[9px] text-blue-400 underline mb-1" />
                  <Image field={fields?.GooglePlayIcon} className="h-10 w-auto object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="w-full max-w-[327px] flex flex-col items-start justify-start text-left py-2 md:py-6 gap-[16px] md:gap-[24px]">
          <div className="border border-dashed border-gray-700 p-1 w-full text-left bg-gray-900/5">
            <Text field={fields?.ExploreTitle} className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase" />
          </div>
          <ul className="flex flex-col w-full gap-[16px] md:gap-[24px]">
            {fields?.ExploreLinks?.map((item, idx) => (
              <li key={item.id || idx} className="border border-dashed border-gray-700/60 p-1 rounded w-full">
                <Link field={item.fields?.Link} className="font-sans text-[16px] leading-[24px] font-medium text-white/80 hover:text-white hover:underline" />
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 */}
        <div className="w-full max-w-[327px] flex flex-col items-start justify-start text-left py-2 md:py-6 gap-[16px] md:gap-[24px]">
          <div className="border border-dashed border-gray-700 p-1 w-full text-left bg-gray-900/5">
            <Text field={fields?.ConnectTitle} className="font-sans text-[16px] font-medium tracking-[1.6px] text-white uppercase" />
          </div>
          <ul className="flex flex-col w-full gap-[16px] md:gap-[24px]">
            {fields?.ConnectLinks?.map((item, idx) => (
              <li key={item.id || idx} className="border border-dashed border-gray-700/60 p-1 rounded w-full">
                <Link field={item.fields?.Link} className="font-sans text-[16px] leading-[24px] font-medium text-white/80 hover:text-white hover:underline" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full max-w-[1440px] mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-[24px] md:gap-[32px]">
        <div className="border border-dashed border-gray-700 p-1 rounded bg-gray-900/40 inline-flex items-center text-left order-1">
          <span className="text-[9px] text-gray-400 mr-2">Bottom Brand Logo (Edit):</span>
          <Image field={fields?.BottomBrandLogo} className="max-h-6 w-auto object-contain" />
        </div>

        <div className="flex flex-wrap justify-center items-center gap-[12px] md:gap-[16px] order-2 p-1.5 border border-dashed border-gray-700 rounded bg-gray-900/20">
          <Link field={fields?.LegalNotice} className="hover:text-white uppercase transition-colors text-[12px] leading-[18px] font-normal" />
          <Link field={fields?.PrivacyPolicy} className="hover:text-white uppercase transition-colors text-[12px] leading-[18px] font-normal" />
          <Link field={fields?.CookiePolicy} className="hover:text-white uppercase transition-colors text-[12px] leading-[18px] font-normal" />
          <Link field={fields?.TermsAndCondition} className="hover:text-white uppercase transition-colors text-[12px] leading-[18px] font-normal" />
        </div>

        <div className="border border-dashed border-gray-700 p-1 w-full max-w-[280px] text-right bg-gray-900/5 order-3">
          <span className="text-[10px] text-gray-500 block mb-0.5">Copyright (Edit):</span>
          <Text field={fields?.Copyright} className="font-sans text-[12px] leading-[18px] font-normal text-white/60 uppercase" />
        </div>
      </div>
    </footer>
  );
};
