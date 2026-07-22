import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DiscoveryModal } from "./discovery-modal";

describe("DiscoveryModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    onApply: jest.fn(),
    maxAmount: 300,
    currentAmount: 300,
    exchangeRate: 30,
    currency: "THB",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(
      <DiscoveryModal {...defaultProps} isOpen={false} />
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders title and options when open", async () => {
    render(<DiscoveryModal {...defaultProps} />);
    await screen.findByText("Use Discovery Dollars");
    expect(screen.getByText("Use Discovery Dollars")).toBeInTheDocument();
    expect(screen.getByText("D$ 300")).toBeInTheDocument();
    expect(screen.getByText("D$ 150")).toBeInTheDocument();
    expect(screen.getByText("Custom")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(<DiscoveryModal {...defaultProps} onClose={onClose} />);
    await screen.findByText("Use Discovery Dollars");
    await user.click(screen.getByLabelText("Close modal"));
    expect(onClose).toHaveBeenCalled();
  });

  it("calls onApply with maxAmount when max option is selected and Apply clicked", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(<DiscoveryModal {...defaultProps} onApply={onApply} />);
    await screen.findByText("Use Discovery Dollars");
    await user.click(screen.getByText("Apply"));
    expect(onApply).toHaveBeenCalledWith(300);
  });

  it("displays exchange rate calculation", async () => {
    render(<DiscoveryModal {...defaultProps} />);
    await screen.getByText("Use Discovery Dollars");
    expect(screen.getByText("= THB 9,000")).toBeInTheDocument();
  });

  it("renders custom labels", async () => {
    render(
      <DiscoveryModal
        {...defaultProps}
        titleLabel="Redeem Points"
        selectAmountLabel="Choose Amount"
        applyButtonLabel="Confirm"
      />
    );
    await screen.findByText("Redeem Points");
    expect(screen.getByText("Redeem Points")).toBeInTheDocument();
    expect(screen.getByText("Choose Amount")).toBeInTheDocument();
    expect(screen.getByText("Confirm")).toBeInTheDocument();
  });
});
