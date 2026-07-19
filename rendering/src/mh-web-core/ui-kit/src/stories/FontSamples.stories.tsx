import type { Meta, StoryObj } from "@storybook/react";

type FontWeightSample = {
  weight: string;
  className: string;
  fontClassName: string;
  textClassName: string;
};

type FontHeadingSample = {
  heading: string;
  className: string;
  fontClassName: string;
  textClassName: string;
};

const plusJakartaSansWeights: FontWeightSample[] = [
  {
    weight: "400",
    className: "font-normal",
    fontClassName: "font-sans",
    textClassName: "text-lg",
  },
  {
    weight: "500",
    className: "font-medium",
    fontClassName: "font-sans",
    textClassName: "text-lg",
  },
  {
    weight: "600",
    className: "font-semibold",
    fontClassName: "font-sans",
    textClassName: "text-lg",
  },
  {
    weight: "700",
    className: "font-bold",
    fontClassName: "font-sans",
    textClassName: "text-lg",
  },
];

const plusJakartaSansSubheadings: FontHeadingSample[] = [
  {
    heading: "Subheading 1",
    className: "font-medium uppercase tracking-wider",
    fontClassName: "font-sans",
    textClassName: "text-2xl",
  },
  {
    heading: "Subheading 2",
    className: "font-medium uppercase tracking-wider",
    fontClassName: "font-sans",
    textClassName: "text-xl",
  },
  {
    heading: "Subheading 3",
    className: "font-medium uppercase tracking-wider",
    fontClassName: "font-sans",
    textClassName: "text-lg",
  },
  {
    heading: "Subheading 4",
    className: "font-medium uppercase tracking-wider",
    fontClassName: "font-sans",
    textClassName: "text-md",
  },
];

const plusJakartaSansBodySamples: FontHeadingSample[] = [
  {
    heading: "Caption",
    className: "font-normal",
    fontClassName: "font-sans",
    textClassName: "text-xs",
  },
  {
    heading: "Body S",
    className: "font-normal",
    fontClassName: "font-sans",
    textClassName: "text-sm",
  },
  {
    heading: "Body M",
    className: "font-normal",
    fontClassName: "font-sans",
    textClassName: "text-md",
  },
  {
    heading: "Body L",
    className: "font-normal",
    fontClassName: "font-sans",
    textClassName: "text-lg",
  },
];

const manukaHeadings: FontHeadingSample[] = [
  {
    heading: "Hero",
    className: "font-bold",
    fontClassName: "font-family-display",
    textClassName: "text-display-3xl leading-display-3xl",
  },
  {
    heading: "Heading 1",
    className: "font-bold",
    fontClassName: "font-family-display",
    textClassName: "text-display-2xl leading-display-2xl",
  },
  {
    heading: "Heading 2",
    className: "font-bold",
    fontClassName: "font-family-display",
    textClassName: "text-display-xl leading-display-xl",
  },
  {
    heading: "Heading 3",
    className: "font-bold",
    fontClassName: "font-family-display",
    textClassName: "text-display-lg leading-display-lg",
  },
  {
    heading: "Heading 4",
    className: "font-bold",
    fontClassName: "font-family-display",
    textClassName: "text-display-md leading-display-md",
  },
  {
    heading: "Heading 5",
    className: "font-bold",
    fontClassName: "font-family-display",
    textClassName: "text-display-sm leading-display-sm",
  },
];

function FontSamples() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-12">
      <div className="rounded-lg border border-[#d7d0cb] bg-white shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="text-2xl font-semibold leading-none tracking-tight">Font POC</h3>
          <p className="text-sm text-[#5f5a56]">
            Proof of loaded fonts for Plus Jakarta Sans (weights, subheadings & body/captions) and Manuka (heading sizes).
          </p>
        </div>
        <div className="p-6 pt-0 flex flex-col gap-10">
          <section className="flex flex-col gap-4">
            <h2 className="text-primary text-lg font-semibold">Plus Jakarta Sans - Weights</h2>
            <div className="flex flex-col gap-4">
              {plusJakartaSansWeights.map((item) => (
                <div
                  key={item.weight}
                  className="bg-secondary border-primary flex flex-col gap-3 rounded-lg border p-4"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-secondary text-sm">
                      Font family: Plus Jakarta Sans
                    </p>
                    <p className="text-secondary text-sm">
                      Weight {item.weight}
                    </p>
                  </div>
                  <p
                    className={`text-primary ${item.textClassName} ${item.fontClassName} ${item.className}`}
                  >
                    This text is font weight {item.weight}.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-primary text-lg font-semibold">Plus Jakarta Sans - Subheadings</h2>
            <div className="flex flex-col gap-4">
              {plusJakartaSansSubheadings.map((item) => (
                <div
                  key={item.heading}
                  className="bg-secondary border-primary flex flex-col gap-3 rounded-lg border p-4"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-secondary text-sm">
                      Font family: Plus Jakarta Sans
                    </p>
                    <p className="text-secondary text-sm">
                      Role: {item.heading}
                    </p>
                  </div>
                  <p
                    className={`text-primary ${item.textClassName} ${item.fontClassName} ${item.className}`}
                  >
                    This is {item.heading} in Plus Jakarta Sans.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-primary text-lg font-semibold">Plus Jakarta Sans - Body & Caption</h2>
            <div className="flex flex-col gap-4">
              {plusJakartaSansBodySamples.map((item) => (
                <div
                  key={item.heading}
                  className="bg-secondary border-primary flex flex-col gap-3 rounded-lg border p-4"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-secondary text-sm">
                      Font family: Plus Jakarta Sans
                    </p>
                    <p className="text-secondary text-sm">
                      Role: {item.heading}
                    </p>
                  </div>
                  <p
                    className={`text-primary ${item.textClassName} ${item.fontClassName} ${item.className}`}
                  >
                    This is {item.heading} in Plus Jakarta Sans.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-primary text-lg font-semibold">Manuka</h2>
            <div className="flex flex-col gap-4">
              {manukaHeadings.map((item) => (
                <div
                  key={item.heading}
                  className="bg-secondary border-primary flex flex-col gap-3 rounded-lg border p-4"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-secondary text-sm">
                      Font family: Manuka
                    </p>
                    <p className="text-secondary text-sm">
                      Size: {item.heading}
                    </p>
                  </div>
                  <p
                    className={`text-primary ${item.textClassName} ${item.fontClassName} ${item.className}`}
                  >
                    This is {item.heading} in Manuka.
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const meta = {
  title: "Other/Font Samples",
  component: FontSamples,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FontSamples>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
