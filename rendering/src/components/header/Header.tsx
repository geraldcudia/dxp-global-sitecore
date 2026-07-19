"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Image,
  Link as SitecoreLink,
  useSitecore,
} from "@sitecore-content-sdk/nextjs";
import {
  Header as HeaderUIKit,
  HeaderProps as HeaderUIKitProps,
} from "@mhadm/core";
import { HeaderProps, LanguageItem, CurrencyItem } from "./Header.types";

// Fallback constants for ideal Content Authoring Experience (Pages/EE)
const FALLBACKS = {
  logoAlt: "Company Logo",
  supportText: "Support",
  myBookingText: "My Booking",
  loginText: "Login",
  languages: [
    {
      iso: { jsonValue: { value: "en" } },
      code: { jsonValue: { value: "en" } },
      name: "English",
      displayName: "EN",
    },
  ] as LanguageItem[],
  currencies: [
    {
      currencyCode: { jsonValue: { value: "USD" } },
      name: "US Dollar",
      displayName: "USD",
    },
  ] as CurrencyItem[],
};

const HeaderContent = (props: HeaderProps) => {
  const { page } = useSitecore();
  const isEditing = page?.mode?.isEditing;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentLocale = useLocale();
  const isPreview = props.page.mode.isPreview;

  // Local state for context selectors
  const [selectedCurrencyIndex, setSelectedCurrencyIndex] = useState(0);

  // Extract params safely
  const {
    Size = "big",
    FullWidth = "1",
    CSSStyles = "",
    Theme = "dark",
    Position = "block",
  } = props.params || {};
  const isFullWidth = FullWidth === "1" || FullWidth?.toLowerCase() === "true";

  // Guard Fields with local fallbacks safely
  const headerFields = props.fields?.data?.datasource || {};
  const companyLogo = headerFields?.companyLogo;
  const companyLogoField = companyLogo?.jsonValue;
  const supportLink = headerFields?.supportLink;
  const supportLinkField = supportLink?.jsonValue;
  const myBookingLinkField = headerFields?.myBookingLink?.jsonValue;
  const loginLinkField = headerFields?.loginLink?.jsonValue;

  const myBookingText =
    myBookingLinkField?.value?.text || FALLBACKS.myBookingText;
  const loginText = loginLinkField?.value?.text || FALLBACKS.loginText;

  const languages = headerFields?.languageSelector?.targetItems?.length
    ? headerFields.languageSelector.targetItems
    : FALLBACKS.languages;
  const currencies = headerFields?.currencySelector?.targetItems?.length
    ? headerFields.currencySelector.targetItems
    : FALLBACKS.currencies;
  const navItems = headerFields?.children?.results?.length
    ? headerFields.children.results
    : [];

  const themeVal = (Theme?.toLowerCase() === "light" ? "light" : "dark") as
    | "light"
    | "dark";
  const sizeVal = (Size?.toLowerCase() === "small" ? "small" : "big") as
    | "big"
    | "small";
  const positionLower = Position?.toLowerCase();
  const positionVal = (
    positionLower === "sticky"
      ? "sticky"
      : positionLower === "overlay"
        ? "overlay"
        : "block"
  ) as "block" | "overlay" | "sticky";

  // Memoize formatted arrays to prevent re-creation and unstable references
  const formattedLanguages = useMemo(() => {
    return languages.map((lang) => ({
      label: lang.displayName || lang.name || "EN",
      value: String(lang.iso?.jsonValue?.value),
    }));
  }, [languages]);

  const supportedLanguages = formattedLanguages.map((l) =>
    l.value.toLowerCase(),
  );

  const langParam = isPreview ? searchParams.get("sc_lang") : currentLocale;
  const currentLanguage = supportedLanguages.includes(
    langParam?.toLowerCase() ?? "",
  )
    ? langParam!
    : "en";

  const formattedCurrencies = useMemo(() => {
    return currencies.map((curr) => ({
      label:
        curr.currencyCode?.jsonValue?.value || curr.displayName || curr.name,
      value: String(
        curr.currencyCode?.jsonValue?.value || curr.displayName || curr.name,
      ),
    }));
  }, [currencies]);

  const activeCurrency =
    formattedCurrencies[selectedCurrencyIndex] || formattedCurrencies[0];

  const handleLanguageChange = (newLocale: string) => {
    if (!pathname) return;

    if (isPreview) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("sc_lang", newLocale);
      params.delete("sc_version");
      router.push(`${pathname}?${params.toString()}`);

      return;
    }

    // Split the path segments
    const segments = pathname.split("/");

    // In a typical /[locale]/ routing structure:
    // segments[0] is empty ""
    // segments[1] is the current locale (e.g., "en" or "ja")
    segments[1] = newLocale;

    // Reconstruct the new localized path
    const newPath = segments.join("/");

    // Perform the transition via App Router
    router.push(newPath);
  };

  const handleCurrencyChange = (currVal: string) => {
    const idx = formattedCurrencies.findIndex((c) => c.value === currVal);
    if (idx !== -1) {
      setSelectedCurrencyIndex(idx);
    }
  };

  const logoNode =
    companyLogoField?.value?.src || isEditing ? (
      <Image
        field={companyLogoField}
        className="h-full w-full object-contain"
        fallbackTarget={{ alt: FALLBACKS.logoAlt }}
      />
    ) : (
      <span className="text-xl font-bold tracking-widest text-white">
        MINOR HOTELS
      </span>
    );

  const linkBaseClass = `normal-case transition-colors duration-200 ${
    themeVal === "light"
      ? "text-[#0e1934]/90 hover:text-[#0e1934]"
      : "text-white/90 hover:text-white"
  }`;

  const supportLinkNode =
    supportLinkField?.value?.href || isEditing ? (
      <SitecoreLink field={supportLinkField} className={`${linkBaseClass} `} />
    ) : (
      <a href="#support" className={`${linkBaseClass} `}>
        {FALLBACKS.supportText}
      </a>
    );

  const myBookingLinkNode =
    myBookingLinkField?.value?.href || isEditing ? (
      <SitecoreLink
        field={myBookingLinkField}
        className={`${linkBaseClass} p-[8px] font-semibold text-[16px] tracking-[1.5px]`}
      />
    ) : null;

  const loginLinkNode =
    loginLinkField?.value?.href || isEditing ? (
      <SitecoreLink
        field={loginLinkField}
        className={`${linkBaseClass} font-semibold text-[16px] tracking-[1.5px]`}
      />
    ) : null;

  const formattedNavItems = navItems
    .map((item) => {
      if (!item?.link?.jsonValue) return null;
      return {
        label: (
          <SitecoreLink
            field={item.link.jsonValue}
            className={`${linkBaseClass} block w-full h-full`}
          />
        ),
        customRender: true,
      };
    })
    .filter(Boolean);

  return (
    <div
      className={CSSStyles}
      data-rendering-size={Size}
      data-full-width={isFullWidth}
    >
      <HeaderUIKit
        theme={themeVal}
        position={positionVal}
        size={sizeVal}
        logo={logoNode}
        supportLink={supportLinkNode}
        languages={formattedLanguages}
        currentLanguage={currentLanguage}
        currencies={formattedCurrencies}
        currentCurrency={activeCurrency?.value}
        navItems={formattedNavItems as HeaderUIKitProps["navItems"]}
        onLanguageChange={handleLanguageChange}
        onCurrencyChange={handleCurrencyChange}
        myBookingText={myBookingText}
        loginText={loginText}
        myBookingLink={myBookingLinkNode}
        loginLink={loginLinkNode}
      />
    </div>
  );
};

export const Default = (props: HeaderProps) => {
  const { Theme = "dark" } = props.params || {};
  const isLight = Theme?.toLowerCase() === "light";
  const bgClass = isLight
    ? "bg-white border-b border-[#0e1934]/10"
    : "bg-[#0e1934]";

  return (
    <Suspense fallback={<div className={`h-[80px] w-full ${bgClass}`} />}>
      <HeaderContent {...props} />
    </Suspense>
  );
};
