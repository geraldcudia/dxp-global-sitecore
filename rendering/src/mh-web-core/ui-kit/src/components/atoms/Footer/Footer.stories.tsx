import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

const meta: Meta<typeof Footer> = {
  title: "Atoms/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    exploreLinks: { control: "object" },
    connectLinks: { control: "object" },
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

const mockExploreLinks = [
  { text: "Destinations", href: "/destinations" },
  { text: "Dining", href: "/dining" },
  { text: "Explore", href: "/explore" },
  { text: "Our Brands", href: "/our-brands" },
  { text: "Offers", href: "/offers" },
  { text: "MINOR Discovery", href: "/minor-discovery" },
  { text: "Support", href: "/support" },
];

const mockConnectLinks = [
  { text: "Facebook", href: "https://facebook.com" },
  { text: "YouTube", href: "https://youtube.com" },
  { text: "Instagram", href: "https://instagram.com" },
  { text: "X", href: "https://x.com" },
  { text: "TikTok", href: "https://tiktok.com" },
];

const mockLegalLinks = (
  <>
    <a href="#legal" className="text-white hover:text-white uppercase transition-colors text-[12px] leading-[18px]">
      Legal Notice
    </a>
    <a href="#privacy" className="text-white hover:text-white uppercase transition-colors text-[12px] leading-[18px]">
      Privacy Policy
    </a>
    <a href="#cookies" className="text-white hover:text-white uppercase transition-colors text-[12px] leading-[18px]">
      Cookie Policy
    </a>
    <a href="#terms" className="text-white hover:text-white uppercase transition-colors text-[12px] leading-[18px]">
      Terms and Conditions
    </a>
  </>
);

export const Default: Story = {
  args: {
    companyLogo: (
      <DynamicIcon name="minor-icon" className="h-12 w-[666px]" />
    ),
    exploreLinks: mockExploreLinks,
    connectLinks: mockConnectLinks,
    legalLinks: mockLegalLinks,

    appStoreButton: (
      <a href="#appstore" aria-label="Download on App Store" className="hover:opacity-85 transition-opacity">
        <DynamicIcon name="app-store" className="h-10 w-[120px]" />
      </a>
    ),

    googlePlayButton: (
      <a href="#playstore" aria-label="Get it on Google Play" className="hover:opacity-85 transition-opacity">
        <DynamicIcon name="play-store" className="h-10 w-[120px]" />
      </a>
    ),

    bottomBrandLogo: (
      <DynamicIcon name="gha-discovery" className="h-6 w-[150px]" />
    ),

    exploreTitle: "Explore",
    connectTitle: "Connect",
    copyrightText: "© 2026 MINOR HOTELS. ALL RIGHTS RESERVED.",
    appDownloadTitle: "Download our app",
    appDownloadText: "Discover a whole new world of travel with the Minor Hotels App."
  },
};
