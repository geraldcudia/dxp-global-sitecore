import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Header } from "./Header";

jest.mock("../../../assets/icons/DynamicIcon", () => ({
  DynamicIcon: ({
    name,
    className,
    "aria-hidden": ariaHidden,
  }: {
    name?: string;
    className?: string;
    "aria-hidden"?: boolean;
  }) => (
    <span data-testid={`icon-${name ?? "unknown"}`} className={className} aria-hidden={ariaHidden}>
      {name}
    </span>
  ),
}));

describe("Header Atom", () => {
  describe("rendering", () => {
    it("renders the header container with correct tag", () => {
      render(<Header />);
      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("renders global and language texts", () => {
      render(<Header globalText="World" languageText="JA" languages={[]} />);
      expect(screen.getByText("World")).toBeInTheDocument();
      expect(screen.getByText("JA")).toBeInTheDocument();
    });

    it("renders the logo", () => {
      render(<Header />);
      expect(screen.getByTestId("icon-minor-hotels-logo")).toBeInTheDocument();
    });

    it("renders custom logo when logo prop is provided", () => {
      render(<Header logo={<span data-testid="custom-logo">MyLogo</span>} />);
      expect(screen.getByTestId("custom-logo")).toBeInTheDocument();
      expect(screen.queryByTestId("icon-minor-hotels-logo")).not.toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { container } = render(<Header className="my-test-header" />);
      expect(container.firstElementChild!.className).toContain("my-test-header");
    });
  });

  describe("logged-out state (default)", () => {
    it("displays profile icon and login text", () => {
      render(<Header loginText="Sign In" />);
      expect(screen.getByTestId("icon-profile")).toBeInTheDocument();
      expect(screen.getByText("Sign In")).toBeInTheDocument();
    });

    it("triggers onLogin callback when login button is clicked", () => {
      const onLogin = jest.fn();
      render(<Header onLogin={onLogin} />);
      const loginButton = screen.getByRole("button", { name: /login/i });
      fireEvent.click(loginButton);
      expect(onLogin).toHaveBeenCalledTimes(1);
    });

    it("renders my bookings button when myBookingsText is provided and triggers onMyBookingsClick", () => {
      const onMyBookingsClick = jest.fn();
      render(<Header myBookingsText="Find Bookings" onMyBookingsClick={onMyBookingsClick} />);
      const bookingBtn = screen.getByRole("button", { name: "Find Bookings" });
      expect(bookingBtn).toBeInTheDocument();
      fireEvent.click(bookingBtn);
      expect(onMyBookingsClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("logged-in state", () => {
    it("displays member tier initials inside the badge and username", () => {
      render(<Header isLoggedIn={true} username="John" memberTier="Platinum" />);
      expect(screen.getByText("P")).toBeInTheDocument();
      expect(screen.getByText("Hi, John")).toBeInTheDocument();
      expect(screen.queryByText("Login")).not.toBeInTheDocument();
      expect(screen.queryByTestId("icon-profile")).not.toBeInTheDocument();
    });

    it("triggers onLogout callback when user info is clicked", () => {
      const onLogout = jest.fn();
      render(<Header isLoggedIn={true} username="John" onLogout={onLogout} />);
      const profileButton = screen.getByRole("button", { name: /hi, john/i });
      fireEvent.click(profileButton);
      expect(onLogout).toHaveBeenCalledTimes(1);
    });
  });

  describe("interactions", () => {
    it("triggers onMenuClick when the hamburger button is clicked", () => {
      const onMenuClick = jest.fn();
      render(<Header onMenuClick={onMenuClick} />);
      const menuButton = screen.getByRole("button", { name: /menu/i });
      fireEvent.click(menuButton);
      expect(onMenuClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("language selector dropdown", () => {
    it("displays the active language label", () => {
      render(<Header currentLanguage="en" />);
      expect(screen.getByText("EN")).toBeInTheDocument();
    });

    it("opens the language dropdown on click", () => {
      render(<Header />);
      const selectButton = screen.getByRole("button", { name: /select language/i });
      fireEvent.click(selectButton);
      expect(screen.getByRole("button", { name: "TH" })).toBeInTheDocument();
    });

    it("triggers onLanguageChange and closes when a language is clicked", () => {
      const onLanguageChange = jest.fn();
      render(<Header onLanguageChange={onLanguageChange} />);
      const selectButton = screen.getByRole("button", { name: /select language/i });
      fireEvent.click(selectButton);
      const thOption = screen.getByRole("button", { name: "TH" });
      fireEvent.click(thOption);
      expect(onLanguageChange).toHaveBeenCalledWith("th");
      expect(screen.queryByRole("button", { name: "TH" })).not.toBeInTheDocument();
    });

    it("closes the dropdown when clicking outside", () => {
      render(<Header />);
      const selectButton = screen.getByRole("button", { name: /select language/i });
      fireEvent.click(selectButton);
      expect(screen.getByRole("button", { name: "TH" })).toBeInTheDocument();
      fireEvent.mouseDown(document.body);
      expect(screen.queryByRole("button", { name: "TH" })).not.toBeInTheDocument();
    });
  });

  describe("themes and custom links", () => {
    it("applies correct bg class for dark theme", () => {
      const { container } = render(<Header theme="dark" />);
      expect(container.firstElementChild!.className).toContain("bg-[#13213c]");
    });

    it("applies correct bg class for light theme", () => {
      const { container } = render(<Header theme="light" />);
      expect(container.firstElementChild!.className).toContain("bg-[#f5f5f5]");
    });

    it("applies bg-transparent class for transparent theme", () => {
      const { container } = render(<Header theme="transparent" />);
      expect(container.firstElementChild!.className).toContain("bg-transparent");
    });

    it("renders custom myBookingLink node when provided", () => {
      render(<Header myBookingLink={<span data-testid="custom-booking">Custom Bookings</span>} />);
      expect(screen.getByTestId("custom-booking")).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "My Bookings" })).not.toBeInTheDocument();
    });

    it("renders custom loginLink node when provided", () => {
      render(<Header loginLink={<span data-testid="custom-login">Custom Login</span>} />);
      expect(screen.getByTestId("custom-login")).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Login" })).not.toBeInTheDocument();
    });
  });
});
