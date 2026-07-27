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
  /** Backdrop blur class, default is 'backdrop-blur' */
  backdropBlur?: string;
  /** Custom z-index class, default is 'z-[100]' */
  zIndex?: string;
  /** Additional backdrop/overlay CSS classes */
  className?: string;
  /** Content of the modal */
  children: React.ReactNode;
  /** Position of the modal content, default is 'center' */
  position?: "center" | "top" | "left" | "right";
  /** Tailwind class for defining top padding or position offset when position is 'top', e.g. 'pt-24' or 'pt-28' */
  topPositionClassName?: string;
  /** Where the scrollbar should appear. 'content' delegates scroll to children and keeps headers/footers fixed, 'backdrop' scrolls the entire viewport. Default is 'backdrop' */
  scrollBehavior?: "content" | "backdrop";
}

export interface ModalHeaderProps {
  /** Title of the modal */
  title?: React.ReactNode;
  /** Callback function to close the modal */
  onClose: () => void;
  /** Callback function when clicking the back button */
  onBack?: () => void;
  /** If true, renders a back button on the left */
  showBack?: boolean;
  /** Additional header styles */
  className?: string;
  /** Theme for the header layout. Default is "light" to match standard design system modals, supports "dark" for search/brand modals */
  theme?: "light" | "dark";
  /** ARIA label for the close button */
  closeButtonAriaLabel?: string;
}

export interface ModalContentProps {
  /** Content children */
  children: React.ReactNode;
  /** Additional content styles */
  className?: string;
}

export interface ModalFooterProps {
  /** Footer children */
  children: React.ReactNode;
  /** Additional footer styles */
  className?: string;
}

export const Modal: React.FC<ModalProps> & {
  Header: React.FC<ModalHeaderProps>;
  Content: React.FC<ModalContentProps>;
  Footer: React.FC<ModalFooterProps>;
} = ({
  isOpen,
  onClose,
  backdropBgColor = "bg-base-brand/90",
  backdropBlur = "backdrop-blur",
  zIndex = "z-[100]",
  className,
  children,
  position = "center",
  topPositionClassName,
  scrollBehavior = "backdrop",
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

  return createPortal(
    <div
      onClick={onClose}
      className={cn(
        "fixed inset-0 flex",
        scrollBehavior === "content" ? "overflow-hidden" : "overflow-y-auto",
        // Mobile layouts: stretch full-width and full-height
        "items-stretch justify-stretch",
        // Desktop layouts based on position parameter
        position === "center" && "md:justify-center md:items-center",
        position === "top" && "md:justify-center md:items-start",
        position === "left" && "md:justify-start md:items-stretch",
        position === "right" && "md:justify-end md:items-stretch",
        backdropBgColor,
        backdropBlur,
        zIndex,
        className,
      )}
    >
      {/* Customizable Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative w-full h-full max-h-full flex",
          // Mobile layout: fill full-width and full-height
          "items-stretch justify-stretch",
          // Desktop horizontal alignment based on position
          position === "center" && "md:justify-center",
          position === "top" && "md:justify-center",
          position === "left" && "md:justify-start",
          position === "right" && "md:justify-end",
          // Desktop scroll and height configurations
          scrollBehavior === "content"
            ? "md:h-full md:max-h-full md:overflow-hidden"
            : "md:h-auto md:min-h-full",
          // Desktop vertical alignment based on position
          position === "center" && "md:items-center",
          position === "top" && "md:items-start",
          position === "top" && (topPositionClassName || "md:pt-24 md:pt-28"),
          (position === "left" || position === "right") &&
            "md:h-full md:max-h-full md:items-stretch",
        )}
      >
        {children}
      </div>
    </div>,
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
}) => {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex items-center justify-between px-padding-2xl py-padding-xl select-none w-full shrink-0 sticky top-0 z-10",
        isDark
          ? "bg-base-brand text-text-on-dark-strong"
          : "bg-base-surface text-text-on-light-strong border-b border-solid border-outline-ghost",
        className,
      )}
    >
      {/* Left box: back button or empty space */}
      <div className="flex items-center justify-start size-10 shrink-0">
        {showBack && onBack ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBack();
            }}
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
        ) : (
          <div className="size-10" />
        )}
      </div>

      {/* Center box: title */}
      <div className="flex-1 text-center min-w-px truncate px-padding-md">
        {typeof title === "string" ? (
          <h2
            className={cn(
              "typography-h5 font-heading truncate m-0",
              isDark ? "text-text-on-dark-strong" : "text-text-on-light-strong",
            )}
          >
            {title}
          </h2>
        ) : (
          title
        )}
      </div>

      {/* Right box: close button */}
      <div className="flex items-center justify-end size-11 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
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
        "flex-1 overflow-y-auto flex flex-col",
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
  return (
    <div
      className={cn(
        "px-padding-2xl py-padding-lg bg-base-surface border-t border-solid border-outline-ghost sticky bottom-0 z-10 w-full shrink-0",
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
