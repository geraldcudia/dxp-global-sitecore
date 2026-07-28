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

  describe("Props and Styling", () => {
    it("applies correct class for position center", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} position="center">
          <div>Content</div>
        </Modal>
      );
      const backdrop = document.querySelector(".fixed.inset-0");
      expect(backdrop).toHaveClass("md:items-center");
    });

    it("applies correct class for position left", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} position="left">
          <div>Content</div>
        </Modal>
      );
      const backdrop = document.querySelector(".fixed.inset-0");
      expect(backdrop).toHaveClass("md:items-start");
    });

    it("applies correct class for position right", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} position="right">
          <div>Content</div>
        </Modal>
      );
      const backdrop = document.querySelector(".fixed.inset-0");
      expect(backdrop).toHaveClass("md:items-end");
    });

    it("applies correct class for width small", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} width="small">
          <div>Content</div>
        </Modal>
      );
      const modalWindow = document.querySelector(".relative.flex.flex-col.overflow-hidden");
      expect(modalWindow).toHaveClass("md:w-4/12");
    });

    it("applies correct class for width medium", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} width="medium">
          <div>Content</div>
        </Modal>
      );
      const modalWindow = document.querySelector(".relative.flex.flex-col.overflow-hidden");
      expect(modalWindow).toHaveClass("md:w-6/12");
    });

    it("applies correct class for width large", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} width="large">
          <div>Content</div>
        </Modal>
      );
      const modalWindow = document.querySelector(".relative.flex.flex-col.overflow-hidden");
      expect(modalWindow).toHaveClass("md:w-8/12");
    });

    it("applies full screen classes when isFullScreen is true", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} isFullScreen={true}>
          <div>Content</div>
        </Modal>
      );
      const backdrop = document.querySelector(".fixed.inset-0");
      const modalWindow = document.querySelector(".relative.flex.flex-col.overflow-hidden");
      expect(backdrop).not.toHaveClass("md:py-[68px]");
      expect(modalWindow).toHaveClass("md:w-full");
      expect(modalWindow).toHaveClass("md:h-full");
      expect(modalWindow).toHaveClass("rounded-none");
    });

    it("applies full height classes when isFullHeight is true", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()} isFullHeight={true}>
          <div>Content</div>
        </Modal>
      );
      const backdrop = document.querySelector(".fixed.inset-0");
      const modalWindow = document.querySelector(".relative.flex.flex-col.overflow-hidden");
      expect(backdrop).not.toHaveClass("md:py-[68px]");
      expect(modalWindow).toHaveClass("md:h-full");
      expect(modalWindow).toHaveClass("md:max-h-full");
    });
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

      const closeBtns = screen.getAllByRole("button");
      const headerCloseBtn = closeBtns.find(btn => btn.getAttribute("aria-label") === "Close modal");
      expect(headerCloseBtn).toBeDefined();
      if (headerCloseBtn) {
        const user = userEvent.setup();
        await user.click(headerCloseBtn);
        expect(onClose).toHaveBeenCalled();
      }
    });

    it("renders Modal.Header with dark theme", () => {
      render(
        <Modal isOpen={true} onClose={jest.fn()}>
          <div>
            <Modal.Header title="Dark Header" onClose={jest.fn()} theme="dark" />
          </div>
        </Modal>
      );
      const headerDiv = screen.getByText("Dark Header").closest("div");
      expect(headerDiv?.parentElement).toHaveClass("bg-base-brand");
      expect(headerDiv?.parentElement).toHaveClass("text-text-on-dark-strong");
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
