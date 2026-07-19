export const CONTENT_HUB_TRANSFORMATION_WIDTHS = [
  480,
  640,
  768,
  1024,
  1280,
  1600,
  1920,
] as const;

export const CONTENT_HUB_TRANSFORMATION_PROFILE_WIDTHS = [
  320,
  480,
  640,
  768,
  1024,
  1280,
  1600,
  1920,
] as const;

export const CONTENT_HUB_TRANSFORMATION_RATIOS = {
  square: '1by1',
  landscape: '16by9',
  card: '3by2',
  standard: '4by3',
  portrait: '4by5',
} as const;

export const DEFAULT_CONTENT_HUB_BASE_URL =
  'https://msl-q-001.sitecorecontenthub.cloud';

const DEFAULT_AVAILABLE_SMART_CROP_RATIOS = [
  CONTENT_HUB_TRANSFORMATION_RATIOS.square,
  CONTENT_HUB_TRANSFORMATION_RATIOS.card,
  CONTENT_HUB_TRANSFORMATION_RATIOS.landscape,
  CONTENT_HUB_TRANSFORMATION_RATIOS.standard,
  CONTENT_HUB_TRANSFORMATION_RATIOS.portrait,
] as const;

export const CONTENT_HUB_TRANSFORMATION_PROFILES = {
  all: [
    'demo',
    'w56',
    'w320',
    'w480',
    'w768',
    'w800',
    'w1024',
    'w1200',
    'w1600',
    'w1920',
    'w3000',
    'w320SC1by1',
    'w480SC1by1',
    'w640SC1by1',
    'w768SC1by1',
    'w1024SC1by1',
    'w1280SC1by1',
    'w1600SC1by1',
    'w1920SC1by1',
    'w480SC3by2',
    'w640SC3by2',
    'w768SC3by2',
    'w1024SC3by2',
    'w1280SC3by2',
    'w1600SC3by2',
    'w1920SC3by2',
    'w320SC4by3',
    'w480SC4by3',
    'w640SC4by3',
    'w768SC4by3',
    'w1024SC4by3',
    'w1280SC4by3',
    'w1600SC4by3',
    'w1920SC4by3',
    'w320SC4by5',
    'w480SC4by5',
    'w640SC4by5',
    'w768SC4by5',
    'w1024SC4by5',
    'w1280SC4by5',
    'w1600SC4by5',
    'w1920SC4by5',
    'w480SC16by9',
    'w640SC16by9',
    'w768SC16by9',
    'w1024SC16by9',
    'w1280SC16by9',
    'w1600SC16by9',
    'w1920SC16by9',
  ],
  widthOnly: [
    'w320',
    'w480',
    'w768',
    'w800',
    'w1024',
    'w1200',
    'w1600',
    'w1920',
    'w3000',
  ],
  square: [
    'w320SC1by1',
    'w480SC1by1',
    'w640SC1by1',
    'w768SC1by1',
    'w1024SC1by1',
    'w1280SC1by1',
    'w1600SC1by1',
    'w1920SC1by1',
  ],
  card3By2: [
    'w480SC3by2',
    'w640SC3by2',
    'w768SC3by2',
    'w1024SC3by2',
    'w1280SC3by2',
    'w1600SC3by2',
    'w1920SC3by2',
  ],
  standard4By3: [
    'w320SC4by3',
    'w480SC4by3',
    'w640SC4by3',
    'w768SC4by3',
    'w1024SC4by3',
    'w1280SC4by3',
    'w1600SC4by3',
    'w1920SC4by3',
  ],
  portrait4By5: [
    'w320SC4by5',
    'w480SC4by5',
    'w640SC4by5',
    'w768SC4by5',
    'w1024SC4by5',
    'w1280SC4by5',
    'w1600SC4by5',
    'w1920SC4by5',
  ],
  landscape16By9: [
    'w480SC16by9',
    'w640SC16by9',
    'w768SC16by9',
    'w1024SC16by9',
    'w1280SC16by9',
    'w1600SC16by9',
    'w1920SC16by9',
  ],
} as const;

export type ContentHubTransformationRatio =
  (typeof CONTENT_HUB_TRANSFORMATION_RATIOS)[keyof typeof CONTENT_HUB_TRANSFORMATION_RATIOS];

export type ContentHubTransformationWidth =
  (typeof CONTENT_HUB_TRANSFORMATION_PROFILE_WIDTHS)[number];

export type BuildContentHubSrcSetOptions = {
  src?: string | null;
  ratio?: ContentHubTransformationRatio;
  widths?: readonly ContentHubTransformationWidth[];
  profiles?: readonly string[];
  contentHubBaseUrl?: string;
  enableSmartCropProfiles?: boolean;
};

type ContentHubSrcSetProfile = {
  profileName: string;
  widthDescriptor?: string;
};

function getConfiguredContentHubBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_CONTENTHUB_BASE_URL ??
    process.env.CONTENTHUB_BASE_URL ??
    DEFAULT_CONTENT_HUB_BASE_URL
  );
}

function getConfiguredSmartCropProfileState(): boolean {
  return process.env.NEXT_PUBLIC_CONTENTHUB_ENABLE_SMART_CROP === 'true';
}

function getConfiguredAvailableSmartCropRatios(): Set<string> {
  const configuredRatios =
    process.env.NEXT_PUBLIC_CONTENTHUB_AVAILABLE_SMART_CROP_RATIOS ??
    process.env.CONTENTHUB_AVAILABLE_SMART_CROP_RATIOS;

  const ratios = configuredRatios
    ? configuredRatios
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    : DEFAULT_AVAILABLE_SMART_CROP_RATIOS;

  return new Set(ratios);
}

