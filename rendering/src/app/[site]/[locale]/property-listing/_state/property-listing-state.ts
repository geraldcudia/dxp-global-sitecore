import { atom } from "jotai";
import dayjs from "dayjs";
import { getPropertyListSearch } from "src/mh-web-core/sdk-api/src";
import type { PropertyListFilter } from "src/mh-web-core/sdk-api/src";
import type { PropertyListingFilterValues } from "@mhadm/ui-kit";
import type { PropertyListItem } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container";

export type PropertyListingStatus = "idle" | "loading" | "success" | "error";

export const propertyListingStatusAtom = atom<PropertyListingStatus>("idle");
export const propertyListingErrorAtom = atom<string | null>(null);
export const propertyListingDataAtom = atom<PropertyListItem[]>([]);
export const propertyListingRequestKeyAtom = atom<string>("");

export const propertyListingFilterDataAtom = atom<PropertyListFilter | null>(null);

export const propertyListingFilterValuesAtom = atom<PropertyListingFilterValues>({
  priceRange: [0, 100000],
  starRatings: [],
  brands: [],
  amenities: [],
  propertyTypes: [],
});

type LoadPropertyListingInput = {
  from?: string;
  to?: string;
  rooms?: number;
  adults?: number;
  children?: number;
  cityCode?: string;
  countryCode?: string;
  destinationType?: string;
  locale?: string;
  childrenAges?: number[];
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
    let queryCityCode: string | undefined;
    let queryCountryCode: string | undefined;
    let queryDestinationType: string | undefined;
    const queryChildrenAges: number[] = [];

    let urlLocale: string | undefined;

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

      queryCityCode = searchParams.get("cityCode") || undefined;
      queryCountryCode = searchParams.get("countryCode") || undefined;
      queryDestinationType = searchParams.get("destinationType") || undefined;

      const roomListStr = searchParams.get("roomList");
      if (roomListStr) {
        try {
          const roomList = JSON.parse(roomListStr);
          if (Array.isArray(roomList)) {
            roomList.forEach((room: { childrenAges?: number[] }) => {
              if (room.childrenAges && Array.isArray(room.childrenAges)) {
                queryChildrenAges.push(...room.childrenAges);
              }
            });
          }
        } catch (e) {
          console.error("Failed to parse roomList for childrenAges:", e);
        }
      }

      const pathname = window.location.pathname || "";
      const segments = pathname.split("/").filter(Boolean);
      const SITE_LOCALE_SEGMENT_PATTERN = /^[a-z]{2}(?:-[a-z]{2,4})?$/i;

      if (segments.length >= 2 && SITE_LOCALE_SEGMENT_PATTERN.test(segments[1])) {
        urlLocale = segments[1];
      } else if (segments.length >= 1 && SITE_LOCALE_SEGMENT_PATTERN.test(segments[0])) {
        urlLocale = segments[0];
      } else if (typeof document !== "undefined" && document.documentElement?.lang) {
        urlLocale = document.documentElement.lang;
      }
    }

    const from = input?.from || queryFrom || dayjs().format("YYYY-MM-DD");
    const to =
      input?.to || queryTo || dayjs().add(1, "day").format("YYYY-MM-DD");
    const rooms = input?.rooms ?? queryRooms ?? 1;
    const adults = input?.adults ?? queryAdults ?? 2;
    const children = input?.children ?? queryChildren ?? 0;
    const childrenAges = input?.childrenAges || queryChildrenAges;
    const locale = input?.locale || urlLocale || "en";

    const destinationType = input?.destinationType || queryDestinationType;
    let cityCode: string | undefined;
    let countryCode: string | undefined;

    if (destinationType === "city") {
      cityCode = input?.cityCode || queryCityCode;
    } else if (destinationType === "country") {
      countryCode = input?.countryCode || queryCountryCode;
    }

    const requestKey = `${from}:${to}:${rooms}:${adults}:${children}:${childrenAges.join(",")}:${destinationType}:${cityCode || ""}:${countryCode || ""}:${locale}`;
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
      const response = await getPropertyListSearch(
        {
          from,
          to,
          rooms,
          adults,
          children,
          cityCode,
          countryCode,
          childrenAges: childrenAges.length > 0 ? childrenAges : undefined,
        },
        {
          headers: {
            "x-currency": "USD",
            "x-language": locale,
          },
        }
      );

      if (response.status === 200) {
        const body = response.data;
        const apiProperties = body?.data?.properties || [];
        const apiFilter = body?.data?.filter || null;

        set(propertyListingDataAtom, apiProperties);
        set(propertyListingFilterDataAtom, apiFilter);

        if (apiFilter) {
          const min = apiFilter.priceMin ?? 0;
          const max = apiFilter.priceMax ?? 100000;
          set(propertyListingFilterValuesAtom, {
            priceRange: [min, max],
            starRatings: [],
            brands: [],
            amenities: [],
            propertyTypes: [],
          });
        }

        set(propertyListingStatusAtom, "success");
      } else {
        throw new Error("Invalid response format");
      }
    } catch (error) {
      set(propertyListingDataAtom, []);
      set(propertyListingFilterDataAtom, null);
      set(propertyListingFilterValuesAtom, {
        priceRange: [0, 100000],
        starRatings: [],
        brands: [],
        amenities: [],
        propertyTypes: [],
      });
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
  set(propertyListingFilterDataAtom, null);
  set(propertyListingFilterValuesAtom, {
    priceRange: [0, 100000],
    starRatings: [],
    brands: [],
    amenities: [],
    propertyTypes: [],
  });
});
