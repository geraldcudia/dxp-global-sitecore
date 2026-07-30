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
  /** Available languages */
  languages?: { label: React.ReactNode; value: string }[];
  /** Selected language value */
  currentLanguage?: string;
  /** Text for the global nav link */
  globalText?: string;
  /** URL for the global nav link */
  globalNavLink?: string;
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
  /** Menu Left Nav items displayed when clicking on the Hamburger Menu */
  leftNavItems?: {
    label: string;
    href: string;
    icon?: string;
    iconUrl?: string;
  }[];
}
export function Header({
  theme = "light",
  size = "big",
  position = "block",
  isLoggedIn = false,
  username = "",
  memberTier = "",
  languages = [],
  currentLanguage = "en",
  globalText = "Global",
  globalNavLink,
  logo,
  navItems,
  onLanguageChange,
  onLogin,
  onLogout,
  onBookingsClick,
  className,
  myBookingText = "My Bookings",
  loginText = "Login",
  myBookingLink,
  loginLink,
  leftNavItems = [],
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeLang =
    languages.find((l) => l.value === currentLanguage) || languages[0];

  const handleLanguageSelect = (lang: string) => {
    if (onLanguageChange) onLanguageChange(lang);
    setIsLanguageOpen(false);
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
    ? "text-[#0e1934] hover:text-[#0e1934]"
    : "text-white hover:text-white";
  const dropdownBgClass = isLight
    ? "bg-white text-[#0e1934] border border-[#0e1934]/10 shadow-lg"
    : "bg-[#0e1934] text-white border border-white/10 shadow-lg";
  const hoverBgClass = isLight ? "hover:bg-[#0e1934]/5" : "hover:bg-white/5";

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
            ? "fixed top-0 left-0 right-0 bg-[#13213c] border-b border-white/10"
            : bgClass,
          mobileMenuOpen ? "text-white" : "", // keep existing text rules or dynamic styling
          className,
        )}
      >
        {/* Mobile Top Row (Only visible on mobile/tablet below md breakpoint) */}
        <div
          className={cn(
            "md:hidden flex flex-col items-center justify-end px-4 w-full",
          )}
        >
          {/* NavGlobal wrapper */}
          <div className="flex flex-col items-center justify-center py-2 w-full">
            {/* Content row */}
            <div className={cn("flex items-center justify-between w-full")}>
              {/* Hamburger / Close button — left */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={cn(
                  "flex-1 flex items-start px-1 py-[11px] justify-start focus:outline-none relative group shrink-0 min-w-0",
                  mobileMenuOpen && "bg-white p-[14px]",
                )}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <DynamicIcon
                    name="close"
                    className="size-3 text-[#13213C] transition-all duration-200"
                    aria-hidden
                  />
                ) : (
                  <div className="flex flex-col gap-[7px] items-start h-[22px] w-[36px]">
                    <div
                      className={cn(
                        "h-[2px] w-[36px] transition-all duration-300",
                        isLight ? "bg-[#0e1934]" : "bg-white",
                      )}
                    />
                    <div
                      className={cn(
                        "h-[2px] w-[22px] transition-all duration-300",
                        isLight ? "bg-[#0e1934]" : "bg-white",
                      )}
                    />
                    <div
                      className={cn(
                        "h-[2px] w-[28px] transition-all duration-300",
                        isLight ? "bg-[#0e1934]" : "bg-white",
                      )}
                    />
                  </div>
                )}
              </button>

              {/* Mobile Logo — center */}
              <Link
                href="/"
                className={cn(
                  "flex-1 flex flex-col items-start justify-center min-w-0",
                  mobileMenuOpen && "hidden",
                )}
                aria-label="Minor Hotels logo"
                onClick={() => setMobileMenuOpen(false)}
              >
                {logo ? (
                  <div
                    className={cn(
                      "h-12 w-28 transition-all duration-200",
                      isLight ? "text-[#0e1934]" : "text-white",
                    )}
                  >
                    {logo}
                  </div>
                ) : (
                  <DynamicIcon
                    name="minor-hotels-logo"
                    className={cn(
                      "h-12 w-28 transition-all duration-200",
                      isLight ? "text-[#0e1934]" : "text-white",
                    )}
                  />
                )}
              </Link>

              {/* Right side — profile icon or member card (hidden when menu open) */}
              {!mobileMenuOpen && (
                <div className="flex gap-6 items-center justify-end w-[114px] shrink-0">
                  {isLoggedIn ? (
                    <div
                      className="border border-white/60 border-solid flex items-center justify-center h-[24px] w-[37px] rounded-[4px] select-none shrink-0"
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
                  ) : (
                    <button
                      onClick={onLogin}
                      className="flex items-center justify-center"
                      aria-label="Log in"
                    >
                      <DynamicIcon
                        name="profile"
                        className={cn("h-[24px] w-[24px]", textClass)}
                      />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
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
                  isLight ? "bg-[#0e1934]" : "bg-white",
                  mobileMenuOpen && "rotate-45 translate-y-[9px] w-[36px]",
                )}
              />
              <div
                className={cn(
                  "h-[2px] w-[22px] transition-all duration-300",
                  isLight ? "bg-[#0e1934]" : "bg-white",
                  mobileMenuOpen && "opacity-0",
                )}
              />
              <div
                className={cn(
                  "h-[2px] w-[28px] transition-all duration-300",
                  isLight ? "bg-[#0e1934]" : "bg-white",
                  mobileMenuOpen && "-rotate-45 -translate-y-[9px] w-[36px]",
                )}
              />
            </button>

            {/* Global Nav Text */}
            {globalNavLink ? (
              <a
                href={globalNavLink}
                className={cn(
                  "hidden md:block font-semibold text-[16px] tracking-[1px] uppercase transition-colors",
                  textClass,
                )}
              >
                {globalText}
              </a>
            ) : (
              <span
                className={cn(
                  "hidden md:block font-semibold text-[16px] tracking-[1px] uppercase",
                  textClass,
                )}
              >
                {globalText}
              </span>
            )}

            {/* Context selectors (Desktop only) */}
            <div className="hidden md:flex items-center gap-[24px] font-semibold tracking-[1px] text-[16px]">
              {/* Language Selector */}
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsLanguageOpen(!isLanguageOpen);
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
                    isLight ? "text-[#0e1934]" : "text-white",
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
                    isLight ? "text-[#0e1934]" : "text-white",
                  )}
                />
              )}
            </Link>
          </div>

          {/* Right Actions Column: Account Meta, My Bookings */}
          <div className="flex-1 flex items-center justify-end gap-[16px] font-semibold tracking-[1.5px] font-sans">
            {isLoggedIn ? (
              <div className="hidden lg:flex items-center gap-[8px] p-[8px]">
                {/* Member card icon */}
                <div
                  className="border border-white/60 border-solid flex items-center justify-center h-[24px] w-[37px] rounded-[4px] select-none shrink-0"
                  style={{
                    background:
                      "radial-gradient(circle at 70% 30%, #eaf5fc 0%, #bde2f7 17%, #90cef1 35%, #538bae 45%, #15486b 56%, #2f77a6 100%)",
                    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4)",
                  }}
                >
                  <span className="text-[12px] font-bold text-white leading-none">
                    {memberTier.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span
                  className={cn(
                    "font-semibold text-[16px] normal-case",
                    textClass,
                  )}
                >
                  Hi, {username}
                </span>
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
                    className={cn("size-[24px] opacity-90 shrink-0", textClass)}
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
                      ? "text-[#0e1934]/90 hover:text-[#0e1934]"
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
          <div className="fixed inset-0 top-[64px] bg-[#13213c] z-50 overflow-y-auto flex flex-col pb-[32px] pt-[16px] px-[16px] gap-[16px] text-white md:hidden">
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
                      className="text-[#0e1934] bg-white"
                    >
                      {typeof lang.label === "string" ||
                      typeof lang.label === "number"
                        ? lang.label
                        : lang.value}
                    </option>
                  ))}
                </select>
              </div>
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
                  className="bg-white text-[#0e1934] flex flex-col items-center justify-center px-[20px] py-[12px] relative shrink-0 w-full font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:bg-white/90 transition-colors"
                >
                  sign out
                </button>
              ) : (
                <>
                  {loginLink ? (
                    <div
                      className="w-full flex items-center justify-center relative shrink-0 bg-white text-[#0e1934] px-[20px] py-[12px] font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:bg-white/90 transition-colors rounded-[4px]"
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
                      className="bg-white text-[#0e1934] flex flex-col items-center justify-center px-[20px] py-[12px] relative shrink-0 w-full font-medium text-[16px] tracking-[1.6px] uppercase leading-[24px] hover:bg-white/90 transition-colors"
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

        {/* Backdrop for Menu Left Nav (Desktop only) */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-[#0e1934]/40 backdrop-blur-[2px] z-40 hidden md:block"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Menu Left Nav Drawer (Desktop only) */}
        <div
          className={cn(
            "fixed top-0 left-0 bottom-0 w-full sm:w-[480px] bg-white text-[#13213c] z-50 transition-transform duration-300 ease-in-out shadow-2xl flex flex-col p-[24px] md:p-[48px] gap-[24px] h-full hidden md:flex",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {/* Close Button Row */}
          <div className="flex items-center justify-start">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center p-[10px] rounded-full hover:bg-[#13213c]/5 transition-all focus:outline-none"
              aria-label="Close menu"
            >
              <DynamicIcon
                name="close"
                className="size-[24px] text-[#13213c]"
              />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col gap-[24px] py-[24px] overflow-y-auto">
            {leftNavItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex gap-[12px] items-center p-[12px] rounded-[8px] hover:bg-[#13213c]/5 transition-all duration-200 group w-full"
              >
                {(item.icon || item.iconUrl) && (
                  <div className="flex items-center justify-center size-[40px] shrink-0 text-[#13213c]">
                    <DynamicIcon
                      name={item.icon}
                      url={item.iconUrl}
                      className="size-[24px] group-hover:scale-110 transition-transform duration-200"
                    />
                  </div>
                )}
                <span className="font-sans font-medium text-[22px] tracking-[2.2px] uppercase text-[#13213c] leading-[28px]">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </header>
      {position === "sticky" && <div className="h-16 md:h-20" />}
    </>
  );
}
