"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export interface ModalProps {
  /** If true, the modal is rendered */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
  /** Backdrop background color class, default is 'bg-base-brand/90' */
  backdropBgColor?: string;
  /** Backdrop blur class, default is 'backdrop-blur-[8px]' */
  backdropBlur?: string;
  /** Custom z-index class, default is 'z-[100]' */
  zIndex?: string;
  /** If true, renders a default close button on top right, default is true */
  showCloseButton?: boolean;
  /** Custom close button wrapper class */
  closeButtonClassName?: string;
  /** Additional backdrop/overlay CSS classes */
  className?: string;
  /** Content of the modal */
  children: React.ReactNode;
  /** Position of the modal content, default is 'center' */
  position?: "center" | "top";
  /** Tailwind class for defining top padding or position offset when position is 'top', e.g. 'pt-[100px]' or 'pt-24' */
  topPositionClassName?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  backdropBgColor = "bg-base-brand/90",
  backdropBlur = "backdrop-blur-[8px]",
  zIndex = "z-[100]",
  showCloseButton = true,
  closeButtonClassName,
  className,
  children,
  position = "center",
  topPositionClassName,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) {
    return null;
  }

  // Calculate close button z-index based on container z-index if possible
  // By default, z-[100] matches z-[105] for close button
  const closeButtonZIndex = zIndex.includes("z-[")
    ? `z-[${parseInt(zIndex.replace(/[^0-9]/g, "")) + 5}]`
    : "z-[105]";

  return createPortal(
    <div
      onClick={onClose}
      className={cn(
        "fixed inset-0 overflow-y-auto",
        backdropBgColor,
        backdropBlur,
        zIndex,
        className,
      )}
    >
      {showCloseButton && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className={cn(
            "fixed top-[28px] right-4 md:right-[48px] size-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-all duration-300 cursor-pointer border-0 outline-none focus:ring-2 focus:ring-white/50",
            closeButtonZIndex,
            closeButtonClassName,
          )}
          title="Close Modal"
        >
          <DynamicIcon name="close" className="size-3" aria-hidden />
        </button>
      )}

      {/* Customizable Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative w-full min-h-full flex justify-center",
          position === "center" ? "items-center" : "items-start",
          position === "top" && (topPositionClassName || "pt-[100px]"),
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
