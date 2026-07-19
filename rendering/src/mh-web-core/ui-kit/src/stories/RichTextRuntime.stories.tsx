import type { Meta, StoryObj } from "@storybook/react";

const textSizeSamples = [
  { label: "Tiny - CAPTION", className: "text-tiny" },
  { label: "Small - Body S", className: "text-small" },
  { label: "Default - Body M", className: "text-default" },
  { label: "Big - Body L/Subheading 4", className: "text-big" },
  { label: "Huge - Body XL/Subheading 3", className: "text-huge" },
];

function RichTextRuntime() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-2">
        <p className="text-text-tertiary text-sm font-medium">DEV-1195</p>
        <h1 className="text-text-primary text-3xl font-semibold">
          Sitecore Rich Text Runtime
        </h1>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg border border-border-secondary bg-bg-primary p-6">
          <div className="rich-text">
            <h1>Heading 1</h1>
            <h2>Heading 2</h2>
            <h3>Heading 3</h3>
            <h4>Heading 4</h4>
            <h5>Heading 5</h5>
            <h6>Heading 6</h6>
          </div>
        </div>

        <div className="rounded-lg border border-border-secondary bg-bg-primary p-6">
          <div className="rich-text">
            <h2>
              Heading with <span className="text-huge">text-huge</span> span
            </h2>
            <p>
              Body content keeps the default text-md sizing, while nested editor
              classes can adjust selected words without changing the surrounding
              paragraph.
            </p>
            <p>
              This sentence includes{" "}
              <span className="text-small">text-small</span>,{" "}
              <strong>bold text</strong>, and a regular{" "}
              <a href="#">inline link</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border-secondary bg-bg-primary p-6">
        <div className="rich-text">
          <h2>Text Size Classes</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {textSizeSamples.map((sample) => (
              <p key={sample.className} className={sample.className}>
                {sample.label}: The quick brown fox jumped over the lazy dog.
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border-secondary bg-bg-primary p-6">
        <div className="rich-text">
          <h2>Handwriting And Underline</h2>
          <p>
            Normal underline stays available through the editor:{" "}
            <u>straight underline</u>.
          </p>
          <p>
            Text style underline uses a separate class:{" "}
            <span className="handwriting text-bended-underline text-huge">
              bended underline
            </span>
          </p>
          <p>
            Alternate class names are supported:{" "}
            <span className="text-handwriting-underline text-huge">
              handwriting underline
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}

const meta = {
  title: "Other/Rich Text Runtime",
  component: RichTextRuntime,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof RichTextRuntime>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
