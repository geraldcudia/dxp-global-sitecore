import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Hero } from "./hero";
import { Typography } from "../Typography/typography";
import { Button } from "../Button/button";

const meta: Meta<typeof Hero> = {
  title: "Atoms/Hero",
  component: Hero,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleImage: Story = {
  args: {
    items: [
      {
        mediaType: "Image",
        image: {
          src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
          alt: "Luxury Hotel Resort",
        },
        title: (
          <Typography
            variant="hero"
            color="white"
            className="font-display text-4xl font-bold tracking-normal uppercase md:text-6xl lg:text-7xl"
          >
            Sustainably Luxury
          </Typography>
        ),
        subtitle: (
          <Typography
            variant="sh1"
            color="white"
            className="font-sans text-base font-light tracking-wide md:text-xl lg:text-2xl normal-case"
          >
            Experience luxury that cares for the world around us.
          </Typography>
        ),
        primaryCTA: (
          <a
            href="https://example.com/booking"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button type="primary" size="large">
              Book Your Stay
            </Button>
          </a>
        ),
        secondaryCTA: (
          <a
            href="https://example.com/details"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              type="default"
              size="large"
              className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Discover More
            </Button>
          </a>
        ),
      },
    ],
  },
};

export const SingleVideo: Story = {
  args: {
    items: [
      {
        mediaType: "Video",
        video: {
          src: "https://xmc-deloittedig5e69-ddseamhpocdcef-dev71fb.sitecorecloud.io/-/media/Project/mh/mh-base/MH-Hero-Banner-Video.mp4?ttc=63917878877&tt=71951C6FDCF3CDA31A3A6BCD8C5AB520",
          extension: "mp4",
          mimeType: "video/mp4",
        },
        title: (
          <Typography
            variant="hero"
            color="white"
            className="font-display text-4xl font-bold tracking-normal uppercase md:text-6xl lg:text-7xl"
          >
            Island Paradise
          </Typography>
        ),
        subtitle: (
          <Typography
            variant="sh1"
            color="white"
            className="font-sans text-base font-light tracking-wide md:text-xl lg:text-2xl normal-case"
          >
            A private sanctuary in the middle of the ocean.
          </Typography>
        ),
        primaryCTA: (
          <a
            href="https://example.com/video"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button type="primary" size="large">
              Learn More
            </Button>
          </a>
        ),
        autoPlay: true,
        mute: true,
        loop: true,
        showControls: false,
      },
    ],
  },
};

export const MultipleItemsSlider: Story = {
  args: {
    items: [
      {
        mediaType: "Image",
        image: {
          src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1920&auto=format&fit=crop",
          alt: "Luxury resort pool at dusk",
        },
        title: (
          <Typography
            variant="hero"
            color="white"
            className="font-display text-4xl font-bold tracking-normal uppercase md:text-6xl lg:text-7xl"
          >
            Sustainability at Heart
          </Typography>
        ),
        subtitle: (
          <Typography
            variant="sh1"
            color="white"
            className="font-sans text-base font-light tracking-wide md:text-xl lg:text-2xl normal-case"
          >
            Preserving the natural beauty of our local communities.
          </Typography>
        ),
        primaryCTA: (
          <a
            href="https://example.com/sustainability"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button type="primary" size="large">
              Learn More
            </Button>
          </a>
        ),
      },
      {
        mediaType: "Video",
        video: {
          src: "https://xmc-deloittedig5e69-ddseamhpocdcef-dev71fb.sitecorecloud.io/-/media/Project/mh/mh-base/MH-Hero-Banner-Video.mp4?ttc=63917878877&tt=71951C6FDCF3CDA31A3A6BCD8C5AB520",
          extension: "mp4",
          mimeType: "video/mp4",
        },
        title: (
          <Typography
            variant="hero"
            color="white"
            className="font-display text-4xl font-bold tracking-normal uppercase md:text-6xl lg:text-7xl"
          >
            Immersive Experiences
          </Typography>
        ),
        subtitle: (
          <Typography
            variant="sh1"
            color="white"
            className="font-sans text-base font-light tracking-wide md:text-xl lg:text-2xl normal-case"
          >
            Crafting memorable moments for every guest.
          </Typography>
        ),
        primaryCTA: (
          <a
            href="https://example.com/experiences"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button type="primary" size="large">
              Explore Activities
            </Button>
          </a>
        ),
        secondaryCTA: (
          <a
            href="https://example.com/gallery"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              type="default"
              size="large"
              className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              View Gallery
            </Button>
          </a>
        ),
        autoPlay: true,
        mute: true,
        loop: true,
      },
      {
        mediaType: "Image",
        image: {
          src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop",
          alt: "Beautiful luxury resort villa view",
        },
        title: (
          <Typography
            variant="hero"
            color="white"
            className="font-display text-4xl font-bold tracking-normal uppercase md:text-6xl lg:text-7xl"
          >
            Exquisite Accommodation
          </Typography>
        ),
        subtitle: (
          <Typography
            variant="sh1"
            color="white"
            className="font-sans text-base font-light tracking-wide md:text-xl lg:text-2xl normal-case"
          >
            Refined details that exceed standard luxury.
          </Typography>
        ),
        primaryCTA: (
          <a
            href="https://example.com/rooms"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button type="primary" size="large">
              View Rooms
            </Button>
          </a>
        ),
      },
    ],
  },
};
