import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchPromoCode } from "./search-promo-code";

jest.mock("@mhadm/ui-kit/assets/icons", () => ({
  DynamicIcon: ({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  ),
}));

describe("SearchPromoCode", () => {
  const defaultProps = {
    promoCode: "",
    appliedPromo: null,
    onPromoChange: jest.fn(),
    onApplyPromo: jest.fn(),
    variant: "light" as const,
    activeDropdown: null,
    setActiveDropdown: jest.fn(),
    dropdownRef: React.createRef<HTMLDivElement>(),
    label: "Promo Code",
  };

  it("renders with default label when not active and no applied promo", () => {
    render(<SearchPromoCode {...defaultProps} />);
    expect(screen.getByRole("button", { name: "Promo Code" })).toBeInTheDocument();
  });

  it("renders with applied promo label", () => {
    render(<SearchPromoCode {...defaultProps} appliedPromo="WINTER20" />);
    expect(
      screen.getByRole("button", { name: "Promo: WINTER20" })
    ).toBeInTheDocument();
  });

  it("calls setActiveDropdown when toggle button is clicked", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchPromoCode {...defaultProps} setActiveDropdown={setActiveDropdown} />
    );

    await user.click(screen.getByRole("button", { name: "Promo Code" }));
    expect(setActiveDropdown).toHaveBeenCalledWith("promo");
  });

  it("renders input field and buttons when dropdown is active", () => {
    render(<SearchPromoCode {...defaultProps} activeDropdown="promo" promoCode="TEST" />);

    expect(screen.getByPlaceholderText("Enter promo code")).toHaveValue("TEST");
    expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
  });

  it("calls onPromoChange on input change", async () => {
    const user = userEvent.setup();
    const onPromoChange = jest.fn();
    render(
      <SearchPromoCode
        {...defaultProps}
        activeDropdown="promo"
        onPromoChange={onPromoChange}
      />
    );

    const input = screen.getByPlaceholderText("Enter promo code");
    await user.type(input, "A");
    expect(onPromoChange).toHaveBeenCalledWith("A");
  });

  it("calls onApplyPromo and closes dropdown on apply button click", async () => {
    const user = userEvent.setup();
    const onApplyPromo = jest.fn();
    const setActiveDropdown = jest.fn();
    render(
      <SearchPromoCode
        {...defaultProps}
        activeDropdown="promo"
        promoCode="winter"
        onApplyPromo={onApplyPromo}
        setActiveDropdown={setActiveDropdown}
      />
    );

    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(onApplyPromo).toHaveBeenCalledWith("WINTER");
    expect(setActiveDropdown).toHaveBeenCalledWith(null);
  });

  it("closes dropdown on close button click", async () => {
    const user = userEvent.setup();
    const setActiveDropdown = jest.fn();
    render(
      <SearchPromoCode
        {...defaultProps}
        activeDropdown="promo"
        setActiveDropdown={setActiveDropdown}
      />
    );

    const closeBtn = screen.getByRole("button", { name: "close" });
    await user.click(closeBtn);
    expect(setActiveDropdown).toHaveBeenCalledWith(null);
  });
});
