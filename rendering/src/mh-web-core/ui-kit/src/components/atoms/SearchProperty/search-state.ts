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

export const searchExploreAtom = atom<SearchExploreState>({
  trendingItems: [],
  experienceItems: [],
  exploreTitles: {},
  status: "idle",
});

export const loadSearchExploreAtom = atom(
  null,
  async (get, set) => {
    const currentState = get(searchExploreAtom);

    // Prevent duplicate/repeated requests if already loading or successfully fetched
    if (currentState.status === "loading" || currentState.status === "success") {
      return;
    }

    set(searchExploreAtom, (prev) => ({ ...prev, status: "loading" }));

    try {
      const response = await getSearchExploreSections();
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