function canUseSmartCropRatio(
  ratio: ContentHubTransformationRatio | undefined
): ratio is ContentHubTransformationRatio {
  return Boolean(ratio && getConfiguredAvailableSmartCropRatios().has(ratio));
}

function getConfiguredSrcSetProfileValue(
  ratio: ContentHubTransformationRatio
): string | undefined {
  const envNamesByRatio: Record<ContentHubTransformationRatio, readonly string[]> = {
    '1by1': [
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_1BY1',
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_1_1',
      'NEXT_PUBLIC_SRCSET_1_1',
      'SRCSET_1_1',
    ],
    '3by2': [
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_3BY2',
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_3_2',
      'NEXT_PUBLIC_SRCSET_3_2',
      'SRCSET_3_2',
    ],
    '4by3': [
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_4BY3',
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_4_3',
      'NEXT_PUBLIC_SRCSET_4_3',
      'SRCSET_4_3',
    ],
    '4by5': [
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_4BY5',
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_4_5',
      'NEXT_PUBLIC_SRCSET_4_5',
      'SRCSET_4_5',
    ],
    '16by9': [
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_16BY9',
      'NEXT_PUBLIC_CONTENTHUB_SRCSET_16_9',
      'NEXT_PUBLIC_SRCSET_16_9',
      'SRCSET_16_9',
    ],
  };

  for (const envName of envNamesByRatio[ratio]) {
    const value = process.env[envName];
    if (value?.trim()) {
      return value;
    }
  }

  return undefined;
}

function parseConfiguredSrcSetProfiles(value: string): ContentHubSrcSetProfile[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item): ContentHubSrcSetProfile | null => {
      const [profileName, widthDescriptor] = item.split(/\s+/, 2);
      if (!profileName) {
        return null;
      }

      return {
        profileName,
        widthDescriptor: /^\d+w$/i.test(widthDescriptor ?? '')
          ? widthDescriptor
          : undefined,
      };
    })
    .filter((item): item is ContentHubSrcSetProfile => Boolean(item));
}

function getConfiguredSrcSetProfiles(
  ratio: ContentHubTransformationRatio | undefined,
  widths?: readonly ContentHubTransformationWidth[]
): ContentHubSrcSetProfile[] {
  if (!ratio) {
    return [];
  }

  const configuredValue = getConfiguredSrcSetProfileValue(ratio);
  if (!configuredValue) {
    return [];
  }

  const configuredProfiles = parseConfiguredSrcSetProfiles(configuredValue);
  if (!widths?.length) {
    return configuredProfiles;
  }

  const allowedWidths = new Set<number>(widths);
  return configuredProfiles.filter((profile) => {
    const width = getContentHubProfileWidth(profile.profileName);
    return width ? allowedWidths.has(width) : true;
  });
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, '');
}

function isPublicContentHubAssetUrl(src: string): boolean {
  try {
    const url = new URL(src);
    return (
      (url.protocol === 'https:' || url.protocol === 'http:') &&
      url.pathname.startsWith('/api/public/content/')
    );
  } catch {
    return false;
  }
}

export function isContentHubUrl(
  src?: string | null,
  contentHubBaseUrl = getConfiguredContentHubBaseUrl()
): boolean {
  if (!src) {
    return false;
  }

  if (!contentHubBaseUrl) {
    return isPublicContentHubAssetUrl(src);
  }

  return src.startsWith(trimTrailingSlash(contentHubBaseUrl));
}

function stripQueryString(src: string): string {
  return src.split('?')[0] ?? src;
}

export function getContentHubProfileWidth(profileName: string): number | undefined {
  const match = profileName.match(/^w(\d+)/i);
  return match ? Number(match[1]) : undefined;
}

export function createContentHubProfileName(
  width: ContentHubTransformationWidth,
  ratio?: ContentHubTransformationRatio
): string {
  return ratio ? `w${width}SC${ratio}` : `w${width}`;
}

export function buildContentHubSrcSet({
  src,
  ratio,
  widths,
  profiles,
  contentHubBaseUrl,
  enableSmartCropProfiles = getConfiguredSmartCropProfileState(),
}: BuildContentHubSrcSetOptions): string | undefined {
  if (!src || !isContentHubUrl(src, contentHubBaseUrl)) {
    return undefined;
  }

  const baseImageUrl = stripQueryString(src);
  const transformationRatio =
    enableSmartCropProfiles && canUseSmartCropRatio(ratio) ? ratio : undefined;
  const configuredProfiles = profiles?.length
    ? []
    : getConfiguredSrcSetProfiles(transformationRatio, widths);
  const generatedWidths = widths ?? CONTENT_HUB_TRANSFORMATION_WIDTHS;
  const srcSetProfiles: ContentHubSrcSetProfile[] =
    profiles && profiles.length > 0
      ? profiles.map((profileName) => ({ profileName }))
      : configuredProfiles.length > 0
        ? configuredProfiles
        : generatedWidths.map((width) => ({
            profileName: createContentHubProfileName(width, transformationRatio),
          }));

  const srcSet = srcSetProfiles
    .map(({ profileName, widthDescriptor }) => {
      const width = getContentHubProfileWidth(profileName);
      const descriptor = widthDescriptor ?? (width ? `${width}w` : undefined);
      return descriptor
        ? `${baseImageUrl}?t=${profileName} ${descriptor}`
        : `${baseImageUrl}?t=${profileName}`;
    })
    .join(', ');

  return srcSet || undefined;
}
