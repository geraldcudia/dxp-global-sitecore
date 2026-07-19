"use client";

import React from "react";

interface ConditionalLayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  shouldHide?: boolean;
}

/**
 * Conditional layout that hides header/footer for WeChat Mini Program
 * Accepts header and footer as props for flexibility across different apps
 */
export function ConditionalLayout({
  children,
  header,
  footer,
  shouldHide = false,
}: ConditionalLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {!shouldHide && header}
      <main className="flex-1">{children}</main>
      {!shouldHide && footer}
    </div>
  );
}
