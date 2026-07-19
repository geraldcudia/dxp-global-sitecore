import { createEditingConfigRouteHandler } from "@sitecore-content-sdk/nextjs/route-handler";
import metadata from ".sitecore/metadata.json";
import {
  componentMap as components,
  clientComponentMap as clientComponents,
} from "src/sitecore-component-map";

/**
 * This API route is used by Sitecore Editor in XM Cloud
 * to determine feature compatibility and configuration.
 */

export const { GET, OPTIONS } = createEditingConfigRouteHandler({
  components,
  clientComponents,
  metadata,
});
