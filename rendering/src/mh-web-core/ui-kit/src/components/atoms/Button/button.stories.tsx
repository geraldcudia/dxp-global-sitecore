import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Button } from "./button";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["primary", "secondary", "tertiary"],
    },
    size: {
      control: "select",
      options: ["L", "M", "S"],
    },
    surface: {
      control: "select",
      options: ["on-light", "on-dark"],
    },
    loading: {
      control: "boolean",
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const PrimaryOnLight: Story = {
  args: {
    type: "primary",
    size: "M",
    surface: "on-light",
    children: "Primary Action",
  },
};

export const PrimaryOnDark: Story = {
  args: {
    type: "primary",
    size: "M",
    surface: "on-dark",
    children: "Primary Action",
  },
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#13213c" }],
    },
  },
};

export const SecondaryOnLight: Story = {
  args: {
    type: "secondary",
    size: "M",
    surface: "on-light",
    children: "Secondary Action",
  },
};

export const SecondaryOnDark: Story = {
  args: {
    type: "secondary",
    size: "M",
    surface: "on-dark",
    children: "Secondary Action",
  },
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#13213c" }],
    },
  },
};

export const TertiaryOnLight: Story = {
  args: {
    type: "tertiary",
    size: "M",
    surface: "on-light",
    children: "Tertiary Action",
  },
};

export const TertiaryOnDark: Story = {
  args: {
    type: "tertiary",
    size: "M",
    surface: "on-dark",
    children: "Tertiary Action",
  },
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#13213c" }],
    },
  },
};

export const WithPrefixIcon: Story = {
  args: {
    type: "primary",
    size: "M",
    surface: "on-light",
    children: "Search Destinations",
    prefix: <DynamicIcon name="search" className="size-5" />,
  },
};

export const WithSuffixIcon: Story = {
  args: {
    type: "primary",
    size: "M",
    surface: "on-light",
    children: "Continue Booking",
    suffix: <DynamicIcon name="arrow-right" className="size-5" />,
  },
};

export const WithBothIcons: Story = {
  args: {
    type: "secondary",
    size: "M",
    surface: "on-light",
    children: "Edit Information",
    prefix: <DynamicIcon name="edit" className="size-5" />,
    suffix: <DynamicIcon name="check" className="size-5" />,
  },
};

export const Loading: Story = {
  args: {
    type: "primary",
    size: "M",
    surface: "on-light",
    loading: true,
    children: "Loading Action",
  },
};

export const DisabledState: Story = {
  args: {
    type: "primary",
    size: "M",
    surface: "on-light",
    disabled: true,
    children: "Disabled Action",
  },
};

export const LargeSize: Story = {
  args: {
    type: "primary",
    size: "L",
    surface: "on-light",
    children: "Large Action",
  },
};

export const SmallSize: Story = {
  args: {
    type: "primary",
    size: "S",
    surface: "on-light",
    children: "Small Action",
  },
};
