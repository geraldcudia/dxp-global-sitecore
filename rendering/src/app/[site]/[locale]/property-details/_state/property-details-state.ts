import { atom } from "jotai";
import {
  fetchPropertyDetailsContent,
  type PropertyDetail,
} from "src/mh-web-core/sdk-api/src/property-details-content-api";
import type { PropertyDetailContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container";
import { mapPropertyDetailToContainerProps } from "src/lib/property-detail/map-property-detail-container-props";

export type PropertyDetailsStatus = "idle" | "loading" | "success" | "error";

type LoadPropertyDetailsInput = {
  propertyId: string;
  acceptLanguage?: string;
};

function asErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

export const propertyDetailsStatusAtom = atom<PropertyDetailsStatus>("idle");
export const propertyDetailsErrorAtom = atom<string | null>(null);
export const propertyDetailsContainerPropsAtom =
  atom<PropertyDetailContainerProps | null>(null);
/** Raw PropertyDetail from content-service (preserves codeForReservation, propertyCode, etc.) */
export const propertyDetailRawAtom = atom<PropertyDetail | null>(null);
/** Tracks the most recently requested property code to deduplicate fetches. */
export const propertyDetailsRequestKeyAtom = atom<string>("");

/* -------------------------------------------------------------------------- */
/*                          Search param atoms                                */
/* -------------------------------------------------------------------------- */

export const searchCheckInAtom = atom<string>("");
export const searchCheckOutAtom = atom<string>("");
export const searchAdultsAtom = atom<number>(2);
export const searchChildrenAtom = atom<number>(0);

export const loadPropertyDetailsAtom = atom(
  null,
  async (get, set, input: LoadPropertyDetailsInput) => {
    const { propertyId, acceptLanguage } = input;

    const requestKey = `${propertyId}:${acceptLanguage ?? ""}`;
    const currentKey = get(propertyDetailsRequestKeyAtom);
    const currentStatus = get(propertyDetailsStatusAtom);

    // Skip if already loading or successfully loaded for the same key
    if (
      currentKey === requestKey &&
      (currentStatus === "loading" || currentStatus === "success")
    ) {
      return;
    }

    set(propertyDetailsRequestKeyAtom, requestKey);
    set(propertyDetailsStatusAtom, "loading");
    set(propertyDetailsErrorAtom, null);

    try {
      const property = await fetchPropertyDetailsContent({
        propertyId,
        acceptLanguage,
      });

      const containerProps = mapPropertyDetailToContainerProps(property);

      set(propertyDetailRawAtom, property);
      set(propertyDetailsContainerPropsAtom, containerProps);
      set(propertyDetailsStatusAtom, "success");
    } catch (error) {
      set(propertyDetailRawAtom, null);
      set(propertyDetailsContainerPropsAtom, null);
      set(propertyDetailsStatusAtom, "error");
      set(
        propertyDetailsErrorAtom,
        asErrorMessage(error, "Failed to load property details"),
      );
    }
  },
);

export const resetPropertyDetailsAtom = atom(null, (_get, set) => {
  set(propertyDetailsStatusAtom, "idle");
  set(propertyDetailsErrorAtom, null);
  set(propertyDetailRawAtom, null);
  set(propertyDetailsContainerPropsAtom, null);
  set(propertyDetailsRequestKeyAtom, "");
  set(searchCheckInAtom, "");
  set(searchCheckOutAtom, "");
  set(searchAdultsAtom, 2);
  set(searchChildrenAtom, 0);
});
