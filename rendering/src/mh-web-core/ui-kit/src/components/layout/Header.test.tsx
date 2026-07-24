import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Link from "next/link";
import { Header } from "./Header";

jest.mock("next/link", () => {
  const MockLink = React.forwardRef<HTMLAnchorElement, any>(
    (
      { href, children, className, "aria-label": ariaLabel, onClick, ...rest },
      ref,
    ) => (
      <a
        ref={ref}
        href={href}
        className={className}
        aria-label={ariaLabel}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    ),
  );
  MockLink.displayName = "MockLink";
  return MockLink;
});

jest.mock("../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({
    name,
    className,
    "aria-hidden": ariaHidden,
  }: {
    name?: string;
    className?: string;
    "aria-hidden"?: boolean;
  }) => (
    <span
      data-testid={`icon-${name ?? "unknown"}`}
      className={className}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  ),
}));

const defaultLanguages = [
  { label: "EN", value: "en" },
  { label: "TH", value: "th" },
];
const defaultCurrencies = [
  { label: "USD", value: "USD" },
  { label: "THB", value: "THB" },
];

function renderHeader(props: React.ComponentProps<typeof Header> = {}) {
  return render(
    <Header
      languages={defaultLanguages}
      currencies={defaultCurrencies}
      {...props}
    />,
  );
}

async function openMobileMenu() {
  const user = userEvent.setup();
  const hamburger = screen.getAllByLabelText("Toggle menu");
  await user.click(hamburger[0]);
  return user;
}

