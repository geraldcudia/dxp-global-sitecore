/**
 * Application routes constants
 */
export declare const ROUTES: {
  readonly HOME: "/";
  readonly ABOUT: "/about";
  readonly CONTACT: "/contact";
};
export type Route = (typeof ROUTES)[keyof typeof ROUTES];
