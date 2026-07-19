import type { Meta, StoryObj } from "@storybook/react-vite";

import { DynamicIcon } from "@mhadm/ui-kit/assets/icons/DynamicIcon";

import { Button } from "./button";

const meta = {
  title: "Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "MH Button component using the modern Figma button visual style. Figma: https://www.figma.com/design/83Q6lfazGXHC5xDN97sqKJ/%F0%9F%A7%A9-MH-Design-System?node-id=3287-427074&m=dev",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["primary", "default", "ghost", "link"],
      description:
        "Visual priority. Use `ghost` for transparent background or `link` for text-only buttons.",
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Set the size of button.",
    },
    danger: {
      control: "boolean",
      description: "Set the danger status of button.",
    },
    block: {
      control: "boolean",
      description: "Option to fit button width to its parent width.",
    },
    loading: {
      control: "boolean",
      description: "Set the loading status of button.",
    },
    loadingLabel: {
      description: "Optional content shown while `loading` is true.",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state of button.",
    },
    onClick: {
      action: "clicked",
      description: "Set the handler to handle click event.",
    },
    prefix: {
      description: "Adds content before the button text.",
    },
    suffix: {
      description: "Adds content after the button text.",
    },
    leadingIcon: {
      description: "Adds an icon or content before the button text (alias for prefix).",
    },
    trailingIcon: {
      description: "Adds an icon or content after the button text (alias for suffix).",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: "Button",
    type: "default",
    size: "medium",
    danger: false,
    block: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default shared button. The page controls wide button layouts with `block`, `width`, or wrapper classes; the base button keeps Figma sizing.",
      },
    },
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="primary">Primary</Button>
      <Button type="default">Default</Button>
      <Button type="ghost">Ghost</Button>
      <Button type="link">Link</Button>
    </div>
  ),
};

export const NewDesignMatrix: Story = {
  render: () => (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="primary">Primary</Button>
        <Button type="default">Secondary</Button>
        <Button type="ghost">Tertiary</Button>
        <Button type="link">Link</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="primary" size="small">
          Small (S)
        </Button>
        <Button type="primary" size="medium">
          Medium (M)
        </Button>
        <Button type="primary" size="large">
          Large (L)
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="primary" disabled>
          Disabled
        </Button>
        <Button type="default" disabled>
          Disabled
        </Button>
        <Button type="ghost" disabled>
          Disabled
        </Button>
        <Button type="link" disabled>
          Disabled
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="primary" loading loadingLabel="Submitting...">
          Convert now
        </Button>
        <Button type="default" loading loadingLabel="Submitting...">
          Convert now
        </Button>
        <Button type="ghost" loading loadingLabel="Submitting...">
          Convert now
        </Button>
        <Button type="link" loading loadingLabel="Submitting...">
          Convert now
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="primary" width={464}>
          Page-width CTA
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Modern button design from Figma. The `Page-width CTA` demonstrates the wider point-conversion usage without changing intrinsic button sizing.",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

const ChevronRight = ({ className = "h-4 w-2" }: { className?: string }) => (
  <DynamicIcon name="chevron-right" className={className} />
);

export const WithAffixes: Story = {
  args: {
    type: "primary",
    prefix: "*",
    suffix: ">",
    children: "Continue",
  },
};

export const LeadingIcon: Story = {
  args: {
    type: "primary",
    leadingIcon: <ChevronRight className="h-4 w-2" />,
    children: "Button Text",
  },
};

export const TrailingIcon: Story = {
  args: {
    type: "primary",
    trailingIcon: <ChevronRight className="h-4 w-2" />,
    children: "Button Text",
  },
};

export const IconMatrix: Story = {
  render: () => (
    <div className="space-y-8 p-6 bg-slate-50/50 rounded-xl">
      {/* Primary Row */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2">Primary</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="primary">Text Only</Button>
          <Button type="primary" trailingIcon={<ChevronRight />}>
            Trailing Icon
          </Button>
          <Button type="primary" leadingIcon={<ChevronRight />}>
            Leading Icon
          </Button>
          <Button type="primary" disabled trailingIcon={<ChevronRight />}>
            Disabled Trailing
          </Button>
        </div>
      </div>

      {/* Secondary (Default) Row */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2">Secondary</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="default">Text Only</Button>
          <Button type="default" trailingIcon={<ChevronRight />}>
            Trailing Icon
          </Button>
          <Button type="default" leadingIcon={<ChevronRight />}>
            Leading Icon
          </Button>
          <Button type="default" disabled trailingIcon={<ChevronRight />}>
            Disabled Trailing
          </Button>
        </div>
      </div>

      {/* Text Link Row */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2">Text Link</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="link">Text Only</Button>
          <Button type="link" trailingIcon={<ChevronRight />}>
            Trailing Icon
          </Button>
          <Button type="link" leadingIcon={<ChevronRight />}>
            Leading Icon
          </Button>
          <Button type="link" disabled trailingIcon={<ChevronRight />}>
            Disabled Trailing
          </Button>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Figma matrix showcasing Text only, Trailing icon, and Leading icon variants across different button types.",
      },
    },
  },
};

export const Loading: Story = {
  args: {
    type: "primary",
    loading: true,
    loadingLabel: "Submitting...",
    children: "Convert now",
  },
};

export const SubmitLoading: Story = {
  render: () => (
    <form
      className="w-[320px] max-w-full space-y-3"
      onSubmit={(event) => event.preventDefault()}
    >
      <Button
        block
        type="primary"
        htmlType="submit"
        loading
        loadingLabel="Submitting..."
      >
        Submit
      </Button>
    </form>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Submit buttons use the shared loading state while keeping `type="submit"` for form semantics.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    type: "default",
    disabled: true,
    children: "Disabled",
  },
};

export const DangerVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="primary" danger>
        Delete
      </Button>
      <Button type="default" danger>
        Remove
      </Button>
      <Button type="ghost" danger>
        Unlink
      </Button>
      <Button type="link" danger>
        Destructive Link
      </Button>
    </div>
  ),
};

export const Block: Story = {
  render: () => (
    <div className="w-[320px] max-w-full space-y-3">
      <Button block type="primary">
        Primary Block
      </Button>
      <Button block type="default">
        Default Block
      </Button>
      <Button block type="ghost">
        Ghost Block
      </Button>
    </div>
  ),
};
