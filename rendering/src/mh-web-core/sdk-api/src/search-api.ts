/**
 * API facade for Search/Destination/Explore endpoints.
 * Separates client components from the raw generated API directory structure.
 */

export {
  getSearchExploreSections,
  getDestinationSearch,
} from "./generated/content/search/search";

export type { SearchExploreItem } from "./generated/content/models/searchExploreItem";
export type { DestinationSearchData } from "./generated/content/models/destinationSearchData";
export type { DestinationSuggestion } from "./generated/content/models/destinationSuggestion";
export type { PropertySuggestion } from "./generated/content/models/propertySuggestion";
