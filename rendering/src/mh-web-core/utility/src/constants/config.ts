/**
 * Application configuration constants
 */

export const APP_CONFIG = {
  NAME: "MH Web",
  VERSION: "0.1.0",
  DESCRIPTION: "MH Web Application",
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

export const DATE_FORMATS = {
  DISPLAY: "DD/MM/YYYY",
  DATETIME: "DD/MM/YYYY HH:mm",
  ISO: "YYYY-MM-DD",
} as const;
