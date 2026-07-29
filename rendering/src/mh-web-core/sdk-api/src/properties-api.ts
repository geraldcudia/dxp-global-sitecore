/**
 * API facade for Properties endpoints.
 * Separates client components from the raw generated API directory structure.
 */

export {
  getPropertyListSearch,
  getPropertyById,
} from "./generated/content/properties/properties";

export type { GetPropertyListSearchParams } from "./generated/content/models/getPropertyListSearchParams";
export type { PropertyDetailResponse } from "./generated/content/models/propertyDetailResponse";
export type { PropertyListSearchResponse } from "./generated/content/models/propertyListSearchResponse";
export type { PropertyListFilter } from "./generated/content/models/propertyListFilter";
