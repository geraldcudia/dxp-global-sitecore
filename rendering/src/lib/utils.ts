import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "typography-hero",
        "typography-h1",
        "typography-h2",
        "typography-h3",
        "typography-h4",
        "typography-h5",
        "typography-subheading-sm",
        "typography-subheading-md",
        "typography-subheading-lg",
        "typography-subheading-xl",
        "typography-subheading-2xl",
        "typography-body-xs",
        "typography-body-sm",
        "typography-body-md",
        "typography-body-lg",
        "typography-body-xl",
        "typography-body-2xl",
        "typography-caption",
        "typography-button-sm",
        "typography-button-md",
        "typography-button-lg",
        "typography-button-wide-sm",
        "typography-button-wide-md",
        "typography-button-wide-lg",
        "text-xs",
        "text-sm",
        "text-base",
        "text-lg",
        "text-xl",
        "text-2xl",
        "text-3xl",
        "text-4xl",
        "text-5xl",
        "text-6xl",
        "text-7xl",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

/**
 * Get YouTube thumbnail URL based on video ID and desired dimensions
 *
 * Available thumbnail sizes:
 * - maxresdefault.jpg (1280x720)
 * - sddefault.jpg (640x480)
 * - hqdefault.jpg (480x360)
 * - mqdefault.jpg (320x180)
 * - default.jpg (120x90)
 *
 * @param videoId YouTube video ID
 * @param width Desired width in pixels
 * @param height Desired height in pixels (optional)
 * @returns URL to the most appropriate thumbnail size
 */
export function getYouTubeThumbnail(videoId: string, width: number, height?: number): string {
  if (!videoId || typeof videoId !== 'string') {
    throw new Error('Invalid YouTube video ID');
  }

  // YouTube thumbnail sizes from largest to smallest
  const thumbnailSizes = [
    { type: 'maxresdefault', width: 1280, height: 720 },
    { type: 'sddefault', width: 640, height: 480 },
    { type: 'hqdefault', width: 480, height: 360 },
    { type: 'mqdefault', width: 320, height: 180 },
    { type: 'default', width: 120, height: 90 },
  ];

  // Find the smallest thumbnail that is larger than the requested size
  // or the largest available if requested size is larger than all options
  let selectedSize = thumbnailSizes[0].type;

  for (const size of thumbnailSizes) {
    if (width <= size.width && (!height || height <= size.height)) {
      selectedSize = size.type;
    } else {
      break;
    }
  }

  return `https://img.youtube.com/vi/${videoId}/${selectedSize}.jpg`;
}
