"use client";

import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";

import {
  loadPropertyDetailsAtom,
  resetPropertyDetailsAtom,
  searchCheckInAtom,
  searchCheckOutAtom,
  searchAdultsAtom,
  searchChildrenAtom,
} from "../_state/property-details-state";

export function PropertyDetailsRouteSync() {
  const params = useParams<{ locale?: string | string[]; propertyId?: string }>();
  const searchParams = useSearchParams();

  const loadDetails = useSetAtom(loadPropertyDetailsAtom);
  const resetDetails = useSetAtom(resetPropertyDetailsAtom);
  const setCheckIn = useSetAtom(searchCheckInAtom);
  const setCheckOut = useSetAtom(searchCheckOutAtom);
  const setAdults = useSetAtom(searchAdultsAtom);
  const setChildren = useSetAtom(searchChildrenAtom);

  const localeFromParams = params?.locale;
  const acceptLanguage =
    typeof localeFromParams === "string" ? localeFromParams : undefined;

  const pathPropertyId = params?.propertyId?.trim() || "";
  const queryPropertyId =
    searchParams.get("propertyId")?.trim() ||
    searchParams.get("dynamicId")?.trim() ||
    "";
  const propertyId = pathPropertyId || queryPropertyId;

  useEffect(() => {
    if (!propertyId) {
      resetDetails();
      return;
    }

    void loadDetails({
      propertyId,
      acceptLanguage,
    });
  }, [propertyId, acceptLanguage, loadDetails, resetDetails]);

  // Sync search params from URL into Jotai state
  useEffect(() => {
    const checkIn = searchParams.get("checkIn")?.trim() ?? "";
    const checkOut = searchParams.get("checkOut")?.trim() ?? "";
    const adults = parseInt(searchParams.get("adults") ?? "", 10);
    const children = parseInt(
      searchParams.get("children") ?? searchParams.get("child") ?? "",
      10,
    );

    if (checkIn) setCheckIn(checkIn);
    if (checkOut) setCheckOut(checkOut);
    if (!Number.isNaN(adults) && adults >= 1) setAdults(adults);
    if (!Number.isNaN(children) && children >= 0) setChildren(children);
  }, [searchParams, setCheckIn, setCheckOut, setAdults, setChildren]);

  return null;
}
