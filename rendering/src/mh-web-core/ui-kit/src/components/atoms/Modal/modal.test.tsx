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

  it("shows close button by default", async () => {
    render(
      <Modal isOpen={true} onClose={jest.fn()}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(screen.getByTitle("Close Modal")).toBeInTheDocument();
    });
  });

  it("hides close button when showCloseButton is false", async () => {
    render(
      <Modal isOpen={true} onClose={jest.fn()} showCloseButton={false}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(screen.queryByTitle("Close Modal")).not.toBeInTheDocument();
    });
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Content</div>
      </Modal>
    );
    await waitFor(() => {
      expect(screen.getByTitle("Close Modal")).toBeInTheDocument();
    });
    await user.click(screen.getByTitle("Close Modal"));
    expect(onClose).toHaveBeenCalledTimes(1);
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
});
