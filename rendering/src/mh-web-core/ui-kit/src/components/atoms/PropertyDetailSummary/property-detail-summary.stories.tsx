import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import { PropertyDetailSummary } from "./property-detail-summary";
import { mockPropertyDetailSummaryFields } from "./property-detail-summary.mock";

const PropertyDetailSummaryStoryFrame = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <div className="w-full max-w-[1440px] border border-gray-100 bg-white shadow-sm">
    {children}
  </div>
);

const renderInFrame = (args: Record<string, unknown>) => (
  <PropertyDetailSummaryStoryFrame>
    <PropertyDetailSummary
      {...(args as React.ComponentProps<typeof PropertyDetailSummary>)}
    />
  </PropertyDetailSummaryStoryFrame>
);

const meta = {
  title: "Atoms/PropertyDetailSummary",
  component: PropertyDetailSummary,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Displays a property hero image slider with hotel name/stars overlay, followed by a two-column summary: location + rating on the left, amenities + description + expandable Features/Policies on the right. " +
          "Includes an All Amenities modal. Stateless, Sitecore-driven, uses DynamicIcon for all icons.\n\n" +
          "**Hero Slider:** Multi-image Embla Carousel at the top (reuses Hero's slider pattern). Overlay shows hotel logo, name (H1), and star rating. Bottom-left has photo-library and 360-view triggers; bottom-right has share trigger. " +
          "Single image shows no slider controls.\n\n" +
          "**Expand/Collapse:** Default collapsed. 'READ MORE' reveals Features + Policies. 'READ LESS' hides them. Internal UI state.\n\n" +
          "**All Amenities Modal:** Triggered by 'ALL AMENITIES' button. Shows top 4 amenities, separator, then more amenities in a 4-column grid.\n\n" +
          "**Sitecore Integration:** Expects FieldLike<string> props. A Sitecore rendering wrapper should resolve Field values to strings before passing them in.\n\n" +
          "**Accessibility:** Hero slider is keyboard navigable. Hotel name renders as <h1>. Icon-only buttons have aria-labels. READ MORE/LESS has aria-expanded.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: "select",
      options: ["horizontal", "vertical"],
      description:
        "Layout variant: horizontal (stacked hero + content) or vertical (side-by-side)",
    },
    onPhotoLibraryClick: { action: "photoLibraryClicked" },
    onView360Click: { action: "view360Clicked" },
    onShareClick: { action: "shareClicked" },
  },
} satisfies Meta<typeof PropertyDetailSummary>;

export default meta;
type Story = StoryObj<typeof PropertyDetailSummary>;

export const HorizontalDefault: Story = {
  name: "Horizontal — Default",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "horizontal",
  },
};

export const HorizontalExpanded: Story = {
  name: "Horizontal — Expanded",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "horizontal",
  },
  play: async ({ canvasElement }) => {
    const buttons = Array.from(canvasElement.querySelectorAll("button"));
    const readMore = buttons.find((btn) =>
      btn.textContent?.includes("READ MORE"),
    );
    if (readMore) {
      readMore.click();
    }
  },
};

export const AllAmenitiesModal: Story = {
  name: "All Amenities Modal",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
  },
};

/* ── Vertical layout variants ────────────────────────────── */

export const VerticalDefault: Story = {
  name: "Vertical — Default",
  render: renderInFrame,
  args: {
    ...mockPropertyDetailSummaryFields,
    layout: "vertical",
    heroImages: mockPropertyDetailSummaryFields.heroImages.slice(0, 2),
  },
};
