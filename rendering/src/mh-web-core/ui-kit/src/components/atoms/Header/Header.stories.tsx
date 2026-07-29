import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import { Header } from "./Header";
import { cn } from "../../../lib/utils";

const meta = {
  title: "Atoms/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The lightweight atom header component based on the Design Drops figma. Supports pre-login (profile icon) and post-login (member card + greeting) states. Visualized on full-bleed luxury media backgrounds.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isLoggedIn: {
      control: "boolean",
      description: "Toggle authentication state",
    },
    username: {
      control: "text",
      description: "Logged-in user's name",
    },
    memberTier: {
      control: "text",
      description: "Member tier code (S=Silver, G=Gold, P=Platinum, T=Titanium)",
    },
    loginText: {
      control: "text",
      description: "Label for the Login button",
    },
    myBookingsText: {
      control: "text",
      description: "Label for the My Bookings button",
    },
    globalText: {
      control: "text",
      description: "Label for global navigation link",
    },
    languageText: {
      control: "text",
      description: "Label for active language selector",
    },
    theme: {
      control: { type: "select" },
      options: ["dark", "light", "transparent"],
      description: "Header theme variant",
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive controlled component for Storybook
const HeaderInteractive = (args: React.ComponentProps<typeof Header>) => {
  const [loggedIn, setLoggedIn] = useState(args.isLoggedIn);
  const [bgType, setBgType] = useState<"image" | "video">("image");

  React.useEffect(() => {
    setLoggedIn(args.isLoggedIn);
  }, [args.isLoggedIn]);

  return (
    <div className="relative w-full h-[100vh] overflow-hidden bg-[#13213c] text-white font-sans select-none">
      {/* Background Media */}
      {bgType === "image" ? (
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1440&q=80"
          alt="Mock Luxury Resort Background"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src="https://assets.mixkit.co/videos/preview/mixkit-resort-with-swimming-pool-and-palm-trees-40960-large.mp4"
        />
      )}

      {/* Figma-accurate Gradient Mask Overlay */}
      {/* Linear gradient at the top makes white texts readable without obstructing view */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(19, 33, 60, 0.85) 0%, rgba(19, 33, 60, 0.25) 45%, rgba(19, 33, 60, 0.4) 100%)",
        }}
      />

      {/* The Header (positioned absolutely on top of background) */}
      <div className="absolute top-0 left-0 right-0 z-30">
        <Header
          {...args}
          isLoggedIn={loggedIn}
          onLogin={() => {
            setLoggedIn(true);
            args.onLogin?.();
          }}
          onLogout={() => {
            setLoggedIn(false);
            args.onLogout?.();
          }}
          onMyBookingsClick={() => alert("Redirecting to My Bookings...")}
        />
      </div>

      {/* Hero Content (Represents Figma design node 1260-952) */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 md:px-12 mt-16 pointer-events-none">
        <div className="max-w-[850px] space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md text-white border border-white/20 uppercase tracking-widest drop-shadow-md">
            Design Drops Campaign
          </span>
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white leading-tight drop-shadow-xl font-sans">
            Where Every Journey Becomes Your Story
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium tracking-wide drop-shadow-md">
            560+ properties worldwide
          </p>
        </div>
      </div>

      {/* Interactive Controls Panel within Storybook Preview frame */}
      <div className="absolute bottom-6 left-6 z-40 bg-[#13213c]/85 backdrop-blur-md p-4 rounded-lg border border-white/10 flex flex-col md:flex-row items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white/70">Background:</span>
          <button
            onClick={() => setBgType("image")}
            className={cn(
              "px-3 py-1 rounded font-medium transition-colors",
              bgType === "image" ? "bg-white text-[#13213c]" : "bg-white/10 hover:bg-white/20"
            )}
          >
            Luxury Image
          </button>
          <button
            onClick={() => setBgType("video")}
            className={cn(
              "px-3 py-1 rounded font-medium transition-colors",
              bgType === "video" ? "bg-white text-[#13213c]" : "bg-white/10 hover:bg-white/20"
            )}
          >
            Pool Video
          </button>
        </div>

        <div className="h-px w-full md:h-4 md:w-px bg-white/20" />

        <div className="flex items-center gap-2">
          <span className="font-semibold text-white/70">State:</span>
          <button
            onClick={() => setLoggedIn(!loggedIn)}
            className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors font-semibold"
          >
            {loggedIn ? "Switch to Logout" : "Switch to Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export const PreLogin: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    isLoggedIn: false,
    loginText: "Login",
    myBookingsText: "My Bookings",
    globalText: "Global",
    languageText: "EN",
  },
};

export const PostLogin: Story = {
  render: (args) => <HeaderInteractive {...args} />,
  args: {
    isLoggedIn: true,
    username: "James Watson",
    memberTier: "G",
    loginText: "Login",
    myBookingsText: "My Bookings",
    globalText: "Global",
    languageText: "EN",
  },
};
