import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RootLayout, {
  Footer,
  FooterTopSection,
  FooterCenterSection,
  FooterBottomSection,
  FooterCopyRight,
  FooterMenus,
  FooterLanguageSelector,
  FooterContact,
  FooterSocialMedia,
  FooterAppDownload,
  FooterColumnComponent,
  FooterPartners,
  TitleWithLink,
} from "./Footer";
import type {
  FooterColumn,
  FooterProps,
  FooterLink,
  SocialMediaLink,
  AppDownloadButton,
  Partner,
} from "./footer-types";

jest.mock("../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({
    name,
    url,
    fallback,
    className,
    "aria-hidden": ariaHidden,
  }: {
    name?: string;
    url?: string;
    fallback?: React.ReactNode;
    className?: string;
    "aria-hidden"?: boolean;
  }) => (
    <span
      data-testid={`icon-${name ?? "unknown"}`}
      className={className}
      aria-hidden={ariaHidden}
      data-url={url}
    >
      {name ?? url ?? "fallback"}
    </span>
  ),
}));

jest.mock("../../lib/utils", () => ({
  cn: (...args: unknown[]) => args.filter(Boolean).join(" "),
}));

const sampleFooterLinks: FooterLink[] = [
  { id: "l1", label: "Privacy Policy", href: "/privacy" },
  { id: "l2", label: "Terms of Service", href: "/terms" },
  { id: "l3", label: "Sitemap", href: "/sitemap" },
];

const sampleSocialLinks: SocialMediaLink[] = [
  {
    id: "s1",
    name: "Facebook",
    href: "https://facebook.com/test",
    iconId: "facebook",
  },
  {
    id: "s2",
    name: "Instagram",
    href: "https://instagram.com/test",
    iconId: "instagram",
  },
];

const sampleAppButtons: AppDownloadButton[] = [
  {
    id: "a1",
    label: "App Store",
    href: "https://apps.apple.com/test",
    iconId: "app-store",
    platform: "app-store",
  },
  {
    id: "a2",
    label: "Google Play",
    href: "https://play.google.com/test",
    iconId: "google-play",
    platform: "google-play",
  },
];

const samplePartners: Partner[] = [
  { id: "p1", name: "Partner A", iconId: "partner-a", href: "https://a.com" },
  { id: "p2", name: "Partner B", iconId: "partner-b" },
];

const sampleColumns: FooterColumn[] = [
  {
    id: "col1",
    title: "Quick Links",
    links: [
      { id: "cl1", label: "About Us", href: "/about" },
      { id: "cl2", label: "Careers", href: "/careers" },
    ],
  },
  {
    id: "col2",
    title: "Support",
    content: <div data-testid="custom-column-content">Custom content</div>,
  },
];

const sampleLanguages = [
  { code: "en", label: "English" },
  { code: "th-TH", label: "Thai" },
  { code: "zh", label: "Chinese" },
];

const fullProps: FooterProps = {
  contact: { title: "Contact Us", content: <span>info@test.com</span> },
  socialMedia: { title: "Follow Us", links: sampleSocialLinks },
  appDownloads: { title: "Download App", buttons: sampleAppButtons },
  columns: sampleColumns,
  partners: {
    title: "Our Partners",
    linkText: "View All",
    linkHref: "/partners",
    items: samplePartners,
  },
  legalLinks: sampleFooterLinks,
  copyright: "\u00a9 2026 Test Corp. All rights reserved.",
  languageSelector: {
    currentLanguage: { code: "en", label: "English" },
    languages: sampleLanguages,
    onLanguageChange: jest.fn(),
  },
  currentLocale: "en",
  pathname: "/en/rooms",
};

