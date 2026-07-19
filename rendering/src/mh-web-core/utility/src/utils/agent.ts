/**
 * User agent detection utilities
 */

export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isWeChat: boolean;
  isWeChatMiniProgram: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  userAgent: string;
}

type WeChatWindow = Window & {
  __wxjs_environment?: string;
};

function getWeChatEnvironment(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as WeChatWindow).__wxjs_environment;
}

/**
 * Detect device and browser information from user agent string
 */
export function detectDevice(userAgent?: string): DeviceInfo {
  const ua =
    userAgent ||
    (typeof window !== "undefined" ? window.navigator.userAgent : "");

  const isMobile =
    /iPhone|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isTablet = /iPad|Android/i.test(ua) && !isMobile;
  const isDesktop = !isMobile && !isTablet;
  const isWeChat = /MicroMessenger/i.test(ua);
  const isWeChatMiniProgram =
    /miniProgram/i.test(ua) || getWeChatEnvironment() === "miniprogram";
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);

  return {
    isMobile,
    isTablet,
    isDesktop,
    isWeChat,
    isWeChatMiniProgram,
    isIOS,
    isAndroid,
    userAgent: ua,
  };
}

/**
 * Check if current environment is WeChat Mini Program
 */
export function isWeChatMiniProgram(): boolean {
  if (typeof window === "undefined") return false;
  const deviceInfo = detectDevice();
  return (
    deviceInfo.isWeChatMiniProgram ||
    (deviceInfo.isWeChat && getWeChatEnvironment() === "miniprogram")
  );
}

/**
 * Check if current environment is WeChat browser
 */
export function isWeChatBrowser(): boolean {
  if (typeof window === "undefined") return false;
  return detectDevice().isWeChat;
}

/**
 * Check if should hide layout elements (header, footer, menu)
 * This is true for WeChat Mini Program in-app browsers
 */
export function shouldHideLayout(): boolean {
  return isWeChatMiniProgram();
}
