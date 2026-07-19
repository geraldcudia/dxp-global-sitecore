import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  title: "Atoms/ProgressBar",
  component: ProgressBar,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-slate-900 p-8">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    currentValue: {
      description: "Current value within the range",
      control: { type: "number" },
    },
    minValue: {
      description: "Minimum value (0% fill)",
      control: { type: "number" },
    },
    maxValue: {
      description: "Maximum value (100% fill)",
      control: { type: "number" },
    },
    showMarker: {
      description: "Show single marker at current value position",
      control: { type: "boolean" },
    },
    markers: {
      description: "Array of values where step markers appear",
      control: { type: "object" },
    },
    trackClassName: {
      description: "Override track background class",
      control: { type: "text" },
    },
    fillClassName: {
      description: "Override fill background class",
      control: { type: "text" },
    },
    markerClassName: {
      description: "Override marker style class",
      control: { type: "text" },
    },
    className: {
      description: "Additional CSS classes",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  args: {
    currentValue: 50,
    minValue: 0,
    maxValue: 100,
  },
};

export const Empty: Story = {
  args: {
    currentValue: 0,
    minValue: 0,
    maxValue: 100,
  },
};

export const Full: Story = {
  args: {
    currentValue: 100,
    minValue: 0,
    maxValue: 100,
  },
};

export const CustomSizing: Story = {
  args: {
    currentValue: 75,
    minValue: 0,
    maxValue: 100,
    className: "h-2 w-64",
  },
};

export const CustomColors: Story = {
  args: {
    currentValue: 60,
    minValue: 0,
    maxValue: 100,
    trackClassName: "bg-sand-200",
    fillClassName: "bg-gold-secondary-600",
    className: "h-2 w-80",
  },
};

export const SingleMarker: Story = {
  args: {
    currentValue: 80,
    minValue: 0,
    maxValue: 100,
    showMarker: true,
  },
};

export const MultipleMarkers: Story = {
  args: {
    currentValue: 500,
    minValue: 0,
    maxValue: 1000,
    markers: [0, 250, 500, 750, 1000],
  },
};

export const SingleAndMultipleMarkers: Story = {
  args: {
    currentValue: 600,
    minValue: 0,
    maxValue: 1000,
    showMarker: true,
    markers: [0, 500, 1000],
  },
};