describe("Footer", () => {
  it("renders data-slot footer", () => {
    render(
      <Footer>
        <div>child</div>
      </Footer>,
    );
    expect(screen.getByTestId("footer")).toBeDefined();
  });

  it("renders wave with default colors", () => {
    const { container } = render(
      <Footer>
        <div>child</div>
      </Footer>,
    );
    const wave = container.querySelector('[data-slot="footer-wave"]');
    expect(wave).toBeInTheDocument();
    const rect = wave!.querySelector("rect");
    expect(rect).toHaveAttribute("fill", "#333333");
  });

  it("renders wave with custom colors", () => {
    const { container } = render(
      <Footer waveColor="#ff0000" waveBackgroundColor="#000000">
        <div>child</div>
      </Footer>,
    );
    const wave = container.querySelector('[data-slot="footer-wave"]');
    const rect = wave!.querySelector("rect");
    expect(rect).toHaveAttribute("fill", "#000000");
    const path = wave!.querySelector("path");
    expect(path).toHaveAttribute("fill", "#ff0000");
  });

  it("applies custom className", () => {
    const { container } = render(
      <Footer className="my-custom-class">
        <div>child</div>
      </Footer>,
    );
    expect(container.firstElementChild!.className).toContain("my-custom-class");
  });

  it("renders children", () => {
    render(
      <Footer>
        <div data-testid="inner-child">Hello</div>
      </Footer>,
    );
    expect(screen.getByTestId("inner-child")).toBeInTheDocument();
  });
});

describe("FooterTopSection", () => {
  it("renders with data-slot footer-top-row", () => {
    render(
      <FooterTopSection>
        <div>Top content</div>
      </FooterTopSection>,
    );
    expect(screen.getByTestId("footer-top-row")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <FooterTopSection className="extra-class">
        <div>content</div>
      </FooterTopSection>,
    );
    expect(container.firstElementChild!.className).toContain("extra-class");
  });

  it("renders children", () => {
    render(
      <FooterTopSection>
        <div data-testid="top-child">child</div>
      </FooterTopSection>,
    );
    expect(screen.getByTestId("top-child")).toBeInTheDocument();
  });
});

