import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { DynamicIcon } from "./DynamicIcon";
import {
  generatedIconCategories,
  generatedIconMetadata,
  type GeneratedIconCategory,
  type GeneratedIconName,
} from "./registry.generated";

type IconGalleryArgs = {
  category: "all" | GeneratedIconCategory;
  search: string;
  size: number;
  color: string;
  strokeWidth: number;
};

type IconRecord = (typeof generatedIconMetadata)[number];

/**
 * Filters generated icon metadata by category and search text.
 * @param {IconGalleryArgs} args - Story controls.
 * @returns {readonly typeof generatedIconMetadata} Filtered icon list.
 */
function filterIcons(args: IconGalleryArgs) {
  const normalizedSearch = args.search.trim().toLowerCase();

  return generatedIconMetadata.filter((icon) => {
    const matchesCategory =
      args.category === "all" || icon.category === args.category;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      icon.name.includes(normalizedSearch) ||
      icon.sourceName.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
}

/**
 * Groups filtered icons by category while preserving the configured category order.
 * @param {readonly IconRecord[]} icons - Filtered icon list.
 * @returns {{ category: GeneratedIconCategory; icons: readonly IconRecord[] }[]} Category groups with icons.
 */
function groupIconsByCategory(icons: readonly IconRecord[]) {
  return generatedIconCategories
    .map((category) => ({
      category,
      icons: icons.filter((icon) => icon.category === category),
    }))
    .filter((group) => group.icons.length > 0);
}

/**
 * Formats a kebab-case category id into a human-readable heading.
 * @param {GeneratedIconCategory} category - Icon category id.
 * @returns {string} Display label for Storybook headings.
 */
function formatCategoryLabel(category: GeneratedIconCategory) {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

const meta = {
  title: "Assets/Icons",
  component: DynamicIcon,
  parameters: {
    layout: "padded",
  },
  args: {
    category: "all",
    search: "",
    size: 24,
    color: "#181D27",
    strokeWidth: 2,
  },
  argTypes: {
    category: {
      control: "select",
      options: ["all", ...generatedIconCategories],
    },
    search: {
      control: "text",
    },
    size: {
      control: { type: "range", min: 12, max: 64, step: 1 },
    },
    color: {
      control: "color",
    },
    strokeWidth: {
      control: { type: "range", min: 1, max: 3, step: 0.25 },
    },
  },
} satisfies Meta<IconGalleryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  render: (args) => {
    const filteredIcons = filterIcons(args);
    const iconGroups = groupIconsByCategory(filteredIcons);

    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <p className="text-sm text-slate-600">
            {filteredIcons.length} icons
            {args.category === "all" ? "" : ` in ${args.category}`}
          </p>
          {args.category === "all" ? (
            <p className="text-xs text-slate-500">
              Icons are grouped by their source category from the raw library.
            </p>
          ) : null}
        </div>
        {iconGroups.map((group) => (
          <section key={group.category} className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
              <h2 className="text-base font-semibold text-slate-900">
                {formatCategoryLabel(group.category)}
              </h2>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                {group.icons.length} icons
              </span>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
              {group.icons.map((icon) => (
                <div
                  key={icon.name}
                  className="flex min-h-32 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex h-10 items-center">
                    <DynamicIcon
                      name={icon.name}
                      width={args.size}
                      height={args.size}
                      color={args.color}
                      strokeWidth={args.strokeWidth}
                      aria-hidden
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {icon.name}
                    </p>
                    <p className="text-xs text-slate-500">{icon.category}</p>
                    <p className="text-xs text-slate-400">{icon.sourceName}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        {filteredIcons.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            No icons matched the current filters.
          </div>
        ) : null}
      </div>
    );
  },
};

type LookupArgs = {
  name: GeneratedIconName;
  size: number;
  color: string;
  strokeWidth: number;
};

export const LookupByName: StoryObj<LookupArgs> = {
  args: {
    name: "profile",
    size: 24,
    color: "#181D27",
    strokeWidth: 2,
  },
  argTypes: {
    name: {
      control: "select",
      options: generatedIconMetadata.map((icon) => icon.name),
    },
    size: {
      control: { type: "range", min: 12, max: 64, step: 1 },
    },
    color: {
      control: "color",
    },
    strokeWidth: {
      control: { type: "range", min: 1, max: 3, step: 0.25 },
    },
  },
  render: (args) => (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6">
      <DynamicIcon
        name={args.name}
        width={args.size}
        height={args.size}
        color={args.color}
        strokeWidth={args.strokeWidth}
        aria-hidden
      />
      <code className="text-sm">{args.name}</code>
    </div>
  ),
};
