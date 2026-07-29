import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import { PropertyCard } from "./property-card";

const primaryImages = [
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
];

const avaniImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
];

const nhImages = [
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
];

const elewanaImages = [
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80",
];

const tivoliImages = [
  "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=800&q=80",
];

const BRAND_LOGOS: Record<string, { domain?: string; path: string }> = {
  anantara: { path: "https://cdn.example.com/brands/anantara.svg" },
  elewana: { path: "https://cdn.example.com/brands/elewana.svg" },
  tivoli: { path: "https://cdn.example.com/brands/tivoli.svg" },
  "nh-collection": { path: "https://cdn.example.com/brands/nh-collection.svg" },
  avani: { path: "https://cdn.example.com/brands/avani.svg" },
};

type PropertyCardStoryProps = React.ComponentProps<typeof PropertyCard> & {
  brandId?: "anantara" | "elewana" | "tivoli" | "nh-collection" | "avani" | "oaks" | "minor-reserve";
};

const meta = {
  title: "Atoms/PropertyCard",
  component: PropertyCard,
  render: ({ brandId, ...args }: PropertyCardStoryProps) => {
    const brandIcon = brandId ? BRAND_LOGOS[brandId] : undefined;
    return <PropertyCard {...args} brandIcon={brandIcon} />;
  },
  parameters: {
    layout: "padded",
    nextjs: {
      appDirectory: true,
    },
    docs: {
      description: {
        component:
          "Premium Property Card redesigned matching the Desktop (40000402-34962) and Mobile (40000398-28249) Figma specs. Features responsive configuration, star ratings, dynamic white brand-logo overlays, TripAdvisor ratings, rectangular highlight tags, gold typography, and clean action targets.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Property name/title" },
    rating: { control: { type: "number", min: 0, max: 5 }, description: "TripAdvisor rating score out of 5" },
    reviewCount: { control: "number", description: "Total TripAdvisor reviews" },
    stars: { control: { type: "number", min: 0, max: 5 }, description: "Hotel star classification (1-5)" },
    location: { control: "text", description: "Geographic location label" },
    images: { control: "object", description: "Carousel image URLs" },
    currency: { control: "text", description: "Price currency code" },
    pricePerNight: { control: "number", description: "Starting price per night" },
    tags: { control: "object", description: "Highlight component tags" },
    bookingUrl: { control: "text", description: "CTA button target URL" },
    bookingLabel: { control: "text", description: "Solid button text" },
    variant: { control: "select", options: ["horizontal", "vertical"], description: "Grid layout mode" },
    brandId: {
      control: "select",
      options: ["anantara", "elewana", "tivoli", "nh-collection", "avani", "oaks", "minor-reserve"],
      description: "Identifier to overlay corresponding white brand logo",
    },
    isRecommended: { control: "boolean", description: "Displays Info-Blue Recommended tag in image overlay" },
  },
} satisfies Meta<PropertyCardStoryProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AnantaraHorizontal: Story = {
  args: {
    title: "Anantara Koh Yao Yai Resort & Villas",
    rating: 4.8,
    reviewCount: 324,
    stars: 5,
    location: "Ko Yao Yai Island",
    images: primaryImages,
    currency: "THB",
    pricePerNight: 12500,
    tags: ["Beach front", "Water sports centre", "Private beach"],
    bookingUrl: "#",
    bookingLabel: "View Room Rate",
    variant: "horizontal",
    brandId: "anantara",
    isRecommended: true,
  },
};

export const AnantaraVertical: Story = {
  args: {
    ...AnantaraHorizontal.args,
    variant: "vertical",
  },
};

export const ElewanaSafariHorizontal: Story = {
  args: {
    title: "Elewana Elsa's Kopje Meru",
    rating: 4.9,
    reviewCount: 128,
    stars: 5,
    location: "Meru National Park, Kenya",
    images: elewanaImages,
    currency: "THB",
    pricePerNight: 18500,
    tags: ["Pool", "Free Wi-fi", "Nature Safari"],
    bookingUrl: "#",
    bookingLabel: "View Room Rate",
    variant: "horizontal",
    brandId: "elewana",
    isRecommended: true,
  },
};

export const TivoliLisbonHorizontal: Story = {
  args: {
    title: "Tivoli Avenida Liberdade Lisboa",
    rating: 4.8,
    reviewCount: 650,
    stars: 5,
    location: "Lisbon, Portugal",
    images: tivoliImages,
    currency: "THB",
    pricePerNight: 9500,
    tags: ["Gym", "Spa", "Meeting room", "City Center"],
    bookingUrl: "#",
    bookingLabel: "View Room Rate",
    variant: "horizontal",
    brandId: "tivoli",
    isRecommended: false,
  },
};

export const AvaniResortHorizontal: Story = {
  args: {
    title: "Avani+ Khao Lak Resort",
    rating: 4.6,
    reviewCount: 189,
    stars: 4,
    location: "Khao Lak, Thailand",
    images: avaniImages,
    currency: "THB",
    pricePerNight: 8500,
    tags: ["Family", "Beach", "Romantic"],
    bookingUrl: "#",
    bookingLabel: "View Room Rate",
    variant: "horizontal",
    brandId: "avani",
    isRecommended: false,
  },
};

export const NHCollectionHorizontal: Story = {
  args: {
    title: "NH Boat Lagoon Phuket Resort",
    rating: 4.5,
    reviewCount: 112,
    stars: 4,
    location: "Ph Phuket, Thailand",
    images: nhImages,
    currency: "THB",
    pricePerNight: 5500,
    tags: ["Wellness", "Romantic", "Pet-friendly"],
    bookingUrl: "#",
    bookingLabel: "View Room Rate",
    variant: "horizontal",
    brandId: "nh-collection",
    isRecommended: true,
  },
};

export const SingleImageNoCarousel: Story = {
  args: {
    title: "Anantara Layan Phuket Resort",
    rating: 4.9,
    reviewCount: 310,
    stars: 5,
    location: "Phuket, Thailand",
    images: [primaryImages[0]],
    currency: "USD",
    pricePerNight: 450,
    tags: ["Beach", "Wellness"],
    bookingUrl: "#",
    bookingLabel: "View Room Rate",
    variant: "horizontal",
    brandId: "anantara",
    isRecommended: false,
  },
};

export const GridView: Story = {
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
  args: {
    title: "",
    rating: 0,
    reviewCount: 0,
    location: "",
    images: [],
    currency: "",
    pricePerNight: 0,
  },
  render: () => (
    <div className="flex flex-col gap-12 max-w-7xl mx-auto">
      <div className="flex flex-col gap-6">
        <h3 className="text-2xl font-display font-semibold uppercase text-text-on-light-strong tracking-wider border-b border-gray-100 pb-2">
          Redesigned Horizontal Cards Stack
        </h3>
        <PropertyCard
          title="Anantara Koh Yao Yai Resort & Villas"
          rating={4.8}
          reviewCount={248}
          stars={5}
          location="Ko Yao Yai Island"
          images={primaryImages}
          currency="THB"
          pricePerNight={12500}
          tags={["Beach front", "Water sports centre", "Private beach"]}
          brandIcon={BRAND_LOGOS.anantara}
          isRecommended={true}
          variant="horizontal"
        />
        <PropertyCard
          title="NH Boat Lagoon Phuket Resort"
          rating={4.5}
          reviewCount={112}
          stars={4}
          location="Phuket, Thailand"
          images={nhImages}
          currency="THB"
          pricePerNight={5500}
          tags={["Wellness", "Romantic", "Pet-friendly"]}
          brandIcon={BRAND_LOGOS["nh-collection"]}
          isRecommended={true}
          variant="horizontal"
        />
      </div>

      <div className="flex flex-col gap-6">
        <h3 className="text-2xl font-display font-semibold uppercase text-text-on-light-strong tracking-wider border-b border-gray-100 pb-2">
          Redesigned Vertical Grid (Mobile Config)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PropertyCard
            title="Anantara Koh Yao Yai Resort"
            rating={4.8}
            reviewCount={248}
            stars={5}
            location="Ko Yao Yai Island"
            images={primaryImages}
            currency="THB"
            pricePerNight={12500}
            tags={["Beach front", "Private beach"]}
            brandIcon={BRAND_LOGOS.anantara}
            isRecommended={true}
            variant="vertical"
          />
          <PropertyCard
            title="Elewana Elsa's Kopje Meru"
            rating={4.9}
            reviewCount={128}
            stars={5}
            location="Meru National Park"
            images={elewanaImages}
            currency="THB"
            pricePerNight={18500}
            tags={["Pool", "Nature Safari"]}
            brandIcon={BRAND_LOGOS.elewana}
            isRecommended={true}
            variant="vertical"
          />
          <PropertyCard
            title="Avani+ Khao Lak Resort"
            rating={4.6}
            reviewCount={189}
            stars={4}
            location="Khao Lak, Thailand"
            images={avaniImages}
            currency="THB"
            pricePerNight={8500}
            tags={["Family", "Beach"]}
            brandIcon={BRAND_LOGOS.avani}
            isRecommended={false}
            variant="vertical"
          />
        </div>
      </div>
    </div>
  ),
};
