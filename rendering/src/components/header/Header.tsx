"use client";

import React, { useMemo, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Image,
  Link as SitecoreLink,
  useSitecore,
} from "@sitecore-content-sdk/nextjs";
import { Header as HeaderUIKit } from "@mhadm/core";
import { HeaderProps, LanguageItem } from "./Header.types";

// Fallback constants for ideal Content Authoring Experience (Pages/EE)
const FALLBACKS = {
  logoAlt: "Company Logo",
  myBookingText: "My Booking",
  loginText: "Login",
  globalNavText: "Global",
  languages: [
    {
      iso: { jsonValue: { value: "en" } },
      code: { jsonValue: { value: "en" } },
      name: "English",
      displayName: "EN",
    },
  ] as LanguageItem[],
};

const DEFAULT_LEFT_NAV_ITEMS = [
  { label: "Destination", href: "/destination", icon: "marker-pin-01" },
  { label: "Dining", href: "/dining", icon: "restaurant" },
  { label: "Explore", href: "/explore", icon: "map" },
  { label: "Our brands", href: "/brands", icon: "minor-icon" },
  { label: "Offers", href: "/offers", icon: "gift" },
  { label: "MINOR DISCOVERY", href: "/minor-discovery", icon: "minor-discovery" },
];

const getFallbackIconAndHref = (label: string) => {
  const normalized = label.toLowerCase();
  if (normalized.includes("destination")) {
    return { icon: "marker-pin-01", href: "/destination" };
  }
  if (normalized.includes("din")) { // handles dinning and dining
    return { icon: "restaurant", href: "/dining" };
  }
  if (normalized.includes("explore")) {
    return { icon: "map", href: "/explore" };
  }
  if (normalized.includes("brand") || normalized.includes("our brands")) {
    return { icon: "minor-icon", href: "/brands" };
  }
  if (normalized.includes("offer")) {
    return { icon: "gift", href: "/offers" };
  }
  if (normalized.includes("discovery") || normalized.includes("minor discovery")) {
    return { icon: "minor-discovery", href: "/minor-discovery" };
  }
  return { icon: "marker-pin-01", href: "#" }; // default fallback
};

const HeaderContent = (props: HeaderProps) => {
  const { page } = useSitecore();
  const isEditing = page?.mode?.isEditing;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentLocale = useLocale();
  const isPreview = props.page.mode.isPreview;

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
  const myBookingLinkField = headerFields?.myBookingLink?.jsonValue;
  const loginLinkField = headerFields?.loginLink?.jsonValue;

  const myBookingText =
    myBookingLinkField?.value?.text || FALLBACKS.myBookingText;
  const loginText = loginLinkField?.value?.text || FALLBACKS.loginText;
  const globalNavText =
    headerFields?.globalNavLink?.jsonValue?.value?.text ||
    FALLBACKS.globalNavText;
  const globalNavLinkUrl =
    headerFields?.globalNavLink?.jsonValue?.value?.href || "";

  const languages = headerFields?.languageSelector?.targetItems?.length
    ? headerFields.languageSelector.targetItems
    : FALLBACKS.languages;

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

  const leftNavItems = useMemo(() => {
    const results = headerFields?.children?.results;
    if (!results || results.length === 0) {
      return DEFAULT_LEFT_NAV_ITEMS;
    }
    return results.map((item) => {
      const linkValue = item.link?.jsonValue?.value;
      const rawLabel = linkValue?.text || linkValue?.title || "";
      const rawHref = linkValue?.href;
      const rawIconUrl = item.icon?.jsonValue?.value?.src || "";

      const fallback = getFallbackIconAndHref(rawLabel);

      return {
        label: rawLabel || fallback.icon.toUpperCase(),
        href: rawHref || fallback.href,
        icon: rawIconUrl ? undefined : fallback.icon,
        iconUrl: rawIconUrl || undefined,
      };
    });
  }, [headerFields?.children?.results]);

  const logoNode =
    companyLogoField?.value?.src || isEditing ? (
      <Image
        field={companyLogoField}
        className="h-full w-full object-contain"
        alt={FALLBACKS.logoAlt}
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
        languages={formattedLanguages}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        myBookingText={myBookingText}
        loginText={loginText}
        myBookingLink={myBookingLinkNode}
        loginLink={loginLinkNode}
        globalText={globalNavText}
        globalNavLink={globalNavLinkUrl}
        leftNavItems={leftNavItems}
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
