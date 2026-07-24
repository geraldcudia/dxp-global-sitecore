"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { cn } from "../../lib/utils";
import { DynamicIcon } from "../../assets/icons/DynamicIcon";

export interface HeaderProps {
  /** Theme for the header: light uses dark text on white bg, dark uses white text on dark bg */
  theme?: "light" | "dark";
  /** Size variant: big (140px on desktop with sub-navigation) or small (80px desktop compact) */
  size?: "big" | "small";
  /** Positioning mode: 'block' (standard layout flow taking space), 'overlay' (absolute top overlay), or 'sticky' (sticky top navigation) */
  position?: "block" | "overlay" | "sticky";
  /** Auth state */
  isLoggedIn?: boolean;
  /** Logged-in user's full name or display name */
  username?: string;
  /** Member tier letter (e.g., 'S' for Silver, 'G' for Gold, 'P' for Platinum, 'T' for Titanium) */
  memberTier?: string;
  /** Current discovery dollar or member balance */
  /** Current discovery dollar or member balance */
  memberBalance?: string;
  /** Available languages */
  languages?: { label: React.ReactNode; value: string }[];
  /** Selected language value */
  currentLanguage?: string;
  /** Available currencies */
  currencies?: { label: React.ReactNode; value: string }[];
  /** Selected currency value */
  currentCurrency?: string;
  /** Link configuration for support */
  supportLink?: { label: string; href: string } | React.ReactNode;
  /** Optional custom logo element */
  logo?: React.ReactNode;
  /** Navigation links for the secondary (sub-navigation) bar. Only shown if passed. */
  navItems?: {
    label: React.ReactNode;
    href?: string;
    /** If true, the item is rendered as-is without being wrapped in an <a> or <Link> tag */
    customRender?: boolean;
  }[];
  /** Callback when language changes */
  onLanguageChange?: (lang: string) => void;
  /** Callback when currency changes */
  onCurrencyChange?: (curr: string) => void;
  /** Callback when login is clicked */
  onLogin?: () => void;
  /** Callback when logout is clicked */
  onLogout?: () => void;
  /** Callback when bookings is clicked */
  onBookingsClick?: () => void;
  /** Additional CSS classes */
  className?: string;
  /** Text for "My Booking" or "My Bookings" button/link */
  myBookingText?: string;
  /** Text for login button/link */
  loginText?: string;
  /** Custom rendered link/node for "My Booking" */
  myBookingLink?: React.ReactNode;
  /** Custom rendered link/node for "Login" */
  loginLink?: React.ReactNode;
}
export function Header({
  theme = "light",
  size = "big",
  position = "block",
  isLoggedIn = false,
  username = "",
  memberTier = "",
  memberBalance = "",
  languages = [],
  currentLanguage = "en",
  currencies = [],
  currentCurrency = "USD",
  supportLink = { label: "Support", href: "#support" },
  logo,
  navItems,
  onLanguageChange,
  onCurrencyChange,
  onLogin,
  onLogout,
  onBookingsClick,
  className,
  myBookingText = "My Bookings",
  loginText = "Login",
  myBookingLink,
  loginLink,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const currRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
      if (currRef.current && !currRef.current.contains(event.target as Node)) {
        setIsCurrencyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeLang =
    languages.find((l) => l.value === currentLanguage) || languages[0];
  const activeCurr =
    currencies.find((c) => c.value === currentCurrency) || currencies[0];

  const handleLanguageSelect = (lang: string) => {
    if (onLanguageChange) onLanguageChange(lang);
    setIsLanguageOpen(false);
  };

  const handleCurrencySelect = (curr: string) => {
    if (onCurrencyChange) onCurrencyChange(curr);
    setIsCurrencyOpen(false);
  };

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Theme-based class mapping
  const isLight = theme === "light";
  const bgClass = isLight ? "bg-white" : "bg-transparent";
  const textClass = isLight
    ? "text-text-on-light-strong hover:text-text-on-light-strong"
    : "text-white hover:text-white";
  const separatorClass = isLight ? "bg-base-brand/15" : "bg-white/15";
  const dropdownBgClass = isLight
    ? "bg-white text-text-on-light-strong border border-[#0e1934]/10 shadow-lg"
    : "bg-base-brand text-white border border-white/10 shadow-lg";
  const hoverBgClass = isLight ? "hover:bg-base-brand/5" : "hover:bg-white/5";

  const hasNav = navItems && navItems.length > 0;

  return (
    <>
      <header
        data-slot="header"
        className={cn(
          position === "overlay"
            ? "absolute left-0 top-0"
            : position === "sticky"
              ? "fixed left-0 right-0 top-0"
              : "relative",
          "w-full font-sans transition-all duration-200 z-50 h-auto",
          mobileMenuOpen
            ? "fixed top-0 left-0 right-0 bg-base-brand border-b border-white/10"
            : bgClass,
          mobileMenuOpen ? "text-white" : "", // keep existing text rules or dynamic styling
          className,
        )}
      >
        {/* Mobile Top Row (Only visible on mobile/tablet below md breakpoint) */}
        <div
          className={cn(
            "flex md:hidden items-center w-full py-2 px-4 relative",
            mobileMenuOpen ? "justify-end" : "justify-between",
          )}
        >
          {/* Mobile Logo */}
          <Link
            href="/"
            className={cn("block select-none", mobileMenuOpen && "hidden")}
            aria-label="Minor Hotels logo"
            onClick={() => setMobileMenuOpen(false)}
          >
            {logo ? (
              <div
                className={cn(
                  "h-12 w-28 transition-all duration-200",
                  mobileMenuOpen
                    ? "text-white"
                    : isLight
                      ? "text-text-on-light-strong"
                      : "text-white",
                )}
              >
                {logo}
              </div>
            ) : (
              <DynamicIcon
                name="minor-hotels-logo"
                className={cn(
                  "h-12 w-28 transition-all duration-200",
                  mobileMenuOpen
                    ? "text-white"
                    : isLight
                      ? "text-text-on-light-strong"
                      : "text-white",
                )}
              />
            )}
          </Link>

          {/* Hamburger Menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "content-stretch flex flex-col gap-[7px] items-end p-1 focus:outline-none relative group",
              mobileMenuOpen && "bg-white p-[14px]",
            )}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <DynamicIcon
                name="close"
                className="size-3 text-text-on-light-strong transition-all duration-200"
                aria-hidden
              />
            ) : (
              <DynamicIcon name="hamburger" className="size-[36px]" />
            )}
          </button>
        </div>

        {/* Desktop Top Row (Only visible on md breakpoint and up) */}
        <div
          className={cn(
            "hidden md:flex mx-auto px-[48px] py-[8px] items-center justify-between relative w-full text-md",
          )}
        >
          {/* Left Actions Column: Burger, Language, Currency (Desktop) */}
          <div className="flex-1 flex items-center gap-[24px]">
            {/* Stylized hamburger menu button for mobile/tablet */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex flex-col gap-[7px] items-start p-1 focus:outline-none relative group"
              aria-label="Toggle menu"
            >
              <div
                className={cn(
                  "h-[2px] w-[36px] transition-all duration-300",
                  isLight ? "bg-base-brand" : "bg-white",
                  mobileMenuOpen && "rotate-45 translate-y-[9px] w-[36px]",
                )}
              />
              <div
                className={cn(
                  "h-[2px] w-[22px] transition-all duration-300",
                  isLight ? "bg-base-brand" : "bg-white",
                  mobileMenuOpen && "opacity-0",
                )}
              />
              <div
                className={cn(
                  "h-[2px] w-[28px] transition-all duration-300",
                  isLight ? "bg-base-brand" : "bg-white",
                  mobileMenuOpen && "-rotate-45 -translate-y-[9px] w-[36px]",
                )}
              />
            </button>

            {/* Context selectors (Desktop only) */}
            <div className="hidden md:flex items-center gap-[24px] font-semibold tracking-[1px] text-[16px]">
              {/* Language Selector */}
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsLanguageOpen(!isLanguageOpen);
                    setIsCurrencyOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-center p-[16px] uppercase transition-colors font-semibold text-[16px] tracking-[1px] cursor-pointer leading-[normal] font-sans",
                    textClass,
                  )}
                  aria-label="Select language"
                >
                  <span>{activeLang?.label}</span>
                </button>
                {isLanguageOpen && (
                  <div
                    className={cn(
                      "absolute left-0 top-full mt-2 min-w-[120px] rounded z-50 overflow-hidden",
                      dropdownBgClass,
                    )}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.value}
                        type="button"
                        onClick={() => handleLanguageSelect(lang.value)}
                        className={cn(
                          "block w-full px-4 py-2 text-left font-medium transition-colors uppercase tracking-[1px]",
                          hoverBgClass,
                        )}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Currency Selector */}
              <div className="relative" ref={currRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsCurrencyOpen(!isCurrencyOpen);
                    setIsLanguageOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-center p-[16px] uppercase transition-colors font-semibold text-[16px] tracking-[1px] cursor-pointer leading-[normal] font-sans",
                    textClass,
                  )}
                  aria-label="Select currency"
                >
                  <span>{activeCurr?.label}</span>
                </button>
                {isCurrencyOpen && (
                  <div
                    className={cn(
                      "absolute left-0 top-full mt-2 min-w-[120px] rounded z-50 overflow-hidden",
                      dropdownBgClass,
                    )}
                  >
                    {currencies.map((curr) => (
                      <button
                        key={curr.value}
                        type="button"
                        onClick={() => handleCurrencySelect(curr.value)}
                        className={cn(
                          "block w-full px-4 py-2 text-left font-medium transition-colors uppercase tracking-[1px]",
                          hoverBgClass,
                        )}
                      >
                        {curr.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Central Logo Column */}
          <div className="flex-1 flex items-center justify-center">
            <Link
              href="/"
              className="block select-none"
              aria-label="Minor Hotels logo"
            >
              {logo ? (
                <div
                  className={cn(
                    "transition-all duration-200 h-[48px] w-[112px]",
                    size === "big"
                      ? "md:h-[80px] md:w-[186px]"
                      : "md:h-[62px] md:w-[144px]",
                    isLight ? "text-text-on-light-strong" : "text-white",
                  )}
                >
                  {logo}
                </div>
              ) : (
                <DynamicIcon
                  name="minor-hotels-logo"
                  className={cn(
                    "transition-all duration-200 h-[48px] w-[112px]",
                    size === "big"
                      ? "md:h-[80px] md:w-[186px]"
                      : "md:h-[62px] md:w-[144px]",
                    isLight ? "text-text-on-light-strong" : "text-white",
                  )}
                />
              )}
            </Link>
          </div>

          {/* Right Actions Column: Account Meta, My Bookings, Support */}
          <div className="flex-1 flex items-center justify-end gap-[16px] font-semibold tracking-[1.5px] font-sans">
            {isLoggedIn ? (
              <div className="hidden lg:flex items-center gap-[16px]">
                {/* Profile Icon + Username */}
                <div className="flex items-center gap-[8px] p-[8px]">
                  <DynamicIcon
                    name="profile"
                    className={cn("size-[24px] opacity-90 shrink-0", textClass)}
                  />
                  <span className="font-semibold text-[16px] normal-case">
                    {username}
                  </span>
                </div>

                {/* Member tier badge + Balance */}
                <div className="flex items-center gap-[8px] p-[8px]">
                  {/* Metallic style radial gradient mini tier badge */}
                  <div
                    className="border border-white/60 border-solid flex items-center justify-center h-5 w-5 select-none shrink-0"
                    style={{
                      background:
                        "radial-gradient(circle at 70% 30%, #eaf5fc 0%, #bde2f7 17%, #90cef1 35%, #538bae 45%, #15486b 56%, #2f77a6 100%)",
                      boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4)",
                    }}
                  >
                    <span className="text-[10px] font-bold text-white leading-none tracking-normal">
                      {memberTier.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="font-bold whitespace-nowrap text-amber-500 md:text-inherit text-[16px]">
                    {memberBalance}
                  </span>
                </div>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-[8px]">
                {myBookingLink ? (
                  myBookingLink
                ) : (
                  <button
                    onClick={onBookingsClick}
                    className={cn(
                      "p-[8px] transition-colors font-semibold text-[16px] tracking-[1.5px] normal-case",
                      textClass,
                    )}
                  >
                    {myBookingText}
                  </button>
                )}

                <div className="flex items-center gap-[8px] p-[8px]">
                  <DynamicIcon
                    name="profile"
                    className="size-[24px] opacity-90 shrink-0"
                  />
                  {loginLink ? (
                    loginLink
                  ) : (
                    <button
                      onClick={onLogin}
                      className={cn(
                        "transition-colors font-semibold text-[16px] tracking-[1.5px] normal-case",
                        textClass,
                      )}
                    >
                      {loginText}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Separator Line */}
            <div
              className={cn("hidden lg:block h-[24px] w-[1px]", separatorClass)}
            />

            {/* Support */}
            <div className="hidden lg:block p-[8px]">
              {React.isValidElement(supportLink)
                ? supportLink
                : supportLink && (
                    <a
                      href={(supportLink as { href: string }).href}
                      className={cn(
                        "transition-colors font-semibold text-[16px] tracking-[1.5px] normal-case",
                        textClass,
                      )}
                    >
                      {(supportLink as { label: string }).label}
                    </a>
                  )}
            </div>

            {/* Mobile Right Login trigger (Only visible when logged out and on smaller screens) */}
            {!isLoggedIn && (
              <button
                onClick={onLogin}
                className="lg:hidden flex items-center justify-center p-1"
                aria-label="Log in"
              >
                <DynamicIcon name="profile" className="h-[24px] w-[24px]" />
              </button>
            )}

            {/* Mobile Right Logged in avatar (Only visible when logged in and on smaller screens) */}
            {isLoggedIn && (
              <div className="lg:hidden flex items-center space-x-2">
                <div
                  className="border border-white/60 border-solid flex items-center justify-center h-5 w-5 select-none rounded-sm shrink-0"
                  style={{
                    background:
                      "radial-gradient(circle at 70% 30%, #eaf5fc 0%, #bde2f7 17%, #90cef1 35%, #538bae 45%, #15486b 56%, #2f77a6 100%)",
                  }}
                >
                  <span className="text-[10px] font-bold text-white leading-none">
                    {memberTier.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Lower Row: Centered Navigation (Desktop only) */}
        {hasNav && (
          <nav
            className={cn(
              "py-[8px] hidden md:flex items-center justify-center gap-[16px] font-medium tracking-[1.6px] bg-transparent",
              isLight
                ? "border-t border-[#0e1934]/50"
                : "border-t border-white/50",
            )}
          >
            {navItems.map((item, idx) => {
              if (item.customRender) {
                return (
                  <div
                    key={idx}
                    className="relative py-[10px] px-[24px] group m-0"
                  >
                    {item.label}
                  </div>
                );
              }
              return (
                <a
                  key={idx}
                  href={item.href || "#"}
                  className={cn(
                    "relative py-[10px] px-[24px] group m-0 text-[16px] transition-colors font-sans",
                    isLight
                      ? "text-text-on-light-strong/90 hover:text-text-on-light-strong"
                      : "text-white/90 hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}

        {/* Full-screen Mobile Menu Modal Overlay (Figma-accurate) */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[64px] bg-base-brand z-50 overflow-y-auto flex flex-col pb-[32px] pt-[16px] px-[16px] gap-[16px] text-white md:hidden">
            {/* UserProfile-Bar */}
            <div
              className="flex items-center justify-between relative shrink-0 w-full py-2 cursor-pointer border-b border-white pb-4"
              onClick={isLoggedIn ? undefined : onBookingsClick}
            >
              <div
                className="flex items-center gap-[8px] relative shrink-0"
                data-name="Profile-Info"
              >
                <div
                  className="flex gap-[8px] items-center p-[8px] relative shrink-0"
                  data-name="Booking-Link"
                >
                  <div
                    className="relative shrink-0 size-[24px]"
                    data-name="Sign in"
                  >
                    <DynamicIcon
                      name="profile"
                      className="size-[24px] text-white shrink-0"
                    />
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
                    <p className="leading-[24px]">
                      {isLoggedIn ? `Hi, ${username}` : myBookingText}
                    </p>
                  </div>
                </div>

                {isLoggedIn && (
                  <div
                    className="flex gap-[8px] items-center p-[8px] relative shrink-0"
                    data-name="Member State"
                  >
                    <div
                      className="border-[0.5px] border-white/20 h-[21px] w-[31px] rounded-[4px] flex items-center justify-center select-none shrink-0"
                      style={{
                        background:
                          "radial-gradient(circle at 70% 30%, #eaf5fc 0%, #bde2f7 17%, #90cef1 35%, #538bae 45%, #15486b 56%, #2f77a6 100%)",
                        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4)",
                      }}
                    >
                      <span className="text-[10px] font-bold text-white leading-none">
                        {memberTier.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div
                      className="relative shrink-0"
                      data-name="Balance-Display"
                    >
                      <div className="flex flex-col items-start relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                          <p className="leading-[20px]">{memberBalance}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Arrow */}
              <DynamicIcon
                name="arrow-forward"
                className="relative shrink-0 size-[24px]"
              />
            </div>

            {/* Nav-Links (Destinations, Dining, etc.) */}
            {navItems?.length && (
              <div
                className="flex flex-col gap-[4px] items-start relative shrink-0 w-full border-b border-white pb-4"
                data-name="Nav-Links"
              >
                {navItems?.map((item, idx) =>
                  item.customRender ? (
                    <div
                      key={idx}
                      className="flex items-center px-[16px] py-[12px] rounded-[4px] w-full hover:bg-white/5 cursor-pointer text-white font-normal text-[16px]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </div>
                  ) : (
                    <Link
                      key={idx}
                      href={item.href ?? "#"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center px-[16px] py-[12px] rounded-[4px] w-full hover:bg-white/5 cursor-pointer text-white font-normal text-[16px] block"
                    >
                      {item.label}
                    </Link>
                  ),
                )}
              </div>
            )}

            {/* Utilities-Section */}
            <div
              className="flex flex-col gap-[4px] items-start relative shrink-0 w-full"
              data-name="Utilities-Section"
            >
              <div
                className="flex flex-col items-start py-[8px] relative shrink-0 w-full"
                data-name="Utilities-Header"
              >
                <div
                  className="relative shrink-0 w-full"
                  data-name="Label-Wrapper"
                >
                  <div className="flex flex-col items-start px-[16px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] relative shrink-0 text-white text-[16px] tracking-[1.6px] uppercase w-full">
                      <p className="leading-[24px]">UTILITIES</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* UtilityItem-Language */}
              <div className="relative flex gap-[8px] items-center px-[16px] py-[8px] rounded-[4px] shrink-0 w-full hover:bg-white/5 cursor-pointer">
                <div
                  className="relative shrink-0 size-[19px]"
                  data-name="Icon-Wrapper"
                >
                  <DynamicIcon
                    name="language"
                    className="size-[19px] text-white shrink-0"
                  />
                </div>
                <div
                  className="flex flex-col items-start relative shrink-0"
                  data-name="Label-Wrapper"
                >
                  <div className="[word-break:break-word] flex flex-col font-normal justify-center leading-[0] relative shrink-0 text-white text-[16px] whitespace-nowrap">
                    <p className="leading-[24px]">
                      Language ({activeLang?.label})
                    </p>
                  </div>
                </div>
                {/* Overlay native select */}
                <select
                  value={currentLanguage}
                  onChange={(e) => handleLanguageSelect(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                >
                  {languages.map((lang) => (
                    <option
                      key={lang.value}
                      value={lang.value}
                      className="text-text-on-light-strong bg-white"
                    >
                      {typeof lang.label === "string" ||
                      typeof lang.label === "number"
                        ? lang.label
                        : lang.value}
                    </option>
                  ))}
                </select>
              </div>

              {/* UtilityItem-Currency */}
              <div className="relative flex gap-[8px] items-center px-[16px] py-[8px] rounded-[4px] shrink-0 w-full hover:bg-white/5 cursor-pointer">
                <DynamicIcon
                  name="currency"
                  className="relative shrink-0 w-[20px] h-[15px]"
                />
                <div
                  className="flex flex-col items-start relative shrink-0"
                  data-name="Label-Wrapper"
                >
                  <div className="[word-break:break-word] flex flex-col font-normal justify-center leading-[0] relative shrink-0 text-white text-[16px] whitespace-nowrap">
                    <p className="leading-[24px]">
                      Currency ({activeCurr?.label})
                    </p>
                  </div>
                </div>
                {/* Overlay native select */}
                <select
                  value={currentCurrency}
                  onChange={(e) => handleCurrencySelect(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                >
                  {currencies.map((curr) => (
                    <option
                      key={curr.value}
                      value={curr.value}
                      className="text-text-on-light-strong bg-white"
                    >
                      {typeof curr.label === "string" ||
                      typeof curr.label === "number"
                        ? curr.label
                        : curr.value}
                    </option>
                  ))}
                </select>
              </div>

              {/* UtilityItem-Help */}
              {supportLink && (
                <div className="flex gap-[8px] items-center px-[16px] py-[8px] rounded-[4px] shrink-0 w-full hover:bg-white/5 cursor-pointer">
                  <DynamicIcon
                    name="help"
                    className="relative shrink-0 size-[19px]"
                  />
                  <div
                    className="flex flex-col items-start relative shrink-0"
                    data-name="Label-Wrapper"
                  >
                    <div className="[word-break:break-word] flex flex-col font-normal justify-center leading-[0] relative shrink-0 text-white text-[16px] whitespace-nowrap">
                      {React.isValidElement(supportLink) ? (
                        <div onClick={() => setMobileMenuOpen(false)}>
                          {supportLink}
                        </div>
                      ) : (
                        <a
                          href={(supportLink as { href: string }).href || "#"}
                          onClick={() => setMobileMenuOpen(false)}
                          className="leading-[24px] text-white block w-full"
                        >
                          {(supportLink as { label: string }).label}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Auth-Actions (Buttons) */}
            <div
              className="flex flex-col gap-[24px] items-start relative shrink-0 w-full"
              data-name="Auth-Actions"
            >
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    if (onLogout) onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="bg-white text-text-on-light-strong flex flex-col items-center justify-center px-[20px] py-[12px] relative shrink-0 w-full font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:bg-white/90 transition-colors"
                >
                  sign out
                </button>
              ) : (
                <>
                  {loginLink ? (
                    <div
                      className="w-full flex items-center justify-center relative shrink-0 bg-white text-text-on-light-strong px-[20px] py-[12px] font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:bg-white/90 transition-colors rounded-[4px]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {loginLink}
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        if (onLogin) onLogin();
                        setMobileMenuOpen(false);
                      }}
                      className="bg-white text-text-on-light-strong flex flex-col items-center justify-center px-[20px] py-[12px] relative shrink-0 w-full font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:bg-white/90 transition-colors"
                    >
                      {loginText}
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (onLogin) onLogin(); // Map to onLogin or custom signup if needed
                      setMobileMenuOpen(false);
                    }}
                    className="text-white flex flex-col items-center justify-center relative shrink-0 w-full font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:text-white/85 py-2 transition-colors"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>
      {position === "sticky" && <div className="h-16 md:h-20" />}
    </>
  );
}
