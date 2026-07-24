"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export interface HeaderProps {
  /** Auth state */
  isLoggedIn?: boolean;
  /** Logged-in user's name */
  username?: string;
  /** Member tier letter (e.g., 'S', 'G', 'P', 'T') */
  memberTier?: string;
  /** Text for login button */
  loginText?: string;
  /** Text for My Bookings button */
  myBookingsText?: string;
  /** Text for global nav */
  globalText?: string;
  /** Default language text fallback if list is empty */
  languageText?: string;
  /** Available languages from Sitecore */
  languages?: { label: string; value: string }[];
  /** Active language value (e.g. 'en') */
  currentLanguage?: string;
  /** Callback when login is clicked */
  onLogin?: () => void;
  /** Callback when logout is clicked */
  onLogout?: () => void;
  /** Callback when My Bookings is clicked */
  onMyBookingsClick?: () => void;
  /** Callback when the hamburger menu is clicked */
  onMenuClick?: () => void;
  /** Callback when language changes */
  onLanguageChange?: (lang: string) => void;
  /** Optional custom logo element */
  logo?: React.ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Theme variant */
  theme?: "dark" | "light" | "transparent";
  /** Custom rendered link/node for "My Booking" */
  myBookingLink?: React.ReactNode;
  /** Custom rendered link/node for "Login" */
  loginLink?: React.ReactNode;
  /** Link for global navigation link */
  globalNavLink?: string;
}

export function Header({
  isLoggedIn = false,
  username = "Guest",
  memberTier = "S",
  loginText = "Login",
  myBookingsText = "My Bookings",
  globalText = "Global",
  languageText = "EN",
  languages = [
    { label: "EN", value: "en" },
    { label: "TH", value: "th" },
  ],
  currentLanguage = "en",
  onLogin,
  onLogout,
  onMyBookingsClick,
  onMenuClick,
  onLanguageChange,
  logo,
  className,
  theme = "transparent",
  myBookingLink,
  loginLink,
  globalNavLink,
}: HeaderProps) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const bgClasses = {
    dark: "bg-[#13213c]",
    light: "bg-[#f5f5f5]",
    transparent: "bg-transparent",
  };

  const isLight = theme === "light";
  const textColorClass = isLight
    ? "text-[#13213c]"
    : "text-[var(--semantic-text-on-inverse,#FFF)]";

  const barBgClass = isLight
    ? "bg-[#13213c]"
    : "bg-[var(--semantic-text-on-inverse,#FFF)]";

  // Exact Typography specified by Design Tokens, now with dynamic text color
  const typographyClass = cn(
    "font-sans font-semibold text-[var(--font-size-16,16px)] text-center leading-[var(--font-line-height-24,24px)] tracking-[var(--font-button-letter-spacing-default,0)] transition-colors duration-200",
    textColorClass
  );

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeLang =
    languages?.find((l) => l.value === currentLanguage) ||
    languages?.[0] ||
    { label: languageText, value: currentLanguage };

  const handleLanguageSelect = (val: string) => {
    if (onLanguageChange) {
      onLanguageChange(val);
    }
    setIsLangOpen(false);
  };

  return (
    <div className={cn("w-full flex flex-col justify-end items-center transition-colors duration-200", bgClasses[theme], className)}>
      <header
        className="w-full flex items-center justify-between px-4 md:px-[48px] py-[8px] h-auto min-h-[80px]"
      >
        {/* Left side (Global Nav + Lang Dropdown) */}
        <div className="flex-1 flex items-center justify-start gap-[24px]">
          <button
            onClick={onMenuClick}
            className="flex flex-col gap-[7px] p-1 focus:outline-none"
            aria-label="Menu"
          >
            <span className={cn("w-[36px] h-[2px] block transition-colors duration-200", barBgClass)}></span>
            <span className={cn("w-[22px] h-[2px] block transition-colors duration-200", barBgClass)}></span>
            <span className={cn("w-[28px] h-[2px] block transition-colors duration-200", barBgClass)}></span>
          </button>
          {globalNavLink ? (
            <a
              href={globalNavLink}
              className={cn("hidden md:block hover:opacity-80 transition-opacity", typographyClass)}
            >
              {globalText}
            </a>
          ) : (
            <span className={cn("hidden md:block", typographyClass)}>
              {globalText}
            </span>
          )}

          {/* Interactive Language Selector */}
          <div className="relative hidden md:block" ref={langRef}>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={cn(
                "focus:outline-none uppercase cursor-pointer",
                typographyClass
              )}
              aria-label="Select language"
            >
              {activeLang?.label}
            </button>
            {isLangOpen && (
              <div className="absolute left-0 top-full mt-2 min-w-[120px] rounded bg-[#13213c] border border-white/10 shadow-lg overflow-hidden z-50">
                {languages?.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => handleLanguageSelect(lang.value)}
                    className="block w-full px-4 py-2 text-left font-sans font-semibold text-[14px] leading-6 text-white hover:bg-white/5 transition-colors uppercase"
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center (Logo) */}
        <div className="flex-1 flex items-center justify-center">
          <div className="h-[48px] w-[112px] aspect-[7/3] md:h-[80px] md:w-[186px] md:aspect-[93/40] relative flex items-center justify-center">
            {logo || (
              <DynamicIcon
                name="minor-hotels-logo"
                className={cn(
                  "h-full w-full transition-colors duration-200",
                  textColorClass
                )}
              />
            )}
          </div>
        </div>

        {/* Right side (Profile / Login) */}
        <div className="flex-1 flex items-center justify-end">
          {isLoggedIn ? (
            <div
              className="flex items-center gap-[8px] cursor-pointer p-[8px]"
              onClick={onLogout}
              role="button"
              tabIndex={0}
            >
              {/* Membership card representation */}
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
              <span className={cn("whitespace-nowrap hidden md:block", typographyClass)}>
                Hi, {username}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-[16px]">
              {/* My Bookings (Only visible on Desktop, md Breakpoint and up) */}
              {myBookingLink ? (
                <div className={cn("hidden md:block transition-colors duration-200", textColorClass)}>
                  {myBookingLink}
                </div>
              ) : (
                myBookingsText && (
                  <button
                    onClick={onMyBookingsClick}
                    className={cn("hidden md:block p-[8px] focus:outline-none cursor-pointer", typographyClass)}
                  >
                    {myBookingsText}
                  </button>
                )
              )}

              {/* Log in Button */}
              {loginLink ? (
                <div className="flex items-center gap-[8px] cursor-pointer p-[8px]">
                  <DynamicIcon
                    name="profile"
                    className={cn("size-[24px] opacity-90 shrink-0 transition-colors duration-200", textColorClass)}
                  />
                  <div className={cn("transition-colors duration-200", textColorClass)}>
                    {loginLink}
                  </div>
                </div>
              ) : (
                <div
                  className={cn("flex items-center gap-[8px] cursor-pointer p-[8px] transition-colors duration-200", textColorClass)}
                  onClick={onLogin}
                  role="button"
                  tabIndex={0}
                >
                  <DynamicIcon
                    name="profile"
                    className={cn("size-[24px] opacity-90 shrink-0 transition-colors duration-200", textColorClass)}
                  />
                  <span className={cn("hidden md:block", typographyClass)}>
                    {loginText}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
