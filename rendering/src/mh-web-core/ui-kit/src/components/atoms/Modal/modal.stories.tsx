import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Modal, ModalProps } from "./modal";
import { Button } from "../Button/button";

const meta: Meta<typeof Modal> = {
  title: "Atoms/Modal",
  component: Modal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Reusable, Portal-based overlay Modal component. Supports Compound Component API with Header, Content, and Footer, and Left/Right drawer layouts.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Modal>;

// A helper wrapper to manage open/close state in Storybook and demonstrate Compound Modals
const CompoundModalWithState: React.FC<
  Omit<ModalProps, "isOpen" | "onClose" | "children"> & {
    headerTheme?: "light" | "dark";
    headerTitle?: string;
    showBack?: boolean;
  }
> = ({
  headerTheme = "light",
  headerTitle = "Modal Title",
  showBack = false,
  ...args
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[300px]">
      <Button type="primary" onClick={() => setIsOpen(true)}>
        Open Modal ({args.position || "center"})
      </Button>
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="relative w-full max-w-lg mx-auto bg-base-surface flex flex-col overflow-hidden shadow-2xl rounded-lg font-sans">
          <Modal.Header
            title={headerTitle}
            onClose={() => setIsOpen(false)}
            showBack={showBack}
            onBack={showBack ? () => alert("Back clicked!") : undefined}
            theme={headerTheme}
          />
          <Modal.Content>
            <div className="flex flex-col gap-4">
              <h4 className="text-lg font-bold text-text-on-light-strong">
                Step Content Area
              </h4>
              <p className="text-text-on-light-subtle leading-relaxed">
                This area uses <code>&lt;Modal.Content /&gt;</code> which
                provides standardized design system vertical gaps and padding.
              </p>
              <div className="bg-base-primary-lower p-4 rounded-md">
                <span className="font-semibold text-text-on-light-strong">
                  Did you know?
                </span>
                <p className="text-sm mt-1 text-text-on-light-medium">
                  Using <code>scrollBehavior="content"</code> will delegate
                  scrolls to this content block, leaving headers and footers
                  beautifully stuck.
                </p>
              </div>
              {/* Dummy text to trigger scroll in scroll tests */}
              <p className="text-sm text-text-on-light-subtle leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                id eleifend ligula. Cras consequat ante non convallis sodales.
                Phasellus eget tristique arcu, ac dignissim arcu.
              </p>
            </div>
          </Modal.Content>
          <Modal.Footer className="flex justify-end gap-3">
            <Button type="default" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="primary" onClick={() => setIsOpen(false)}>
              Confirm action
            </Button>
          </Modal.Footer>
        </div>
      </Modal>
    </div>
  );
};

// Drawer Story Helper
const DrawerModalWithState: React.FC<
  Omit<ModalProps, "isOpen" | "onClose" | "children"> & {
    position: "left" | "right";
  }
> = ({ position, ...args }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[300px]">
      <Button type="primary" onClick={() => setIsOpen(true)}>
        Open {position === "left" ? "Left" : "Right"} Side Drawer
      </Button>
      <Modal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        position={position}
        scrollBehavior="content"
      >
        <div className="relative w-full max-w-sm h-full bg-base-surface flex flex-col shadow-2xl font-sans">
          <Modal.Header
            title={`${position === "left" ? "Left" : "Right"} Drawer`}
            onClose={() => setIsOpen(false)}
            theme="dark"
          />
          <Modal.Content>
            <div className="flex flex-col gap-4">
              <h4 className="text-lg font-bold text-text-on-light-strong">
                Full Height Content
              </h4>
              <p className="text-sm text-text-on-light-subtle leading-relaxed">
                This side panel spans 100% height and acts as an app drawer.
              </p>
              <div className="h-[400px] bg-base-secondary-lower flex items-center justify-center border border-dashed rounded text-text-on-light-subtle font-semibold">
                Scrollable Segment Placeholder
              </div>
              <p className="text-sm text-text-on-light-subtle leading-relaxed">
                Scroll down here. Additional long drawer configurations sit
                beautifully aligned in the DOM.
              </p>
              <div className="h-[200px] bg-base-primary-lower rounded p-4 text-xs">
                More bottom-aligned controls.
              </div>
            </div>
          </Modal.Content>
          <Modal.Footer>
            <Button
              type="primary"
              onClick={() => setIsOpen(false)}
              className="w-full uppercase font-medium tracking-wider"
            >
              Submit Selection
            </Button>
          </Modal.Footer>
        </div>
      </Modal>
    </div>
  );
};

export const DefaultCompound: Story = {
  render: (args) => <CompoundModalWithState {...args} />,
  args: {
    backdropBgColor: "bg-black/60",
    backdropBlur: "backdrop-blur",
    zIndex: "z-[100]",
    position: "center",
    scrollBehavior: "backdrop",
  },
};

export const DarkThemeHeader: Story = {
  render: (args) => (
    <CompoundModalWithState
      {...args}
      headerTheme="dark"
      headerTitle="Dark Theme Modal"
      showBack={true}
    />
  ),
  args: {
    backdropBgColor: "bg-black/60",
    backdropBlur: "backdrop-blur",
    zIndex: "z-[100]",
    position: "center",
  },
};

export const RightSideDrawer: Story = {
  render: (args) => <DrawerModalWithState {...args} position="right" />,
  args: {
    backdropBgColor: "bg-black/60",
    backdropBlur: "backdrop-blur-sm",
  },
};

export const LeftSideDrawer: Story = {
  render: (args) => <DrawerModalWithState {...args} position="left" />,
  args: {
    backdropBgColor: "bg-black/60",
    backdropBlur: "backdrop-blur-sm",
  },
};
