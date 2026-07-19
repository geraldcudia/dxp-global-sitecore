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
/**
 * Detect device and browser information from user agent string
 */
export declare function detectDevice(userAgent?: string): DeviceInfo;
/**
 * Check if current environment is WeChat Mini Program
 */
export declare function isWeChatMiniProgram(): boolean;
/**
 * Check if current environment is WeChat browser
 */
export declare function isWeChatBrowser(): boolean;
/**
 * Check if should hide layout elements (header, footer, menu)
 * This is true for WeChat Mini Program in-app browsers
 */
export declare function shouldHideLayout(): boolean;