describe("FooterContact", () => {
  it("renders title and content", () => {
    render(
      <FooterContact
        title="Contact Us"
        content={<span>hello@test.com</span>}
      />,
    );
    expect(screen.getByText("Contact Us")).toBeInTheDocument();
    expect(screen.getByText("hello@test.com")).toBeInTheDocument();
  });

  it("renders without title when title is undefined", () => {
    render(<FooterContact content={<span>hello@test.com</span>} />);
    expect(
      screen.queryByTestId("footer-contact-title"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("hello@test.com")).toBeInTheDocument();
  });

  it("renders data-slots", () => {
    render(<FooterContact title="T" content={<span>C</span>} />);
    expect(screen.getByTestId("footer-contact")).toBeInTheDocument();
    expect(screen.getByTestId("footer-contact-content")).toBeInTheDocument();
  });
});

describe("FooterSocialMedia", () => {
  it("renders title and social links", () => {
    render(<FooterSocialMedia title="Follow Us" items={sampleSocialLinks} />);
    expect(screen.getByText("Follow Us")).toBeInTheDocument();
    const links = screen.getAllByTestId("footer-social-media-link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "https://facebook.com/test");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[1]).toHaveAttribute("href", "https://instagram.com/test");
  });

  it("renders DynamicIcon for each social link with iconId", () => {
    render(<FooterSocialMedia items={sampleSocialLinks} />);
    expect(screen.getByTestId("icon-facebook")).toBeInTheDocument();
    expect(screen.getByTestId("icon-instagram")).toBeInTheDocument();
  });

  it("renders without title when title is undefined", () => {
    render(<FooterSocialMedia items={sampleSocialLinks} />);
    expect(
      screen.queryByTestId("footer-social-media-title"),
    ).not.toBeInTheDocument();
  });

  it("renders ReactNode icon when no iconId/iconUrl", () => {
    const customIcon = <span data-testid="custom-icon">Custom</span>;
    const items: SocialMediaLink[] = [
      {
        id: "sn1",
        name: "Custom Social",
        href: "https://custom.com",
        icon: customIcon,
      },
    ];
    render(<FooterSocialMedia items={items} />);
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders null icon when no iconId/iconUrl/icon", () => {
    const items: SocialMediaLink[] = [
      { id: "sn2", name: "No Icon", href: "https://none.com" },
    ];
    render(<FooterSocialMedia items={items} />);
    const link = screen.getByTestId("footer-social-media-link");
    expect(link.querySelector("span")).toBeNull();
  });
});

describe("FooterAppDownload", () => {
  it("renders title and app buttons", () => {
    render(<FooterAppDownload title="Download App" items={sampleAppButtons} />);
    expect(screen.getByText("Download App")).toBeInTheDocument();
    const buttons = screen.getAllByTestId("footer-app-download-button");
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveAttribute("href", "https://apps.apple.com/test");
    expect(buttons[0]).toHaveAttribute("target", "_blank");
  });

  it("renders DynamicIcon for each app button with iconId", () => {
    render(<FooterAppDownload items={sampleAppButtons} />);
    expect(screen.getByTestId("icon-app-store")).toBeInTheDocument();
    expect(screen.getByTestId("icon-google-play")).toBeInTheDocument();
  });

  it("renders without title when title is undefined", () => {
    render(<FooterAppDownload items={sampleAppButtons} />);
    expect(
      screen.queryByTestId("footer-app-downloads-title"),
    ).not.toBeInTheDocument();
  });

  it("renders ReactNode icon when no iconId/iconUrl", () => {
    const customIcon = <span data-testid="custom-app-icon">CI</span>;
    const items: AppDownloadButton[] = [
      {
        id: "ca1",
        label: "Custom App",
        href: "https://custom.app",
        icon: customIcon,
        platform: "custom",
      },
    ];
    render(<FooterAppDownload items={items} />);
    expect(screen.getByTestId("custom-app-icon")).toBeInTheDocument();
  });
});

describe("FooterCenterSection", () => {
  it("renders with data-slot footer-center", () => {
    render(
      <FooterCenterSection>
        <div>Center content</div>
      </FooterCenterSection>,
    );
    expect(screen.getByTestId("footer-center")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <FooterCenterSection className="extra-class">
        <div>content</div>
      </FooterCenterSection>,
    );
    expect(container.firstElementChild!.className).toContain("extra-class");
  });
});

describe("TitleWithLink", () => {
  it("renders title and link when both provided", () => {
    render(
      <TitleWithLink
        title="Partners"
        linkText="View All"
        linkHref="/partners"
      />,
    );
    expect(screen.getByText("Partners")).toBeInTheDocument();
    const link = screen.getByTestId("footer-partners-link");
    expect(link).toHaveTextContent("View All");
    expect(link).toHaveAttribute("href", "/partners");
  });

  it("renders title only when no linkText", () => {
    render(<TitleWithLink title="Partners" />);
    expect(screen.getByText("Partners")).toBeInTheDocument();
    expect(
      screen.queryByTestId("footer-partners-link"),
    ).not.toBeInTheDocument();
  });

  it("renders nothing when no title and no linkText", () => {
    const { container } = render(<TitleWithLink />);
    expect(container.innerHTML).toBe("");
  });
});

describe("FooterPartners", () => {
  it("renders partner logos as links with iconId", () => {
    render(<FooterPartners items={samplePartners} />);
    const logos = screen.getAllByTestId("footer-partner-logo");
    expect(logos).toHaveLength(2);
    expect(logos[0]).toHaveAttribute("href", "https://a.com");
    expect(logos[0]).toHaveAttribute("target", "_blank");
    expect(logos[0]).toHaveAttribute("aria-label", "Partner A");
  });

  it("renders partner without href as a div", () => {
    render(<FooterPartners items={samplePartners} />);
    const logos = screen.getAllByTestId("footer-partner-logo");
    expect(logos[1].tagName).toBe("DIV");
  });

  it("renders DynamicIcon for partners with iconId", () => {
    render(<FooterPartners items={samplePartners} />);
    expect(screen.getByTestId("icon-partner-a")).toBeInTheDocument();
    expect(screen.getByTestId("icon-partner-b")).toBeInTheDocument();
  });

  it("renders ReactNode icon when no iconId/iconUrl", () => {
    const customIcon = <span data-testid="partner-custom">PC</span>;
    const items: Partner[] = [
      { id: "pc1", name: "Custom Partner", icon: customIcon },
    ];
    render(<FooterPartners items={items} />);
    expect(screen.getByTestId("partner-custom")).toBeInTheDocument();
  });

  it("renders nothing for partner with no icon at all", () => {
    const items: Partner[] = [{ id: "empty", name: "No Icon Partner" }];
    const { container } = render(<FooterPartners items={items} />);
    expect(
      container.querySelector('[data-slot="footer-partner-logo"]'),
    ).toBeNull();
  });
});

describe("FooterBottomSection", () => {
  it("renders with data-slot footer-bottom", () => {
    render(
      <FooterBottomSection>
        <div>Bottom content</div>
      </FooterBottomSection>,
    );
    expect(screen.getByTestId("footer-bottom")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <FooterBottomSection className="extra-class">
        <div>content</div>
      </FooterBottomSection>,
    );
    expect(container.firstElementChild!.className).toContain("extra-class");
  });
});

describe("FooterCopyRight", () => {
  it("renders copyright text", () => {
    render(<FooterCopyRight text={"\u00a9 2026 Test Corp."} />);
    expect(screen.getByText("\u00a9 2026 Test Corp.")).toBeInTheDocument();
    expect(screen.getByTestId("footer-copyright")).toBeInTheDocument();
  });
});

describe("FooterMenus", () => {
  it("renders legal links with separators", () => {
    render(<FooterMenus items={sampleFooterLinks} />);
    const links = screen.getAllByTestId("footer-legal-link");
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveAttribute("href", "/privacy");
    expect(links[0]).toHaveTextContent("Privacy Policy");
    expect(links[1]).toHaveAttribute("href", "/terms");
    expect(links[2]).toHaveAttribute("href", "/sitemap");
  });

  it("does not render separator before the first link", () => {
    const { container } = render(<FooterMenus items={sampleFooterLinks} />);
    const list = container.querySelector('[data-slot="footer-legal-links"]');
    const firstLi = list!.querySelector("li");
    expect(firstLi!.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it("renders separators for non-first links", () => {
    const { container } = render(<FooterMenus items={sampleFooterLinks} />);
    const list = container.querySelector('[data-slot="footer-legal-links"]');
    const allLi = list!.querySelectorAll("li");
    const secondLiSeparators = allLi[1].querySelectorAll(
      '[aria-hidden="true"]',
    );
    expect(secondLiSeparators.length).toBe(1);
  });

  it("renders null when items is empty", () => {
    const { container } = render(<FooterMenus items={[]} />);
    expect(
      container.querySelector('[data-slot="footer-legal-links"]'),
    ).toBeNull();
  });
});

describe("FooterLanguageSelector", () => {
  const languageSelector = {
    currentLanguage: { code: "en", label: "English" },
    languages: sampleLanguages,
    onLanguageChange: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders select with language options", () => {
    render(<FooterLanguageSelector languageSelector={languageSelector} />);
    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();
    expect(screen.getByText("Thai")).toBeInTheDocument();
    expect(screen.getByText("Chinese")).toBeInTheDocument();
  });

  it("selects the resolved locale", () => {
    render(
      <FooterLanguageSelector
        languageSelector={languageSelector}
        currentLocale="th-TH"
        pathname="/th-TH/rooms"
      />,
    );
    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("th-TH");
  });

  it("calls onLanguageChange when language is changed", async () => {
    const user = userEvent.setup();
    const onLanguageChange = jest.fn();
    render(
      <FooterLanguageSelector
        languageSelector={{ ...languageSelector, onLanguageChange }}
        currentLocale="en"
      />,
    );
    const select = screen.getByRole("combobox");
    await user.selectOptions(select, "th-TH");
    expect(onLanguageChange).toHaveBeenCalledWith("th-TH");
  });

  it("renders nothing when languages array is empty", () => {
    const { container } = render(
      <FooterLanguageSelector
        languageSelector={{ ...languageSelector, languages: [] }}
      />,
    );
    expect(
      container.querySelector('[data-slot="footer-language-selector"]'),
    ).toBeNull();
  });

  it("disables select when only one language", () => {
    render(
      <FooterLanguageSelector
        languageSelector={{
          ...languageSelector,
          languages: [{ code: "en", label: "English" }],
        }}
      />,
    );
    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("uses pathname to resolve locale", () => {
    render(
      <FooterLanguageSelector
        languageSelector={languageSelector}
        pathname="/zh/home"
      />,
    );
    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("zh");
  });
});

describe("FooterColumnComponent", () => {
  it("renders column with title and links", () => {
    const column: FooterColumn = {
      title: "Quick Links",
      links: [
        { id: "c1", label: "About", href: "/about" },
        { id: "c2", label: "Careers", href: "/careers" },
      ],
    };
    render(<FooterColumnComponent column={column} />);
    expect(screen.getByText("Quick Links")).toBeInTheDocument();
    const links = screen.getAllByTestId("footer-link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/about");
    expect(links[0]).toHaveTextContent("About");
    expect(links[1]).toHaveAttribute("href", "/careers");
  });

  it("renders column with custom content", () => {
    const column: FooterColumn = {
      title: "Custom",
      content: <div data-testid="custom-content">Rich content</div>,
    };
    render(<FooterColumnComponent column={column} />);
    expect(screen.getByText("Custom")).toBeInTheDocument();
    expect(screen.getByTestId("custom-content")).toBeInTheDocument();
    expect(screen.queryByTestId("footer-column-links")).not.toBeInTheDocument();
  });

  it("renders nothing for body when no title/links/content", () => {
    const column: FooterColumn = {};
    render(<FooterColumnComponent column={column} />);
    expect(screen.queryByTestId("footer-column-links")).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("footer-column-content"),
    ).not.toBeInTheDocument();
  });

  it("renders column without title when title is undefined", () => {
    const column: FooterColumn = {
      links: [{ id: "c1", label: "About", href: "/about" }],
    };
    render(<FooterColumnComponent column={column} />);
    expect(screen.queryByTestId("footer-column-title")).not.toBeInTheDocument();
    expect(screen.getAllByTestId("footer-link")).toHaveLength(1);
  });
});

describe("RootLayout", () => {
  it("renders the outer footer element", () => {
    render(<RootLayout />);
    const footer = document.querySelector("footer");
    expect(footer).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<RootLayout className="my-footer" />);
    const footer = document.querySelector("footer");
    expect(footer!.className).toContain("my-footer");
  });

  it("renders footer-main container", () => {
    render(<RootLayout />);
    expect(screen.getByTestId("footer-main")).toBeInTheDocument();
  });

  it("renders FooterTopSection when hasTop is true", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByTestId("footer-top-row")).toBeInTheDocument();
    expect(screen.getByText("Contact Us")).toBeInTheDocument();
  });

  it("does not render FooterTopSection when hasTop is false", () => {
    render(<RootLayout columns={sampleColumns} />);
    expect(screen.queryByTestId("footer-top-row")).not.toBeInTheDocument();
  });

  it("renders columns in grid when columns provided", () => {
    render(<RootLayout columns={sampleColumns} />);
    expect(screen.getByTestId("footer-columns-row")).toBeInTheDocument();
    const columnEls = screen.getAllByTestId("footer-column");
    expect(columnEls).toHaveLength(2);
    expect(screen.getByText("Quick Links")).toBeInTheDocument();
    expect(screen.getByTestId("custom-column-content")).toBeInTheDocument();
  });

  it("does not render columns grid when columns is empty", () => {
    render(<RootLayout />);
    expect(screen.queryByTestId("footer-columns-row")).not.toBeInTheDocument();
  });

  it("applies correct grid class for 1 column", () => {
    const { container } = render(<RootLayout columns={[sampleColumns[0]]} />);
    const grid = container.querySelector('[data-slot="footer-columns-row"]');
    expect(grid!.className).toContain("grid-cols-1");
  });

  it("applies correct grid class for 2 columns", () => {
    const { container } = render(<RootLayout columns={sampleColumns} />);
    const grid = container.querySelector('[data-slot="footer-columns-row"]');
    expect(grid!.className).toContain("grid-cols-1 md:grid-cols-2");
  });

  it("applies correct grid class for 3 columns", () => {
    const threeCols = [
      ...sampleColumns,
      { id: "c3", title: "Col3", links: [] as FooterLink[] },
    ];
    const { container } = render(<RootLayout columns={threeCols} />);
    const grid = container.querySelector('[data-slot="footer-columns-row"]');
    expect(grid!.className).toContain("grid-cols-1 md:grid-cols-3");
  });

  it("applies correct grid class for 4 columns", () => {
    const fourCols = [
      ...sampleColumns,
      { id: "c3", title: "Col3", links: [] as FooterLink[] },
      { id: "c4", title: "Col4", links: [] as FooterLink[] },
    ];
    const { container } = render(<RootLayout columns={fourCols} />);
    const grid = container.querySelector('[data-slot="footer-columns-row"]');
    expect(grid!.className).toContain(
      "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    );
  });

  it("clamps grid to max 4 columns when more than 4 provided", () => {
    const fiveCols = [
      ...sampleColumns,
      { id: "c3", title: "Col3", links: [] as FooterLink[] },
      { id: "c4", title: "Col4", links: [] as FooterLink[] },
      { id: "c5", title: "Col5", links: [] as FooterLink[] },
    ];
    const { container } = render(<RootLayout columns={fiveCols} />);
    const grid = container.querySelector('[data-slot="footer-columns-row"]');
    expect(grid!.className).toContain(
      "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    );
  });

  it("renders partners section when partners provided with items", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByTestId("footer-center")).toBeInTheDocument();
    expect(screen.getByText("Our Partners")).toBeInTheDocument();
    const partnerLinks = screen.getAllByTestId("footer-partner-logo");
    expect(partnerLinks).toHaveLength(2);
  });

  it("does not render partners section when partners has empty items", () => {
    render(<RootLayout partners={{ items: [] }} />);
    expect(screen.queryByTestId("footer-center")).not.toBeInTheDocument();
  });

  it("renders copyright text", () => {
    render(<RootLayout {...fullProps} />);
    expect(
      screen.getByText("\u00a9 2026 Test Corp. All rights reserved."),
    ).toBeInTheDocument();
  });

  it("renders legal links in bottom section", () => {
    render(<RootLayout {...fullProps} />);
    const legalLinks = screen.getAllByTestId("footer-legal-link");
    expect(legalLinks).toHaveLength(3);
  });

  it("renders language selector when provided", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByTestId("footer-language-selector")).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("does not render language selector when not provided", () => {
    render(<RootLayout copyright="\u00a9 2026" />);
    expect(
      screen.queryByTestId("footer-language-selector"),
    ).not.toBeInTheDocument();
  });

  it("does not render language selector when languages is empty", () => {
    render(
      <RootLayout
        copyright="\u00a9 2026"
        languageSelector={{
          currentLanguage: { code: "en", label: "English" },
          languages: [],
        }}
      />,
    );
    expect(
      screen.queryByTestId("footer-language-selector"),
    ).not.toBeInTheDocument();
  });

  it("renders wave with custom colors through RootLayout", () => {
    render(<RootLayout waveColor="#abc" waveBackgroundColor="#def" />);
    const wave = document.querySelector('[data-slot="footer-wave"]');
    expect(wave).toBeInTheDocument();
    const path = wave!.querySelector("path");
    expect(path).toHaveAttribute("fill", "#abc");
  });

  it("renders FooterBottomSection with all sub-components", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByTestId("footer-bottom")).toBeInTheDocument();
    expect(screen.getByTestId("footer-copyright")).toBeInTheDocument();
    expect(screen.getByTestId("footer-legal-links")).toBeInTheDocument();
    expect(screen.getByTestId("footer-language-selector")).toBeInTheDocument();
  });

  it("renders contact section with title", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByText("Contact Us")).toBeInTheDocument();
    expect(screen.getByText("info@test.com")).toBeInTheDocument();
  });

  it("does not render contact when contact.content is undefined", () => {
    render(
      <RootLayout
        contact={{ title: "Should not show" }}
        socialMedia={{
          links: [{ id: "s1", name: "FB", href: "#", iconId: "fb" }],
        }}
      />,
    );
    expect(screen.queryByTestId("footer-contact")).not.toBeInTheDocument();
  });

  it("renders social media links when socialMedia provided", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByText("Follow Us")).toBeInTheDocument();
    expect(screen.getAllByTestId("footer-social-media-link")).toHaveLength(2);
  });

  it("renders app download buttons when appDownloads provided", () => {
    render(<RootLayout {...fullProps} />);
    expect(screen.getByText("Download App")).toBeInTheDocument();
    expect(screen.getAllByTestId("footer-app-download-button")).toHaveLength(2);
  });

  it("uses key from column.id for column mapping", () => {
    const cols: FooterColumn[] = [
      {
        id: "unique-key",
        title: "Test",
        links: [{ id: "x", label: "X", href: "/x" }],
      },
    ];
    const { container } = render(<RootLayout columns={cols} />);
    const columns = container.querySelectorAll('[data-slot="footer-column"]');
    expect(columns).toHaveLength(1);
  });

  it("renders without any optional sections", () => {
    render(<RootLayout />);
    expect(screen.queryByTestId("footer-top-row")).not.toBeInTheDocument();
    expect(screen.queryByTestId("footer-columns-row")).not.toBeInTheDocument();
    expect(screen.queryByTestId("footer-center")).not.toBeInTheDocument();
    expect(screen.queryByTestId("footer-copyright")).not.toBeInTheDocument();
  });

  it("hasTop is true when only socialMedia has links", () => {
    render(
      <RootLayout
        socialMedia={{
          links: [{ id: "s1", name: "FB", href: "#", iconId: "fb" }],
        }}
      />,
    );
    expect(screen.getByTestId("footer-top-row")).toBeInTheDocument();
  });

  it("hasTop is true when only appDownloads has buttons", () => {
    render(
      <RootLayout
        appDownloads={{
          buttons: [
            {
              id: "a1",
              label: "App",
              href: "#",
              iconId: "ai",
              platform: "app-store",
            },
          ],
        }}
      />,
    );
    expect(screen.getByTestId("footer-top-row")).toBeInTheDocument();
  });

  it("does not render contact sub-section when contact.content is null", () => {
    render(
      <RootLayout
        contact={{ title: "No Content" }}
        socialMedia={{
          links: [{ id: "s1", name: "FB", href: "#", iconId: "fb" }],
        }}
      />,
    );
    expect(screen.queryByTestId("footer-contact")).not.toBeInTheDocument();
    expect(screen.getByTestId("footer-social-media")).toBeInTheDocument();
  });

  it("does not render social sub-section when links is empty", () => {
    render(
      <RootLayout
        contact={{ title: "Contact", content: <span>test</span> }}
        socialMedia={{ links: [] }}
      />,
    );
    expect(screen.getByTestId("footer-contact")).toBeInTheDocument();
    expect(screen.queryByTestId("footer-social-media")).not.toBeInTheDocument();
  });

  it("does not render appDownloads sub-section when buttons is empty", () => {
    render(
      <RootLayout
        contact={{ title: "Contact", content: <span>test</span> }}
        appDownloads={{ buttons: [] }}
      />,
    );
    expect(screen.getByTestId("footer-contact")).toBeInTheDocument();
    expect(
      screen.queryByTestId("footer-app-downloads"),
    ).not.toBeInTheDocument();
  });
});
