import { atom } from "jotai";
import dayjs from "dayjs";
import { getPropertyListSearch } from "../../../../../mh-web-core/sdk-api/src/generated/content/properties/properties";
import type { PropertyListItem } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container";

export type PropertyListingStatus = "idle" | "loading" | "success" | "error";

export const propertyListingStatusAtom = atom<PropertyListingStatus>("idle");
export const propertyListingErrorAtom = atom<string | null>(null);
export const propertyListingDataAtom = atom<PropertyListItem[]>([]);
export const propertyListingRequestKeyAtom = atom<string>("");

type LoadPropertyListingInput = {
  from?: string;
  to?: string;
  rooms?: number;
  adults?: number;
  children?: number;
  infants?: number;
};

function asErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

export const loadPropertyListingAtom = atom(
  null,
  async (get, set, input?: LoadPropertyListingInput) => {
    let queryFrom: string | undefined;
    let queryTo: string | undefined;
    let queryRooms: number | undefined;
    let queryAdults: number | undefined;
    let queryChildren: number | undefined;
    let queryInfants: number | undefined;

    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      queryFrom =
        searchParams.get("checkIn") || searchParams.get("from") || undefined;
      queryTo =
        searchParams.get("checkOut") || searchParams.get("to") || undefined;

      const r = searchParams.get("rooms");
      if (r) queryRooms = parseInt(r, 10);

      const a = searchParams.get("adults");
      if (a) queryAdults = parseInt(a, 10);

      const c = searchParams.get("child") || searchParams.get("children");
      if (c) queryChildren = parseInt(c, 10);

      const inf = searchParams.get("infant") || searchParams.get("infants");
      if (inf) queryInfants = parseInt(inf, 10);
    }

    const from = input?.from || queryFrom || dayjs().format("YYYY-MM-DD");
    const to =
      input?.to || queryTo || dayjs().add(1, "day").format("YYYY-MM-DD");
    const rooms = input?.rooms ?? queryRooms ?? 1;
    const adults = input?.adults ?? queryAdults ?? 2;
    const children = input?.children ?? queryChildren ?? 0;
    const infants = input?.infants ?? queryInfants ?? 0;

    const requestKey = `${from}:${to}:${rooms}:${adults}:${children}:${infants}`;
    const currentKey = get(propertyListingRequestKeyAtom);
    const currentStatus = get(propertyListingStatusAtom);

    // Skip if already loading or successfully loaded for the same key
    if (
      currentKey === requestKey &&
      (currentStatus === "loading" || currentStatus === "success")
    ) {
      return;
    }

    set(propertyListingRequestKeyAtom, requestKey);
    set(propertyListingStatusAtom, "loading");
    set(propertyListingErrorAtom, null);

    try {
      const response = await getPropertyListSearch({
        from,
        to,
        rooms,
        adults,
        children,
        infants,
      });

      if (response.status === 200) {
        const body = response.data;
        const apiProperties = body?.data?.properties || [];

        set(propertyListingDataAtom, apiProperties);
        set(propertyListingStatusAtom, "success");
      } else {
        throw new Error("Invalid response format");
      }
    } catch (error) {
      set(propertyListingDataAtom, []);
      set(propertyListingStatusAtom, "error");
      set(
        propertyListingErrorAtom,
        asErrorMessage(error, "Failed to load property listing"),
      );
    }
  },
);

export const resetPropertyListingAtom = atom(null, (_get, set) => {
  set(propertyListingStatusAtom, "idle");
  set(propertyListingErrorAtom, null);
  set(propertyListingDataAtom, []);
  set(propertyListingRequestKeyAtom, "");
});
