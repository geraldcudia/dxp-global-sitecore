import { ComponentProps } from "lib/component-props";
import {
  ComponentParams,
  ImageField,
  LinkField,
  TextField,
} from "@sitecore-content-sdk/nextjs";

export interface LanguageItem {
  iso: {
    jsonValue: TextField;
  };
  code: {
    jsonValue: TextField;
  };
  name: string;
  displayName: string;
}

export interface CurrencyItem {
  currencyCode: {
    jsonValue?: TextField;
  };
  name: string;
  displayName: string;
}

export interface NavMenuItem {
  link: {
    jsonValue: LinkField;
  };
}

export interface HeaderFields {
  companyLogo: {
    jsonValue: ImageField;
  };
  supportLink: {
    jsonValue: LinkField;
  };
  myBookingLink: {
    jsonValue: LinkField;
  };
  loginLink: {
    jsonValue: LinkField;
  };
  languageSelector?: { targetItems: LanguageItem[] };
  currencySelector?: { targetItems: CurrencyItem[] };
  children?: { results: NavMenuItem[] };
}

export interface HeaderParams extends ComponentParams {
  Size: string; // "small", "medium", or "big"
  FullWidth: string; // Booleans are usually passed as string representations ("1" or "0") from params
  CSSStyles: string;
  Theme: string; // "light" or "dark"
  Position: string; // "block", "sticky", or "overlay"
}

export interface HeaderProps extends ComponentProps {
  fields: {
    data: {
      datasource: HeaderFields;
    };
  };
  params: HeaderParams;
}
