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
        component: "Reusable, Portal-based overlay Modal component with configurable colors and close button styles.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Modal>;

type ModalWithStateProps = Omit<ModalProps, "isOpen" | "onClose" | "children">;

// A helper wrapper to manage open/close state in Storybook
const ModalWithState: React.FC<ModalWithStateProps> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="p-12 flex flex-col items-center gap-4 bg-gray-50 min-h-[300px]">
      <Button type="primary" onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>
      <Modal {...props} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="w-full max-w-lg mx-auto bg-white p-8 rounded-lg shadow-2xl text-center flex flex-col items-center gap-4">
          <h3 className="text-2xl font-sans font-bold text-text-on-light-strong">
            Modal Content Title
          </h3>
          <p className="font-sans text-gray-600 leading-relaxed">
            This modal is rendered outside of its parent DOM hierarchy directly into 
            document.body using React Portals, completely bypassing any parent z-index and 
            stacking context limitations.
          </p>
          <div className="mt-4 flex gap-4">
            <Button type="default" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="primary" onClick={() => setIsOpen(false)}>
              Confirm Action
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// A helper wrapper for the custom close button story
const CustomCloseModalWithState: React.FC<ModalWithStateProps> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="p-12 flex flex-col items-center bg-gray-50 min-h-[300px]">
      <Button type="primary" onClick={() => setIsOpen(true)}>
        Open Modal with Custom Close Inside Children
      </Button>
      <Modal 
        {...props} 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        showCloseButton={false} // Disable default top-right close button
      >
        <div className="w-full max-w-md mx-auto bg-white p-8 rounded-xl shadow-2xl relative">
          {/* Custom Close Button defined as part of the children layout */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold p-1 cursor-pointer"
          >
            Close ✕
          </button>
          <h3 className="text-xl font-bold mb-4 font-sans text-red-900">
            Custom Close Button Modal
          </h3>
          <p className="font-sans text-gray-700 text-sm mb-6 leading-relaxed">
            In this story, the standard top-right overlay button is hidden via 
            <code>showCloseButton=false</code>. Instead, a custom close button has been 
            configured inside the children!
          </p>
          <div className="flex justify-end gap-2">
            <Button type="primary" onClick={() => setIsOpen(false)}>
              Got it
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export const Default: Story = {
  render: (args) => <ModalWithState {...args} />,
  args: {
    backdropBgColor: "bg-base-brand/90",
    backdropBlur: "backdrop-blur-[8px]",
    zIndex: "z-[100]",
    showCloseButton: true,
  },
};

export const CustomColorAndBlur: Story = {
  render: (args) => <ModalWithState {...args} />,
  args: {
    backdropBgColor: "bg-red-950/80",
    backdropBlur: "backdrop-blur-md",
    showCloseButton: true,
  },
};

export const CustomCloseInChildren: Story = {
  render: (args) => <CustomCloseModalWithState {...args} />,
};
