import React from "react";
import { Text, Link, Image } from "@sitecore-content-sdk/nextjs";
import NextLink from "next/link";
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
  if (!props)
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs">
        Footer structural properties missing.
      </div>
    );

  const { fields, page } = props;
  const isEditing = page?.mode?.isEditing;

  return (
    <footer className="w-full bg-base-brand text-white pt-16 pb-8 px-6 md:px-12 border-t border-gray-800/60 font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        {/* Top Section: Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12">
          {/* Column 1: Brand Logo & App Download (Span 5 on desktop) */}
          <div className="md:col-span-5 flex flex-col items-start">
            {/* Logo: MINOR INTERNATIONAL (with Sitecore Image support) */}
            <div className="mb-10">
              {isEditing ? (
                <div className="border border-dashed border-gray-700 p-2 rounded bg-gray-900/40">
                  <p className="text-[10px] text-gray-400 mb-1">
                    Company Logo (Editable Image):
                  </p>
                  <Image
                    field={fields?.CompanyLogo}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
              ) : fields?.CompanyLogo?.value?.src ? (
                <div className="max-h-12 max-w-[200px] overflow-hidden">
                  {fields?.CompanyLogoLink?.value?.href ? (
                    <Link field={fields.CompanyLogoLink}>
                      <Image
                        field={fields.CompanyLogo}
                        className="max-h-12 w-auto object-contain"
                      />
                    </Link>
                  ) : (
                    <Image
                      field={fields.CompanyLogo}
                      className="max-h-12 w-auto object-contain"
                    />
                  )}
                </div>
              ) : (
                <div className="flex flex-col text-white select-none">
                  <span className="font-serif text-[28px] font-extrabold tracking-[0.08em] leading-none">
                    MINOR
                  </span>
                  <span className="text-[10px] tracking-[0.34em] font-sans font-semibold text-gray-300 leading-none mt-1.5">
                    INTERNATIONAL
                  </span>
                </div>
              )}
            </div>

            {/* Title: DOWNLOAD OUR APP */}
            <h4 className="text-xs font-bold tracking-[0.15em] text-white uppercase mb-2.5">
              {fields?.AppDownloadTitle ? (
                <Text field={fields.AppDownloadTitle} />
              ) : (
                FALLBACKS.appDownloadTitle
              )}
            </h4>

            {/* Subtext */}
            <div className="text-xs md:text-sm text-gray-300/80 leading-relaxed mb-5 max-w-[280px]">
              {fields?.AppDownloadText ? (
                <Text field={fields.AppDownloadText} />
              ) : (
                FALLBACKS.appDownloadText
              )}
            </div>

            {/* Badge buttons wrapping Sitecore Links & Images for inline URL / Image editing */}
            <div className="flex flex-row gap-3 w-full">
              {isEditing ? (
                <div className="flex flex-col gap-2.5 p-2.5 border border-dashed border-gray-700 rounded bg-gray-900/40 w-full max-w-[340px]">
                  <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">
                    Store Controls (Editable):
                  </p>
                  <div className="flex gap-4">
                    <div className="flex flex-col items-start bg-gray-900/60 p-2 rounded flex-1">
                      <span className="text-[8px] text-gray-500 uppercase font-bold mb-1">
                        App Store
                      </span>
                      <Link
                        field={fields.AppStoreLink}
                        className="text-[9px] text-blue-400 underline mb-2 font-medium"
                      >
                        Link Destination
                      </Link>
                      <Image
                        field={fields.AppStoreIcon}
                        className="h-10 w-auto object-contain max-w-full"
                      />
                    </div>
                    <div className="flex flex-col items-start bg-gray-900/60 p-2 rounded flex-1">
                      <span className="text-[8px] text-gray-500 uppercase font-bold mb-1">
                        Google Play
                      </span>
                      <Link
                        field={fields.GooglePlayLink}
                        className="text-[9px] text-blue-400 underline mb-2 font-medium"
                      >
                        Link Destination
                      </Link>
                      <Image
                        field={fields.GooglePlayIcon}
                        className="h-10 w-auto object-contain max-w-full"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-row gap-3">
                  {/* App Store badge */}
                  {fields?.AppStoreLink?.value?.href ? (
                    <Link
                      field={fields.AppStoreLink}
                      className="hover:opacity-85 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded-md inline-block"
                    >
                      {fields?.AppStoreIcon?.value?.src ? (
                        <Image
                          field={fields.AppStoreIcon}
                          className="h-10 w-auto object-contain"
                        />
                      ) : (
                        <DynamicIcon name="apple" className="h-10 w-auto" />
                      )}
                    </Link>
                  ) : (
                    <a
                      href="#"
                      className="hover:opacity-85 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded-md"
                      aria-label="Download on the App Store"
                    >
                      {fields?.AppStoreIcon?.value?.src ? (
                        <Image
                          field={fields.AppStoreIcon}
                          className="h-10 w-auto object-contain"
                        />
                      ) : (
                        <DynamicIcon name="apple" className="h-10 w-auto" />
                      )}
                    </a>
                  )}

                  {/* Google Play badge */}
                  {fields?.GooglePlayLink?.value?.href ? (
                    <Link
                      field={fields.GooglePlayLink}
                      className="hover:opacity-85 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded-md inline-block"
                    >
                      {fields?.GooglePlayIcon?.value?.src ? (
                        <Image
                          field={fields.GooglePlayIcon}
                          className="h-10 w-auto object-contain"
                        />
                      ) : (
                        <DynamicIcon
                          name="google-play"
                          className="h-10 w-auto"
                        />
                      )}
                    </Link>
                  ) : (
                    <a
                      href="#"
                      className="hover:opacity-85 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded-md"
                      aria-label="Get it on Google Play"
                    >
                      {fields?.GooglePlayIcon?.value?.src ? (
                        <Image
                          field={fields.GooglePlayIcon}
                          className="h-10 w-auto object-contain"
                        />
                      ) : (
                        <DynamicIcon
                          name="google-play"
                          className="h-10 w-auto"
                        />
                      )}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Column 2: EXPLORE (Span 3 on desktop, offset by 1 for ideal placement) */}
          <div className="md:col-span-3 md:col-start-7 flex flex-col">
            <h4 className="text-xs font-bold tracking-[0.15em] text-white uppercase mb-4">
              {fields?.ExploreTitle ? (
                <Text field={fields.ExploreTitle} />
              ) : (
                FALLBACKS.exploreTitle
              )}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs md:text-sm">
              {fields?.ExploreLinks && fields.ExploreLinks.length > 0
                ? fields.ExploreLinks.map((item, idx) => (
                    <li key={item.id || idx}>
                      <Link
                        field={item.fields?.Link}
                        className="text-gray-300 hover:text-white transition-colors duration-150 focus:outline-none focus:underline"
                      />
                    </li>
                  ))
                : FALLBACKS.exploreLinks.map((link, idx) => (
                    <li key={idx}>
                      <NextLink
                        href={link.href}
                        className="text-gray-300 hover:text-white transition-colors duration-150 focus:outline-none focus:underline"
                      >
                        {link.text}
                      </NextLink>
                    </li>
                  ))}
            </ul>
          </div>

          {/* Column 3: CONNECT (Span 3 on desktop) */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-xs font-bold tracking-[0.15em] text-white uppercase mb-4">
              {fields?.ConnectTitle ? (
                <Text field={fields.ConnectTitle} />
              ) : (
                FALLBACKS.connectTitle
              )}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs md:text-sm">
              {fields?.ConnectLinks && fields.ConnectLinks.length > 0
                ? fields.ConnectLinks.map((item, idx) => (
                    <li key={item.id || idx}>
                      <Link
                        field={item.fields?.Link}
                        className="text-gray-300 hover:text-white transition-colors duration-150 focus:outline-none focus:underline"
                      />
                    </li>
                  ))
                : FALLBACKS.connectLinks.map((link, idx) => (
                    <li key={idx}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-white transition-colors duration-150 focus:outline-none focus:underline"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
            </ul>
          </div>
        </div>

        {/* Horizontal Divider Line */}
        <div className="border-t border-gray-800/80 my-6"></div>

        {/* Bottom Section: GHA Logo, Legal Links, and Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
          {/* Bottom Left: GHA DISCOVERY Logo (with Sitecore Image support) */}
          <div className="flex items-center text-white select-none order-1">
            {isEditing ? (
              <div className="border border-dashed border-gray-700 p-1.5 rounded bg-gray-900/40 inline-flex items-center">
                <span className="text-[9px] text-gray-400 mr-2">
                  GHA Logo (Editable):
                </span>
                <Image
                  field={fields?.BottomBrandLogo}
                  className="max-h-6 w-auto object-contain"
                />
              </div>
            ) : fields?.BottomBrandLogo?.value?.src ? (
              <div className="max-h-6">
                <Image
                  field={fields.BottomBrandLogo}
                  className="max-h-6 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="flex items-center text-white select-none">
                <span className="font-serif text-[10px] italic font-semibold mr-1">
                  GHA
                </span>
                <span className="font-serif text-[16px] tracking-[0.22em] font-normal">
                  DISCOVERY
                </span>
              </div>
            )}
          </div>

          {/* Bottom Middle: Legal / Policy Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2.5 text-[10px] tracking-[0.1em] font-semibold text-gray-400 order-2">
            {fields?.LegalNotice?.value?.href || isEditing ? (
              <Link
                field={fields.LegalNotice}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              />
            ) : (
              <NextLink
                href={FALLBACKS.legalLinks.legalNotice.href}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              >
                {FALLBACKS.legalLinks.legalNotice.text}
              </NextLink>
            )}

            {fields?.PrivacyPolicy?.value?.href || isEditing ? (
              <Link
                field={fields.PrivacyPolicy}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              />
            ) : (
              <NextLink
                href={FALLBACKS.legalLinks.privacyPolicy.href}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              >
                {FALLBACKS.legalLinks.privacyPolicy.text}
              </NextLink>
            )}

            {fields?.CookiePolicy?.value?.href || isEditing ? (
              <Link
                field={fields.CookiePolicy}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              />
            ) : (
              <NextLink
                href={FALLBACKS.legalLinks.cookiePolicy.href}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              >
                {FALLBACKS.legalLinks.cookiePolicy.text}
              </NextLink>
            )}

            {fields?.TermsAndCondition?.value?.href || isEditing ? (
              <Link
                field={fields.TermsAndCondition}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              />
            ) : (
              <NextLink
                href={FALLBACKS.legalLinks.termsAndConditions.href}
                className="hover:text-white uppercase transition-colors focus:outline-none focus:underline"
              >
                {FALLBACKS.legalLinks.termsAndConditions.text}
              </NextLink>
            )}
          </div>

          {/* Bottom Right: Copyright Statement */}
          <div className="text-[10px] tracking-[0.08em] font-semibold text-gray-400 text-center md:text-right uppercase order-3">
            {fields?.Copyright ? (
              <Text field={fields.Copyright} />
            ) : (
              FALLBACKS.copyright
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
