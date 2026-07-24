import React from "react";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";

describe("Footer Component", () => {
  const mockExploreLinks = [
    { text: "Destinations", href: "/destinations" },
  ];
  const mockConnectLinks = [
    { text: "Facebook", href: "https://facebook.com" },
  ];

  it("renders correctly with default texts and mock data links", () => {
    render(
      <Footer
        appDownloadTitle="DOWNLOAD OUR APP"
        appDownloadText="Discover a whole new world of travel with the Minor Hotels App."
        exploreTitle="EXPLORE"
        exploreLinks={mockExploreLinks}
        connectTitle="CONNECT"
        connectLinks={mockConnectLinks}
        appStoreButton={<span data-testid="appstore-btn">App Store</span>}
        googlePlayButton={<span data-testid="googleplay-btn">Google Play</span>}
        legalLinks={<span data-testid="legal-links">Legal Links</span>}
        copyrightText="© 2026 MINOR HOTELS. ALL RIGHTS RESERVED."
      />
    );

    // Section Headers
    expect(screen.getByText("DOWNLOAD OUR APP")).toBeInTheDocument();
    expect(screen.getByText("EXPLORE")).toBeInTheDocument();
    expect(screen.getByText("CONNECT")).toBeInTheDocument();

    // Link validations
    const destLink = screen.getByRole("link", { name: "Destinations" });
    expect(destLink).toBeInTheDocument();
    expect(destLink).toHaveAttribute("href", "/destinations");

    const fbLink = screen.getByRole("link", { name: "Facebook" });
    expect(fbLink).toBeInTheDocument();
    expect(fbLink).toHaveAttribute("href", "https://facebook.com");

    // Children button slot injections
    expect(screen.getByTestId("appstore-btn")).toBeInTheDocument();
    expect(screen.getByTestId("googleplay-btn")).toBeInTheDocument();
    expect(screen.getByTestId("legal-links")).toBeInTheDocument();

    // Copyright statement
    expect(screen.getByText(/© 2026 MINOR HOTELS/i)).toBeInTheDocument();
  });
});
