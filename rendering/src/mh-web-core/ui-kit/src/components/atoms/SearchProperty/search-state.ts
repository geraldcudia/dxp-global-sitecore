import { atom } from "jotai";
import { getSearchExploreSections, type SearchExploreItem } from "../../../../../sdk-api/src";

export interface SearchExploreState {
  trendingItems: SearchExploreItem[];
  experienceItems: SearchExploreItem[];
  exploreTitles: {
    destination?: string;
    experience?: string;
  };
  status: "idle" | "loading" | "success" | "error";
}

export function resolveLocale(explicitLocale?: string): string {
  if (explicitLocale) return explicitLocale;

  if (typeof window !== "undefined") {
    const pathname = window.location.pathname || "";
    const segments = pathname.split("/").filter(Boolean);
    const SITE_LOCALE_SEGMENT_PATTERN = /^[a-z]{2}(?:-[a-z]{2,4})?$/i;

    if (segments.length >= 2 && SITE_LOCALE_SEGMENT_PATTERN.test(segments[1])) {
      return segments[1];
    }
    if (segments.length >= 1 && SITE_LOCALE_SEGMENT_PATTERN.test(segments[0])) {
      return segments[0];
    }
    if (typeof document !== "undefined" && document.documentElement?.lang) {
      return document.documentElement.lang;
    }
  }
  return "en";
}

export const searchExploreAtom = atom<SearchExploreState>({
  trendingItems: [],
  experienceItems: [],
  exploreTitles: {},
  status: "idle",
});

export const loadSearchExploreAtom = atom(
  null,
  async (get, set, locale?: string) => {
    const currentState = get(searchExploreAtom);

    // Prevent duplicate/repeated requests if already loading or successfully fetched
    if (currentState.status === "loading" || currentState.status === "success") {
      return;
    }

    set(searchExploreAtom, (prev) => ({ ...prev, status: "loading" }));

    try {
      const resolvedLocale = resolveLocale(locale);
      const response = await getSearchExploreSections({
        headers: {
          "x-language": resolvedLocale,
        },
      });
      if (response.status === 200 && response.data) {
        const byDest = response.data.data?.byDestination;
        const byExp = response.data.data?.byExperience;

        set(searchExploreAtom, {
          trendingItems: byDest?.items || [],
          experienceItems: byExp?.items || [],
          exploreTitles: {
            destination: byDest?.title,
            experience: byExp?.title,
          },
          status: "success",
        });
      } else {
        throw new Error("Failed to fetch explore sections with non-200 status");
      }
    } catch (err) {
      console.error("Failed to fetch search explore sections in atom:", err);
      set(searchExploreAtom, (prev) => ({ ...prev, status: "error" }));
    }
  }
);
