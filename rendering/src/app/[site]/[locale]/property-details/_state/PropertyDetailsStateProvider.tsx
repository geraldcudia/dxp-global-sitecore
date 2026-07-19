"use client";

import { Provider, createStore } from "jotai";
import { useRef, type ReactNode } from "react";
import type { PropertyDetailContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container";

import {
  propertyDetailsContainerPropsAtom,
  propertyDetailsErrorAtom,
  propertyDetailsStatusAtom,
  searchCheckInAtom,
  searchCheckOutAtom,
  searchAdultsAtom,
  searchChildrenAtom,
} from "./property-details-state";

type PropertyDetailsStateProviderProps = {
  children: ReactNode;
  initialState?: {
    containerProps?: PropertyDetailContainerProps | null;
    error?: string | null;
  };
  initialSearchParams?: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
  };
};

/**
 * Provides an isolated Jotai store scoped to property details,
 * ensuring state does not bleed across page navigations.
 */
export function PropertyDetailsStateProvider({
  children,
  initialState,
  initialSearchParams,
}: PropertyDetailsStateProviderProps) {
  const storeRef = useRef<ReturnType<typeof createStore> | null>(null);

  if (!storeRef.current) {
    const store = createStore();
    if (initialState?.containerProps) {
      store.set(propertyDetailsContainerPropsAtom, initialState.containerProps);
      store.set(propertyDetailsStatusAtom, "success");
      store.set(propertyDetailsErrorAtom, null);
    } else if (initialState?.error) {
      store.set(propertyDetailsContainerPropsAtom, null);
      store.set(propertyDetailsStatusAtom, "error");
      store.set(propertyDetailsErrorAtom, initialState.error);
    } else {
      store.set(propertyDetailsStatusAtom, "idle");
      store.set(propertyDetailsContainerPropsAtom, null);
      store.set(propertyDetailsErrorAtom, null);
    }

    if (initialSearchParams?.checkIn) {
      store.set(searchCheckInAtom, initialSearchParams.checkIn);
    }
    if (initialSearchParams?.checkOut) {
      store.set(searchCheckOutAtom, initialSearchParams.checkOut);
    }
    if (typeof initialSearchParams?.adults === "number") {
      store.set(searchAdultsAtom, initialSearchParams.adults);
    }
    if (typeof initialSearchParams?.children === "number") {
      store.set(searchChildrenAtom, initialSearchParams.children);
    }

    storeRef.current = store;
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}