import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import { SearchStayType, SearchStayTypeProps } from "./search-stay-type";

const meta = {
  title: "Atoms/SearchBar/SearchStayType",
  component: SearchStayType,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Horizontal filter tags component for selecting 'kind of stay' (e.g. Beach, Wellness, Romantic, Family). Supports a 'showSelectedOnly' mode which filters to display only selected tags and appends a close/remove icon on each tag.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["light", "dark"],
      description: "Color theme variation. Light theme is designed for standard light sections, Dark theme is designed for transparent dark layouts.",
    },
    layout: {
      control: "select",
      options: ["scroll", "wrap"],
      description: "Layout of the stay types container. Scroll enables horizontal scrolling, while wrap allows items to wrap into multiple rows.",
    },
    showSelectedOnly: {
      control: "boolean",
      description: "If true, displays only the selected tags and appends a close button '✕' to each chip for removal.",
    },
    label: {
      control: "text",
      description: "Custom label displayed above the tag list.",
    },
    onChange: {
      action: "changed",
      description: "Callback triggered when a stay type is toggled.",
    },
  },
} satisfies Meta<typeof SearchStayType>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper to manage state
const StayTypeWithState: React.FC<SearchStayTypeProps> = (props) => {
  const [selected, setSelected] = useState<string[]>(props.selectedStayTypes || ["beach", "romantic"]);

  return (
    <div className={`p-8 md:p-12 w-full ${props.variant === "dark" ? "bg-[#0e1934] text-white" : "bg-gray-50 text-[#13213c]"}`}>
      <SearchStayType
        {...props}
        selectedStayTypes={selected}
        onChange={(newSelected) => {
          setSelected(newSelected);
          if (props.onChange) {
            props.onChange(newSelected);
          }
        }}
      />
      <div className="mt-8 text-xs opacity-60 font-mono">
        Current selection: {JSON.stringify(selected)}
      </div>
    </div>
  );
};

export const DefaultLight: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "light",
    selectedStayTypes: ["beach", "romantic"],
    showSelectedOnly: false,
  },
};

export const DefaultDark: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "dark",
    selectedStayTypes: ["beach", "romantic"],
    showSelectedOnly: false,
  },
};

export const SelectedOnlyLight: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "light",
    selectedStayTypes: ["beach", "romantic", "wellness", "family"],
    showSelectedOnly: true,
  },
};

export const SelectedOnlyDark: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "dark",
    selectedStayTypes: ["beach", "romantic", "wellness", "family"],
    showSelectedOnly: true,
  },
};

export const WrappedLight: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "light",
    layout: "wrap",
    selectedStayTypes: ["beach", "romantic"],
    showSelectedOnly: false,
  },
};

export const WrappedDark: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "dark",
    layout: "wrap",
    selectedStayTypes: ["beach", "romantic"],
    showSelectedOnly: false,
  },
};

export const CustomOptions: Story = {
  render: (args) => <StayTypeWithState {...args} />,
  args: {
    variant: "light",
    selectedStayTypes: ["nature", "luxury"],
    options: [
      { id: "nature", label: "Nature & Wildlife", icon: "mountain" },
      { id: "luxury", label: "Luxury & Gold", icon: "beach" },
      { id: "business", label: "Corporate Retreats", icon: "business" },
    ],
  },
};
