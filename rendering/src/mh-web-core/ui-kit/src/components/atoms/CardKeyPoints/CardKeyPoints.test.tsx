import React from "react";
import { render, screen } from "@testing-library/react";
import { CardKeyPoints, CardKeyPointColumn } from "./CardKeyPoints";

describe("CardKeyPoints Component", () => {
  const mockColumns: CardKeyPointColumn[] = [
    {
      id: "col-1",
      type: "text",
      eyebrow: "minor discovery",
      title: "More Ways To \nBe Rewarded",
      description: "Join Minor DISCOVERY for exclusive member rates.",
    },
    {
      id: "col-2",
      type: "keypoints",
      keypoints: [
        {
          number: "01",
          title: "EXTRA 10% OFF",
          description: "Instant savings on each booking worldwide.",
        },
      ],
      buttonLabel: "Join now",
      buttonHref: "/join",
    },
    {
      id: "col-3",
      type: "image",
      imageSrc: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9",
      imageAlt: "Luxury Resort",
    },
  ];

  it("renders null if columns array is empty", () => {
    const { container } = render(<CardKeyPoints columns={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly with high-fidelity column variants", () => {
    render(<CardKeyPoints columns={mockColumns} />);

    // Column 1 - Text
    expect(screen.getByText("minor discovery")).toBeInTheDocument();
    expect(screen.getByText("More Ways To Be Rewarded")).toBeInTheDocument();
    expect(screen.getByText("Join Minor DISCOVERY for exclusive member rates.")).toBeInTheDocument();

    // Column 2 - Keypoints
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("EXTRA 10% OFF")).toBeInTheDocument();
    expect(screen.getByText("Instant savings on each booking worldwide.")).toBeIn011 = screen.getByText("EXTRA 10% OFF");
    expect(screen.getByText("Instant savings on each booking worldwide.")).toBeInTheDocument();
    const solidButton = screen.getByRole("link", { name: /join now/i });
    expect(solidButton).toBeInTheDocument();
    expect(solidButton).toHaveAttribute("href", "/join");

    // Column 3 - Image
    const image = screen.getByRole("img", { name: "Luxury Resort" });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9");
  });

  it("renders nothing for images when imageSrc is empty or undefined", () => {
    const mixedColumns: CardKeyPointColumn[] = [
      {
        id: "text-col",
        type: "text",
        title: "Plain Column",
        description: "This has no imageSrc, so it should not render any image tags.",
      },
      {
        id: "empty-img-col",
        type: "image",
        imageSrc: "", // Empty string
        imageAlt: "Empty Image",
      },
    ];

    render(<CardKeyPoints columns={mixedColumns} />);

    // Verify text loads
    expect(screen.getByText("Plain Column")).toBeInTheDocument();

    // Verify no image elements exist
    const images = screen.queryAllByRole("img");
    expect(images.length).toBe(0);

    // Verify no fallback placeholder text loads
    expect(screen.queryByText(/no image/i)).not.toBeInTheDocument();
  });

  it("applies theme dark (navy background, white text and white button) correctly", () => {
    const { container } = render(<CardKeyPoints columns={mockColumns} theme="dark" />);
    expect(container.firstChild).toHaveClass("bg-[#13213c]");
    
    const solidButton = screen.getByRole("link", { name: /join now/i });
    expect(solidButton).toHaveClass("bg-white", "text-[#13213c]");
  });

  it("applies theme light (white background, navy text and navy button) correctly", () => {
    const { container } = render(<CardKeyPoints columns={mockColumns} theme="light" />);
    expect(container.firstChild).toHaveClass("bg-white");

    const solidButton = screen.getByRole("link", { name: /join now/i });
    expect(solidButton).toHaveClass("bg-[#13213c]", "text-white");
  });

  it("applies custom classNames correctly", () => {
    const { container } = render(
      <CardKeyPoints columns={mockColumns} className="custom-test-class" />
    );
    expect(container.firstChild).toHaveClass("custom-test-class");
  });
});
