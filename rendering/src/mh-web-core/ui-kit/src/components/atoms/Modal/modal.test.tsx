import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./modal";

describe("Modal", () => {
  it("renders nothing when isOpen is false", () => {
    const { container } = render(
      <Modal isOpen={false} onClose={jest.fn()}>
        <div>Content</div>
      </Modal>
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders children when isOpen is true", async () => {
    render(
      <Modal isOpen={true} onClose={jest.fn()}>
        <div>Modal Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(screen.getByText("Modal Content")).toBeInTheDocument();
    });
  });

  it("calls onClose when backdrop is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(screen.getByText("Content")).toBeInTheDocument();
    });
    // Click on the backdrop (the fixed overlay div)
    const backdrop = document.querySelector(".fixed.inset-0");
    if (backdrop) {
      await user.click(backdrop);
      expect(onClose).toHaveBeenCalled();
    }
  });

  it("does not close when content is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(screen.getByText("Content")).toBeInTheDocument();
    });
    await user.click(screen.getByText("Content"));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("sets body overflow to hidden when open", async () => {
    render(
      <Modal isOpen={true} onClose={jest.fn()}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(document.body.style.overflow).toBe("hidden");
    });
  });

  it("restores body overflow on close", async () => {
    const { rerender } = render(
      <Modal isOpen={true} onClose={jest.fn()}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(document.body.style.overflow).toBe("hidden");
    });
    rerender(
      <Modal isOpen={false} onClose={jest.fn()}>
        <div>Content</div>
      </Modal>
    );
    expect(document.body.style.overflow).toBe("");
  });

  describe("Compound Components", () => {
    it("renders Modal.Header with a title and close button", async () => {
      const onClose = jest.fn();
      render(
        <Modal isOpen={true} onClose={onClose}>
          <div>
            <Modal.Header title="Test Title" onClose={onClose} />
          </div>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByText("Test Title")).toBeInTheDocument();
      });

      // Find the header close button (usually the generic one is hidden or we rendered custom)
      // Since Modal.Header renders an close button with aria-label="Close modal" (or default label)
      const closeBtns = screen.getAllByRole("button");
      const headerCloseBtn = closeBtns.find(btn => btn.getAttribute("aria-label") === "Close modal");
      expect(headerCloseBtn).toBeDefined();
      if (headerCloseBtn) {
        const user = userEvent.setup();
        await user.click(headerCloseBtn);
        expect(onClose).toHaveBeenCalled();
      }
    });

    it("renders Modal.Header back button and triggers onBack", async () => {
      const onBack = jest.fn();
      render(
        <Modal isOpen={true} onClose={jest.fn()}>
          <div>
            <Modal.Header title="Test Title" onClose={jest.fn()} showBack={true} onBack={onBack} />
          </div>
        </Modal>
      );

      await waitFor(() => {
        const backBtn = screen.getByRole("button", { name: "Go back" });
        expect(backBtn).toBeInTheDocument();
      });

      const backBtn = screen.getByRole("button", { name: "Go back" });
      const user = userEvent.setup();
      await user.click(backBtn);
      expect(onBack).toHaveBeenCalledTimes(1);
    });

    it("renders Modal.Content with children", async () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()}>
          <Modal.Content>
            <div>Scrollable body text</div>
          </Modal.Content>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByText("Scrollable body text")).toBeInTheDocument();
      });
    });

    it("renders Modal.Footer with children", async () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()}>
          <Modal.Footer>
            <button>Footer Button</button>
          </Modal.Footer>
        </Modal>
      );

      await waitFor(() => {
        expect(screen.getByRole("button", { name: "Footer Button" })).toBeInTheDocument();
      });
    });
  });
});
