"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export type ModalWidth = "small" | "medium" | "large" | string;

// 1. Create a Context to share the width with compound components (Header, Content, Footer)
const ModalContext = createContext<{ width: ModalWidth }>({ width: "medium" });

export interface ModalProps {
  /** If true, the modal is rendered */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
  /** Content of the modal */
  children: React.ReactNode;
  /** Position of the modal content horizontally */
  position?: "center" | "left" | "right";
  /** Pre-defined column widths (4, 6, or 8 cols) or a custom tailwind class (e.g. 'max-w-2xl') */
  width?: ModalWidth;
  /** If true, forces the modal to take up 100vh/100vw on desktop too */
  isFullScreen?: boolean;
  /** Backdrop background color class */
  backdropBgColor?: string;
  /** Backdrop blur class */
  backdropBlur?: string;
  /** Custom z-index class */
  zIndex?: string;
  /** Additional custom classes for the modal dialog window */
  className?: string;
  isFullHeight?: boolean;
}

export interface ModalHeaderProps {
  title?: React.ReactNode;
  onClose: () => void;
  onBack?: () => void;
  showBack?: boolean;
  className?: string;
  theme?: "light" | "dark";
  closeButtonAriaLabel?: string;
  children?: React.ReactNode;
}

export interface ModalContentProps {
  children: React.ReactNode;
  className?: string;
}

export interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
}

const widthClasses: Record<string, string> = {
  small: "md:w-4/12 md:min-w-[408px]", // 4 columns
  medium: "md:w-6/12 md:min-w-[666px]", // 6 columns
  large: "md:w-8/12 md:min-w-[828px]", // 8 columns
};

export const Modal: React.FC<ModalProps> & {
  Header: React.FC<ModalHeaderProps>;
  Content: React.FC<ModalContentProps>;
  Footer: React.FC<ModalFooterProps>;
} = ({
  isOpen,
  onClose,
  children,
  position = "center",
  width = "medium",
  isFullScreen = false,
  backdropBgColor = "bg-black/80",
  backdropBlur = "backdrop-blur",
  zIndex = "z-[100]",
  className,
  isFullHeight = false,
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

  // Resolve width class. If it matches a key in widthClasses, use it. Otherwise, assume it's a custom tailwind class.
  const resolvedWidthClass = widthClasses[width] || width;

  return createPortal(
    <ModalContext.Provider value={{ width }}>
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 flex flex-col",
          backdropBgColor,
          backdropBlur,
          zIndex,
          position === "center" && "md:items-center",
          position === "left" && "md:items-start",
          position === "right" && "md:items-end",
          "justify-center",
          !isFullScreen && !isFullHeight && "md:py-[68px] md:px-4",
        )}
      >
        {/* Modal Window Container */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative flex flex-col overflow-hidden bg-base-surface",
            "w-full h-full rounded-none",
            isFullScreen
              ? "md:w-full md:h-full"
              : cn(
                  isFullHeight
                    ? "md:h-full md:max-h-full"
                    : "md:h-auto md:max-h-full",
                  resolvedWidthClass,
                ),
            className,
          )}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>,
    document.body,
  );
};

// 1. Modal Header Component
const ModalHeader: React.FC<ModalHeaderProps> = ({
  title,
  onClose,
  onBack,
  showBack = false,
  className,
  theme = "light",
  closeButtonAriaLabel = "Close modal",
  children,
}) => {
  const isDark = theme === "dark";
  const { width } = useContext(ModalContext);
  const desktopPxClass =
    width === "large"
      ? "md:px-padding-3xl"
      : width === "medium"
        ? "md:px-padding-3xl"
        : "md:px-padding-lg";

  return (
    <div
      className={cn(
        "flex-none flex items-center justify-between py-padding-md md:py-padding-lg select-none w-full shrink-0",
        "px-padding-lg",
        desktopPxClass,
        isDark
          ? "bg-base-brand text-text-on-dark-strong"
          : "bg-base-surface text-text-on-light-strong",
        className,
      )}
    >
      {/* Left box: back button or empty space */}
      <div className="flex items-center justify-start size-10 shrink-0">
        {showBack && onBack ? (
          <button
            onClick={onBack}
            className="flex items-center justify-center cursor-pointer transition-opacity hover:opacity-80 bg-transparent border-none outline-none p-0 size-10"
            aria-label="Go back"
          >
            <DynamicIcon
              name="arrow-left"
              className={cn(
                "size-6",
                isDark
                  ? "text-text-on-dark-strong"
                  : "text-text-on-light-strong",
              )}
            />
          </button>
        ) : null}
      </div>

      {/* Center box: title */}
      <div className="flex-1 text-center min-w-px truncate px-padding-md">
        {title && (
          <h2
            className={cn(
              "typography-h5 font-heading truncate m-0",
              isDark ? "text-text-on-dark-strong" : "text-text-on-light-strong",
            )}
          >
            {title}
          </h2>
        )}

        {children}
      </div>

      {/* Right box: close button */}
      <div className="flex items-center justify-end size-11 shrink-0">
        <button
          onClick={onClose}
          className="flex items-center justify-center cursor-pointer transition-opacity hover:opacity-80 bg-transparent border-none outline-none p-0 size-11"
          aria-label={closeButtonAriaLabel}
        >
          <DynamicIcon
            name="close"
            className={cn(
              "size-6",
              isDark ? "text-text-on-dark-strong" : "text-text-on-light-strong",
            )}
          />
        </button>
      </div>
    </div>
  );
};

// 2. Modal Content Component
const ModalContent: React.FC<ModalContentProps> = ({ children, className }) => {
  const hasPadding = className && /(^|\s)p[xytrlb]?-/.test(className);
  const hasGap = className && /(^|\s)gap-/.test(className);

  return (
    <div
      className={cn(
        "flex-1 overflow-y-auto flex flex-col overscroll-contain",
        !hasPadding && "px-padding-2xl py-padding-xl pb-padding-3xl",
        !hasGap && "gap-stack-xl",
        className,
      )}
    >
      {children}
    </div>
  );
};

// 3. Modal Footer Component
const ModalFooter: React.FC<ModalFooterProps> = ({ children, className }) => {
  // Read the width provided by the parent <Modal> component
  const { width } = useContext(ModalContext);

  // Determine the desktop px based on the width variant
  const desktopPxClass =
    width === "large"
      ? "md:px-padding-4xl"
      : width === "medium"
        ? "md:px-padding-3xl"
        : "md:px-padding-2xl"; // small and fallback

  return (
    <div
      className={cn(
        "bg-base-surface w-full shrink-0",
        // Vertical padding: 16px top, 32px bottom
        "pt-padding-lg pb-padding-3xl",
        // Horizontal padding: 24px on mobile always, overrides on desktop based on width variant
        "px-padding-2xl",
        desktopPxClass,
        className,
      )}
    >
      {children}
    </div>
  );
};

// Attach compound subcomponents
Modal.Header = ModalHeader;
Modal.Content = ModalContent;
Modal.Footer = ModalFooter;

export default Modal;
