import { ComponentProps } from "lib/component-props";
import { Field, LinkField, ImageField } from "@sitecore-content-sdk/nextjs";

export interface FooterLinkItem {
  id?: string;
  fields: {
    Link: LinkField;
  };
}

export interface FooterFields {
  // Brand & App Download Section
  CompanyLogo: ImageField;
  CompanyLogoLink: LinkField;
  AppDownloadTitle: Field<string>;
  AppDownloadText: Field<string>;
  AppStoreLink: LinkField;
  GooglePlayLink: LinkField;
  AppStoreIcon: ImageField;
  GooglePlayIcon: ImageField;

  // Explore Column
  ExploreTitle: Field<string>;
  ExploreLinks: FooterLinkItem[];

  // Connect Column
  ConnectTitle: Field<string>;
  ConnectLinks: FooterLinkItem[];

  // Bottom Section Legal / Branding
  BottomBrandLogo: ImageField; // e.g., GHA DISCOVERY logo asset
  LegalNotice: LinkField;
  PrivacyPolicy: LinkField;
  CookiePolicy: LinkField;
  TermsAndCondition: LinkField;
  Copyright: Field<string>;
}

export interface FooterParams {
  [key: string]: string | undefined;
  Size?: string; // "small", "medium", or "big"
  FullWidth?: string; // "1" or "0"
  CSSStyles?: string;
  Theme?: string; // "light" or "dark"
  Position?: string; // "block" or "overlay"
}

export interface FooterProps extends ComponentProps {
  fields: FooterFields;
  params: ComponentProps["params"] & FooterParams;
}