describe("Header", () => {
  afterEach(() => {
    document.body.style.overflow = "";
  });

  describe("rendering", () => {
    it("renders the header element", () => {
      renderHeader();
      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("renders the logo link pointing to /", () => {
      renderHeader();
      const links = screen.getAllByLabelText("Minor Hotels logo");
      links.forEach((link) => {
        expect(link).toHaveAttribute("href", "/");
      });
    });

    it("renders default DynamicIcon logo when no logo prop", () => {
      renderHeader();
      expect(
        screen.getAllByTestId("icon-minor-hotels-logo").length,
      ).toBeGreaterThan(0);
    });

    it("renders custom logo when logo prop is provided", () => {
      renderHeader({ logo: <span data-testid="custom-logo">MyLogo</span> });
      expect(screen.getAllByTestId("custom-logo").length).toBeGreaterThan(0);
      expect(
        screen.queryByTestId("icon-minor-hotels-logo"),
      ).not.toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { container } = renderHeader({ className: "my-custom-class" });
      expect(container.firstElementChild!.className).toContain(
        "my-custom-class",
      );
    });

    it("renders the Toggle menu button", () => {
      renderHeader();
      expect(screen.getAllByLabelText("Toggle menu").length).toBeGreaterThan(0);
    });
  });

  describe("logged-out state", () => {
    it("shows My Bookings button on desktop by default", () => {
      renderHeader();
      expect(screen.getByText("My Bookings")).toBeInTheDocument();
    });

    it("shows Login button on desktop by default", () => {
      renderHeader();
      expect(screen.getByText("Login")).toBeInTheDocument();
    });

    it("shows mobile login button (profile icon)", () => {
      renderHeader();
      expect(screen.getByLabelText("Log in")).toBeInTheDocument();
    });

    it("renders custom myBookingText and loginText", () => {
      renderHeader({ myBookingText: "Reservations", loginText: "Sign In" });
      expect(screen.getByText("Reservations")).toBeInTheDocument();
      expect(screen.getByText("Sign In")).toBeInTheDocument();
    });

    it("calls onLogin when desktop Login button is clicked", async () => {
      const user = userEvent.setup();
      const onLogin = jest.fn();
      renderHeader({ onLogin });
      const buttons = screen.getAllByText("Login");
      await user.click(buttons[buttons.length - 1]);
      expect(onLogin).toHaveBeenCalledTimes(1);
    });

    it("calls onBookingsClick when My Bookings button is clicked", async () => {
      const user = userEvent.setup();
      const onBookingsClick = jest.fn();
      renderHeader({ onBookingsClick });
      await user.click(screen.getByText("My Bookings"));
      expect(onBookingsClick).toHaveBeenCalledTimes(1);
    });

    it("renders custom myBookingLink instead of default button", () => {
      renderHeader({
        myBookingLink: (
          <Link href="/bookings" data-testid="custom-booking">
            Book Now
          </Link>
        ),
      });
      expect(screen.getByTestId("custom-booking")).toBeInTheDocument();
      expect(screen.queryByText("My Bookings")).not.toBeInTheDocument();
    });

    it("renders custom loginLink instead of default button", () => {
      renderHeader({
        loginLink: (
          <Link href="/signin" data-testid="custom-login">
            Sign In
          </Link>
        ),
      });
      expect(screen.getByTestId("custom-login")).toBeInTheDocument();
      expect(screen.queryByText("Login")).not.toBeInTheDocument();
    });
  });

  describe("logged-in state", () => {
    it("shows username on desktop", () => {
      renderHeader({ isLoggedIn: true, username: "John Doe" });
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("shows member tier badge", () => {
      renderHeader({ isLoggedIn: true, memberTier: "G" });
      const badges = screen.getAllByText("G");
      expect(badges.length).toBeGreaterThan(0);
    });

    it("shows member balance on desktop", () => {
      renderHeader({ isLoggedIn: true, memberBalance: "1,250 pts" });
      expect(screen.getByText("1,250 pts")).toBeInTheDocument();
    });

    it("does not show Login or My Bookings buttons on desktop", () => {
      renderHeader({ isLoggedIn: true, username: "Jane" });
      expect(screen.queryByText("Login")).not.toBeInTheDocument();
      expect(screen.queryByText("My Bookings")).not.toBeInTheDocument();
    });

    it("does not show mobile login button when logged in", () => {
      renderHeader({ isLoggedIn: true, username: "Jane" });
      expect(screen.queryByLabelText("Log in")).not.toBeInTheDocument();
    });

    it("shows mobile greeting with username when logged in and menu open", async () => {
      renderHeader({ isLoggedIn: true, username: "Jane" });
      await openMobileMenu();
      expect(screen.getByText("Hi, Jane")).toBeInTheDocument();
    });
  });

  describe("support link", () => {
    it("renders support link as an anchor with label and href", () => {
      renderHeader({
        supportLink: { label: "Help Center", href: "/help" },
      });
      const links = screen.getAllByText("Help Center");
      expect(links.length).toBeGreaterThan(0);
      links.forEach((link) => {
        expect(link).toHaveAttribute("href", "/help");
      });
    });

    it("renders custom ReactNode support link", () => {
      renderHeader({
        supportLink: (
          <Link href="/support" data-testid="custom-support">
            Custom Help
          </Link>
        ),
      });
      expect(screen.getByTestId("custom-support")).toBeInTheDocument();
    });
  });

  describe("language selector", () => {
    it("displays the current language label", () => {
      renderHeader({ currentLanguage: "en" });
      expect(screen.getAllByText("EN").length).toBeGreaterThan(0);
    });

    it("opens language dropdown on click", async () => {
      const user = userEvent.setup();
      renderHeader();
      const buttons = screen.getAllByLabelText("Select language");
      await user.click(buttons[0]);
      expect(screen.getByText("TH")).toBeInTheDocument();
    });

    it("calls onLanguageChange when a language is selected", async () => {
      const user = userEvent.setup();
      const onLanguageChange = jest.fn();
      renderHeader({ onLanguageChange });
      const langButtons = screen.getAllByLabelText("Select language");
      await user.click(langButtons[0]);
      const thOption = screen.getByText("TH");
      await user.click(thOption);
      expect(onLanguageChange).toHaveBeenCalledWith("th");
    });

    it("shows language label in mobile utilities section when menu is open", async () => {
      renderHeader({
        languages: defaultLanguages,
        currentLanguage: "en",
      });
      await openMobileMenu();
      expect(screen.getByText("Language (EN)")).toBeInTheDocument();
    });
  });

  describe("currency selector", () => {
    it("displays the current currency label", () => {
      renderHeader({ currentCurrency: "USD" });
      expect(screen.getAllByText("USD").length).toBeGreaterThan(0);
    });

    it("opens currency dropdown on click", async () => {
      const user = userEvent.setup();
      renderHeader();
      const buttons = screen.getAllByLabelText("Select currency");
      await user.click(buttons[0]);
      expect(screen.getByText("THB")).toBeInTheDocument();
    });

    it("calls onCurrencyChange when a currency is selected", async () => {
      const user = userEvent.setup();
      const onCurrencyChange = jest.fn();
      renderHeader({ onCurrencyChange });
      const currButtons = screen.getAllByLabelText("Select currency");
      await user.click(currButtons[0]);
      const thbOption = screen.getByText("THB");
      await user.click(thbOption);
      expect(onCurrencyChange).toHaveBeenCalledWith("THB");
    });

    it("shows currency label in mobile utilities section when menu is open", async () => {
      renderHeader({
        currencies: defaultCurrencies,
        currentCurrency: "USD",
      });
      await openMobileMenu();
      expect(screen.getByText("Currency (USD)")).toBeInTheDocument();
    });
  });

  describe("mobile menu", () => {
    it("opens mobile menu when hamburger is clicked", async () => {
      renderHeader();
      await openMobileMenu();
      expect(screen.getByText("UTILITIES")).toBeInTheDocument();
    });

    it("locks body scroll when mobile menu is open", async () => {
      renderHeader();
      await openMobileMenu();
      expect(document.body.style.overflow).toBe("hidden");
    });

    it("restores body scroll when mobile menu is closed", async () => {
      renderHeader();
      const user = await openMobileMenu();
      expect(document.body.style.overflow).toBe("hidden");
      const closeButtons = screen.getAllByLabelText("Toggle menu");
      await user.click(closeButtons[0]);
      expect(document.body.style.overflow).toBe("");
    });

    it("calls onLogin when mobile login button is clicked in menu", async () => {
      const onLogin = jest.fn();
      renderHeader({ onLogin });
      const user = await openMobileMenu();
      const loginButtons = screen.getAllByText("Login");
      await user.click(loginButtons[loginButtons.length - 1]);
      expect(onLogin).toHaveBeenCalled();
    });

    it("calls onLogout when mobile sign out button is clicked", async () => {
      const onLogout = jest.fn();
      renderHeader({ isLoggedIn: true, username: "Jane", onLogout });
      const user = await openMobileMenu();
      await user.click(screen.getByText("sign out"));
      expect(onLogout).toHaveBeenCalledTimes(1);
    });

    it("renders mobile nav items when menu is open", async () => {
      renderHeader({
        navItems: [
          { label: "Destinations", href: "/destinations" },
          { label: "Dining", href: "/dining" },
        ],
      });
      await openMobileMenu();
      expect(screen.getAllByText("Destinations").length).toBeGreaterThanOrEqual(
        1,
      );
      expect(screen.getAllByText("Dining").length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("nav items", () => {
    it("renders desktop navigation when navItems are provided", () => {
      renderHeader({
        navItems: [
          { label: "Destinations", href: "/destinations" },
          { label: "Dining", href: "/dining" },
        ],
      });
      expect(screen.getAllByText("Destinations").length).toBeGreaterThanOrEqual(
        1,
      );
      expect(screen.getAllByText("Dining").length).toBeGreaterThanOrEqual(1);
    });

    it("does not render nav bar when navItems is empty", () => {
      renderHeader({ navItems: [] });
      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });

    it("does not render nav bar when navItems is not provided", () => {
      renderHeader();
      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });

    it("renders nav items as links with correct href", () => {
      renderHeader({
        navItems: [{ label: "Spa", href: "/spa" }],
      });
      const spaLinks = screen.getAllByText("Spa");
      spaLinks.forEach((el) => {
        expect(el.closest("a")).toHaveAttribute("href", "/spa");
      });
    });

    it("renders customRender nav items without wrapping in a tag", () => {
      renderHeader({
        navItems: [{ label: "CustomNav", customRender: true }],
      });
      const customs = screen.getAllByText("CustomNav");
      const divCustom = customs.find((el) => el.tagName === "DIV");
      expect(divCustom).toBeDefined();
    });
  });

  describe("theme", () => {
    it("applies light theme background by default", () => {
      const { container } = renderHeader({ theme: "light" });
      expect(container.firstElementChild!.className).toContain("bg-white");
    });

    it("applies dark theme transparent background", () => {
      const { container } = renderHeader({ theme: "dark" });
      expect(container.firstElementChild!.className).toContain(
        "bg-transparent",
      );
    });
  });

  describe("position", () => {
    it("applies relative positioning by default (block)", () => {
      const { container } = renderHeader();
      expect(container.firstElementChild!.className).toContain("relative");
    });

    it("applies absolute positioning for overlay", () => {
      const { container } = renderHeader({ position: "overlay" });
      expect(container.firstElementChild!.className).toContain("absolute");
    });

    it("applies fixed positioning for sticky", () => {
      const { container } = renderHeader({ position: "sticky" });
      expect(container.firstElementChild!.className).toContain("fixed");
    });

    it("renders a spacer div for sticky position", () => {
      const { container } = renderHeader({ position: "sticky" });
      const spacer = container.children[1];
      expect(spacer).toBeDefined();
      expect(spacer!.className).toContain("h-16");
    });

    it("does not render a spacer div for non-sticky positions", () => {
      const { container } = renderHeader({ position: "block" });
      expect(container.children.length).toBe(1);
    });
  });

  describe("size", () => {
    it("applies big size dimensions to desktop logo", () => {
      renderHeader({ size: "big", logo: <span data-testid="custom-logo" /> });
      const logos = screen.getAllByTestId("custom-logo");
      const desktopLogo = logos[logos.length - 1];
      const logoWrapper = desktopLogo.closest("div");
      expect(logoWrapper!.className).toContain("md:h-[80px]");
    });

    it("applies small size dimensions to desktop logo", () => {
      renderHeader({ size: "small", logo: <span data-testid="custom-logo" /> });
      const logos = screen.getAllByTestId("custom-logo");
      const desktopLogo = logos[logos.length - 1];
      const logoWrapper = desktopLogo.closest("div");
      expect(logoWrapper!.className).toContain("md:h-[62px]");
    });
  });

  describe("click outside closes dropdowns", () => {
    it("closes language dropdown when clicking outside", async () => {
      const user = userEvent.setup();
      renderHeader();
      const langButton = screen.getAllByLabelText("Select language")[0];
      await user.click(langButton);
      expect(screen.getByText("TH")).toBeInTheDocument();
      await user.click(document.body);
      expect(screen.queryByText("TH")).not.toBeInTheDocument();
    });

    it("closes currency dropdown when clicking outside", async () => {
      const user = userEvent.setup();
      renderHeader();
      const currButton = screen.getAllByLabelText("Select currency")[0];
      await user.click(currButton);
      expect(screen.getByText("THB")).toBeInTheDocument();
      await user.click(document.body);
      expect(screen.queryByText("THB")).not.toBeInTheDocument();
    });

    it("closes language dropdown when currency is opened", async () => {
      const user = userEvent.setup();
      renderHeader();
      const langButton = screen.getAllByLabelText("Select language")[0];
      await user.click(langButton);
      expect(screen.getByText("TH")).toBeInTheDocument();
      const currButton = screen.getAllByLabelText("Select currency")[0];
      await user.click(currButton);
      expect(screen.queryByText("TH")).not.toBeInTheDocument();
    });
  });

  describe("DynamicIcon usage", () => {
    it("renders profile icon for logged-in user", () => {
      renderHeader({ isLoggedIn: true, username: "Jane" });
      expect(screen.getAllByTestId("icon-profile").length).toBeGreaterThan(0);
    });

    it("renders profile icon for desktop login area", () => {
      renderHeader();
      expect(screen.getAllByTestId("icon-profile").length).toBeGreaterThan(0);
    });

    it("renders arrow-forward icon in mobile menu", async () => {
      renderHeader();
      await openMobileMenu();
      expect(screen.getByTestId("icon-arrow-forward")).toBeInTheDocument();
    });

    it("renders help icon in mobile utilities", async () => {
      renderHeader();
      await openMobileMenu();
      expect(screen.getByTestId("icon-help")).toBeInTheDocument();
    });

    it("renders language icon in mobile utilities", async () => {
      renderHeader();
      await openMobileMenu();
      expect(screen.getByTestId("icon-language")).toBeInTheDocument();
    });

    it("renders currency icon in mobile utilities", async () => {
      renderHeader();
      await openMobileMenu();
      expect(screen.getByTestId("icon-currency")).toBeInTheDocument();
    });
  });
});
