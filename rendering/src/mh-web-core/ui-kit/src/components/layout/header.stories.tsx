import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import { Header } from "./Header";

const meta = {
  title: "Layout/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The main header component for Minor Hotels. Supports light and dark themes (both with transparent background), logged-in/logged-out states, and big (140px height) / small (78px compact height) sizes. Built as a stateless controlled component for maximum flexibility and clean state management.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: "inline-radio",
      options: ["light", "dark"],
      description: "Color theme for background and text contrast",
    },
    size: {
      control: "inline-radio",
      options: ["big", "small"],
      description:
        "Height size variant: 'big' (140px on desktop) or 'small' (78px desktop compact).",
    },
    position: {
      control: "inline-radio",
      options: ["block", "overlay", "sticky"],
      description:
        "Layout positioning mode: 'block' (takes layout space), 'overlay' (renders absolute on top of content), or 'sticky' (sticky top navigation).",
    },
    isLoggedIn: {
      control: "boolean",
      description: "Simulates whether user is authenticated or guest",
    },
    username: {
      control: "text",
      description: "Logged-in user's name",
    },
    memberTier: {
      control: "text",
      description:
        "Member tier code (S=Silver, G=Gold, P=Platinum, T=Titanium)",
    },
    memberBalance: {
      control: "text",
      description: "Member discovery dollars balance",
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

const MOCK_NAV_ITEMS = [
  { label: "Destinations", href: "#destinations" },
  { label: "Dining", href: "#dining" },
  { label: "Explore", href: "#explore" },
  { label: "Our Brands", href: "#our-brands" },
  { label: "Offers", href: "#offers" },
  { label: "Minor DISCOVERY", href: "#minor-discovery" },
];

// Interactive controlled component to demonstrate the selector states in Storybook
const HeaderInteractive = (args: React.ComponentProps<typeof Header>) => {
  const [lang, setLang] = useState("en");
  const [curr, setCurr] = useState("USD");
  const [loggedIn, setLoggedIn] = useState(args.isLoggedIn);

  // Layout wrapper to simulate scroll and dark/light body context properly
  const isDarkTheme = args.theme === "dark";
  const bodyBgClass = isDarkTheme
    ? "bg-base-brand text-white"
    : "bg-gray-50 text-gray-900";

  return (
    <div
      className={`w-full min-h-[150vh] ${bodyBgClass} transition-colors duration-200`}
    >
      <Header
        {...args}
        currentLanguage={lang}
        currentCurrency={curr}
        isLoggedIn={loggedIn}
        onLanguageChange={(l) => {
          setLang(l);
          args.onLanguageChange?.(l);
        }}
        onCurrencyChange={(c) => {
          setCurr(c);
          args.onCurrencyChange?.(c);
        }}
        onLogin={() => {
          setLoggedIn(true);
          args.onLogin?.();
        }}
        onLogout={() => {
          setLoggedIn(false);
          args.onLogout?.();
        }}
      />

      {/* Mock Page Content below the header */}
      <div
        className={`p-8 md:p-16 max-w-4xl mx-auto space-y-12 ${args.position === "overlay" ? (args.size === "big" ? "pt-[180px]" : "pt-[110px]") : ""}`}
      >
        <section className="space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20">
            Interactive Storybook Demo
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            {args.position === "overlay"
              ? "Overlay Header Mode"
              : "Block Header Mode"}{" "}
            ({args.theme === "dark" ? "Dark Theme" : "Light Theme"})
          </h1>
          <p className="text-lg opacity-85 leading-relaxed">
            This is a mock page layout to demonstrate how the header interacts
            with content below it. Scroll down the page to observe the scrolling
            and layout behavior.
          </p>
        </section>

        {/* Beautiful stylized mock content blocks */}
        <div className="h-64 rounded-xl bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-purple-500/20 border border-current/10 flex items-center justify-center p-6 text-center">
          <span className="font-semibold text-lg opacity-90">
            Mock Hero Banner / Content Bleeding Under Header
          </span>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">
            Scroll-activated Layout Context
          </h2>
          <p className="opacity-80 leading-relaxed">
            The header&apos;s background is transparent by design. In{" "}
            <strong>Overlay</strong> mode, the content starts at the very top of
            the page under the absolute header, allowing background gradients or
            hero images to bleed cleanly underneath. In <strong>Block</strong>{" "}
            mode, the header occupies its own physical layout height (
            {args.size === "big" ? "140px" : "78px"}) and pushes subsequent page
            content down.
          </p>
        </section>

        <div className="space-y-6 pb-20">
          <div className="h-40 rounded-lg bg-current/5 border border-current/10 p-6 flex flex-col justify-center">
            <span className="font-semibold">Mock Feature Block 1</span>
            <span className="text-sm opacity-70 mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </span>
          </div>
          <div className="h-40 rounded-lg bg-current/5 border border-current/10 p-6 flex flex-col justify-center">
            <span className="font-semibold">Mock Feature Block 2</span>
            <span className="text-sm opacity-70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LightGuestBig: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "light",
    size: "big",
    position: "block",
    isLoggedIn: false,
    navItems: MOCK_NAV_ITEMS,
  },
};

export const DarkGuestBig: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "dark",
    size: "big",
    position: "block",
    isLoggedIn: false,
    navItems: MOCK_NAV_ITEMS,
  },
};

export const LightMemberBig: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "light",
    size: "big",
    position: "block",
    isLoggedIn: true,
    username: "James",
    memberTier: "Silver",
    memberBalance: "D$ 450.00",
    navItems: MOCK_NAV_ITEMS,
  },
};

export const DarkMemberBig: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "dark",
    size: "big",
    position: "block",
    isLoggedIn: true,
    username: "James Watson",
    memberTier: "Titanium",
    memberBalance: "D$ 1,250.00",
    navItems: MOCK_NAV_ITEMS,
  },
};

export const LightGuestSmall: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "light",
    size: "small",
    position: "block",
    isLoggedIn: false,
  },
};

export const DarkMemberSmall: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "dark",
    size: "small",
    position: "block",
    isLoggedIn: true,
    username: "James Watson",
    memberTier: "Gold",
    memberBalance: "D$ 680.00",
  },
};

export const DarkOverlayBig: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "dark",
    size: "big",
    position: "overlay",
    isLoggedIn: true,
    username: "James Watson",
    memberTier: "Titanium",
    memberBalance: "D$ 1,250.00",
    navItems: MOCK_NAV_ITEMS,
  },
};

export const LightBlockSmall: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    theme: "light",
    size: "small",
    position: "block",
    isLoggedIn: false,
  },
};
