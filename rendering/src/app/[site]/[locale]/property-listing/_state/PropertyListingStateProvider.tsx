"use client";

import { Provider, createStore } from "jotai";
import { useRef, type ReactNode } from "react";
import type { PropertyListItem } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container";

import {
  propertyListingDataAtom,
  propertyListingErrorAtom,
  propertyListingStatusAtom,
} from "./property-listing-state";

type PropertyListingStateProviderProps = {
  children: ReactNode;
  initialState?: {
    data?: PropertyListItem[] | null;
    error?: string | null;
  };
};

/**
 * Provides an isolated Jotai store scoped to property listing,
 * ensuring state does not bleed.
 */
export function PropertyListingStateProvider({
  children,
  initialState,
}: PropertyListingStateProviderProps) {
  const storeRef = useRef<ReturnType<typeof createStore> | null>(null);

  if (!storeRef.current) {
    const store = createStore();
    if (initialState?.data) {
      store.set(propertyListingDataAtom, initialState.data);
      store.set(propertyListingStatusAtom, "success");
      store.set(propertyListingErrorAtom, null);
    } else if (initialState?.error) {
      store.set(propertyListingDataAtom, []);
      store.set(propertyListingStatusAtom, "error");
      store.set(propertyListingErrorAtom, initialState.error);
    } else {
      store.set(propertyListingStatusAtom, "idle");
      store.set(propertyListingDataAtom, []);
      store.set(propertyListingErrorAtom, null);
    }
    storeRef.current = store;
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
