"use client";

import React, { useMemo } from "react";
import { Link, Image } from "@sitecore-content-sdk/nextjs";
import NextLink from "next/link";
import { FooterAtom } from "@mhadm/core";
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
  const { fields, page } = props ?? {};
  const isEditing = page?.mode?.isEditing;

  // Extract variables with structure guards
  const companyLogoField = fields?.CompanyLogo;
  const companyLogoLinkField = fields?.CompanyLogoLink;
  const appDownloadTitleVal =
    fields?.AppDownloadTitle?.value || FALLBACKS.appDownloadTitle;
  const appDownloadTextVal =
    fields?.AppDownloadText?.value || FALLBACKS.appDownloadText;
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
    ) : (
      <DynamicIcon name="minor-icon" className="h-12 w-auto" />
    );
    const appStoreBtnNode = fields?.AppStoreLink?.value?.href ? (
      <Link
        field={fields.AppStoreLink}
        className="w-[120px] h-[40px] shrink-0 cursor-pointer"
      >
        {fields?.AppStoreIcon?.value?.src ? (
          <Image
            field={fields.AppStoreIcon}
            className="w-full h-full object-contain"
          />
        ) : (
          <DynamicIcon name="app-store" className="w-full h-full" />
        )}
      </Link>
    ) : (
      <NextLink href="#" className="w-[120px] h-[40px] shrink-0 cursor-pointer">
        <DynamicIcon name="app-store" className="w-full h-full" />
      </NextLink>
    );

    const googlePlayBtnNode = fields?.GooglePlayLink?.value?.href ? (
      <Link
        field={fields.GooglePlayLink}
        className="w-[120px] h-[40px] shrink-0 cursor-pointer"
      >
        {fields?.GooglePlayIcon?.value?.src ? (
          <Image
            field={fields.GooglePlayIcon}
            className="w-full h-full object-contain"
          />
        ) : (
          <DynamicIcon name="play-store" className="w-full h-full" />
        )}
      </Link>
    ) : (
      <NextLink href="#" className="w-[120px] h-[40px] shrink-0 cursor-pointer">
        <DynamicIcon name="play-store" className="w-full h-full" />
      </NextLink>
    );
    const bottomLogoNode = fields?.BottomBrandLogo?.value?.src ? (
      <div className="max-h-6 flex items-center shrink-0">
        <Image
          field={fields.BottomBrandLogo}
          className="max-h-6 w-auto object-contain"
        />
      </div>
    ) : (
      <DynamicIcon
        name="gha-discovery"
        className="w-[150px] h-[24px] shrink-0"
      />
    );

    const legalLinksNode = (
      <>
        {fields?.LegalNotice?.value?.href ? (
          <Link
            field={fields.LegalNotice}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.legalNotice.href}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.legalNotice.text}
          </NextLink>
        )}

        {fields?.PrivacyPolicy?.value?.href ? (
          <Link
            field={fields.PrivacyPolicy}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.privacyPolicy.href}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.privacyPolicy.text}
          </NextLink>
        )}

        {fields?.CookiePolicy?.value?.href ? (
          <Link
            field={fields.CookiePolicy}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.cookiePolicy.href}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          >
            {FALLBACKS.legalLinks.cookiePolicy.text}
          </NextLink>
        )}

        {fields?.TermsAndCondition?.value?.href ? (
          <Link
            field={fields.TermsAndCondition}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
          />
        ) : (
          <NextLink
            href={FALLBACKS.legalLinks.termsAndConditions.href}
            className="text-white hover:text-white uppercase transition-colors focus:outline-none focus:underline text-[12px] leading-[18px] font-normal"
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
};
