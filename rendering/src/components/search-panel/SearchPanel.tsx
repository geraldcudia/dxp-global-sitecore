"use client";

import React, { JSX, Suspense, useState } from "react";
import { Field, useSitecore, LinkField } from "@sitecore-content-sdk/nextjs";
import { useSearchParams, useRouter } from "next/navigation";
import { ComponentProps } from "lib/component-props";
import { SearchProperty, type SearchPropertyLabels, type SearchData, type RoomSelection, DEFAULT_LABELS } from "@mhadm/ui-kit";
import dayjs from "dayjs";

interface Fields {
  CheckInCheckOutLabel?: Field<string>;
  RoomsGuestsLabel?: Field<string>;
  PropertyListingUrl?: LinkField;
  SearchModalLabel?: Field<string>;
  DestinationSearchTypeLabel?: Field<string>;
  ExperienceSearchTypeLabel?: Field<string>;
  UseCurrentLocatinLabel?: Field<string>;
  RecentSearchesLabel?: Field<string>;
  TrendingDesinationsLabel?: Field<string>;
  CuratedExperiencesLabel?: Field<string>;
  DestinationGroupLabel?: Field<string>;
  PropertiesGroupLabel?: Field<string>;
  PointOfInteresLabel?: Field<string>;

  // Dates Modal Content
  DatesModalLabel?: Field<string>;
  ExactDateLabel?: Field<string>;
  FlexibleDateLabel?: Field<string>;
  ChooseDateLabel?: Field<string>;
  DatesModalButtonLabel?: Field<string>;

  //Rooms and Guests Content
  RoomsGuestsModalLabel?: Field<string>;
  RoomsGuestsModalSubtitle?: Field<string>;
  LastbookingLabel?: Field<string>;
  JustMeLabel?: Field<string>;
  TwoOfusLabel?: Field<string>;
  GroupOfFriendsLabel?: Field<string>;
  CustomSetupLabel?: Field<string>;
  RoomsGuestsModalButtonLabel?: Field<string>;
}

type SearchPanelProps = ComponentProps & {
  fields?: Fields;
};

// Inner component to safely read useSearchParams inside a Suspense boundary
const SearchPanelInner = ({
  props,
  variant,
}: {
  props: SearchPanelProps;
  variant: "light" | "dark";
}): JSX.Element => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const fields = props.fields;

  const [isEdit] = useState<boolean>(() => {
    const hasQueryParams = !!(
      searchParams.get("destination") ||
      searchParams.get("checkIn") ||
      searchParams.get("checkOut") ||
      searchParams.get("rooms")
    );
    return hasQueryParams;
  });

  const [searchData, setSearchData] = useState<SearchData>(() => {
    const destination = searchParams.get("destination") || "";
    const checkIn = searchParams.get("checkIn") || dayjs().format("YYYY-MM-DD");
    const checkOut = searchParams.get("checkOut") || dayjs().add(1, "day").format("YYYY-MM-DD");

    const roomsStr = searchParams.get("rooms");
    const rooms = roomsStr ? parseInt(roomsStr, 10) : 1;

    const adultsStr = searchParams.get("adults");
    const adults = adultsStr ? parseInt(adultsStr, 10) : 2;

    const childStr = searchParams.get("child");
    const child = childStr ? parseInt(childStr, 10) : 0;

    const promoCode = searchParams.get("promoCode") || undefined;

    const roomList: RoomSelection[] = Array.from({ length: rooms }, (_, i) => {
      if (i === 0) return { adults, children: child };
      return { adults: 2, children: 0 };
    });

    return {
      destination,
      checkIn,
      checkOut,
      rooms,
      adults,
      children: child,
      roomList,
      promoCode,
    };
  });

  const propertyListUrl = fields?.PropertyListingUrl?.value?.href || "/properties";

  const constructQueryString = (data: SearchData) => {
    const params = new URLSearchParams();
    if (data.destination) params.set("destination", data.destination);
    if (data.checkIn) params.set("checkIn", data.checkIn);
    if (data.checkOut) params.set("checkOut", data.checkOut);
    if (data.rooms) params.set("rooms", data.rooms.toString());
    if (data.adults) params.set("adults", data.adults.toString());
    if (data.children !== undefined) params.set("child", data.children.toString());
    if (data.selectedExperience) params.set("selectedExperience", data.selectedExperience);
    if (data.promoCode) params.set("promoCode", data.promoCode);
    return params.toString();
  };

  const handleSearch = (data: SearchData) => {
    const queryString = constructQueryString(data);
    if (isEdit) {
      setSearchData(data);
      router.push(`?${queryString}`, { scroll: false });
    } else {
      router.push(`${propertyListUrl}?${queryString}`);
    }
  };

  // Map Sitecore Fields directly falling back to DEFAULT_LABELS values
  const labels: SearchPropertyLabels = {
    chooseDatesLabel: fields?.ChooseDateLabel?.value || DEFAULT_LABELS.chooseDatesLabel,
    selectDatesLabel: fields?.CheckInCheckOutLabel?.value || DEFAULT_LABELS.selectDatesLabel,
    customLabel: fields?.CustomSetupLabel?.value || DEFAULT_LABELS.customLabel,
    headerSearchTitle: fields?.SearchModalLabel?.value || DEFAULT_LABELS.headerSearchTitle,
    headerDatesTitle: fields?.DatesModalLabel?.value || DEFAULT_LABELS.headerDatesTitle,
    headerRoomGuestTitle: fields?.RoomsGuestsModalLabel?.value || DEFAULT_LABELS.headerRoomGuestTitle,
    byDestinationLabel: fields?.DestinationSearchTypeLabel?.value || DEFAULT_LABELS.byDestinationLabel,
    byExperienceLabel: fields?.ExperienceSearchTypeLabel?.value || DEFAULT_LABELS.byExperienceLabel,
    destinationsSectionTitle: fields?.DestinationGroupLabel?.value || DEFAULT_LABELS.destinationsSectionTitle,
    propertiesSectionTitle: fields?.PropertiesGroupLabel?.value || DEFAULT_LABELS.propertiesSectionTitle,
    pointsOfInterestSectionTitle: fields?.PointOfInteresLabel?.value || DEFAULT_LABELS.pointsOfInterestSectionTitle,
    useCurrentLocationLabel: fields?.UseCurrentLocatinLabel?.value || DEFAULT_LABELS.useCurrentLocationLabel,
    recentSearchesSectionTitle: fields?.RecentSearchesLabel?.value || DEFAULT_LABELS.recentSearchesSectionTitle,
    exploreTheWorldSectionTitle: fields?.TrendingDesinationsLabel?.value || DEFAULT_LABELS.exploreTheWorldSectionTitle,
    curatedExperiencesSectionTitle: fields?.CuratedExperiencesLabel?.value || DEFAULT_LABELS.curatedExperiencesSectionTitle,
    exactDateTabLabel: fields?.ExactDateLabel?.value || DEFAULT_LABELS.exactDateTabLabel,
    flexibleTabLabel: fields?.FlexibleDateLabel?.value || DEFAULT_LABELS.flexibleTabLabel,
    whosStayingHeading: fields?.RoomsGuestsModalSubtitle?.value || DEFAULT_LABELS.whosStayingHeading,
    addAnotherRoomLabel: fields?.RoomsGuestsModalButtonLabel?.value || DEFAULT_LABELS.addAnotherRoomLabel,
    presetLastBookingName: fields?.LastbookingLabel?.value || DEFAULT_LABELS.presetLastBookingName,
    presetJustMeName: fields?.JustMeLabel?.value || DEFAULT_LABELS.presetJustMeName,
    presetTwoOfUsName: fields?.TwoOfusLabel?.value || DEFAULT_LABELS.presetTwoOfUsName,
    presetGroupFriendsName: fields?.GroupOfFriendsLabel?.value || DEFAULT_LABELS.presetGroupFriendsName,
  };

  return (
    <div className={`w-full ${variant === "light" ? "bg-white" : "bg-[#13213c]"}`}>
      <SearchProperty
        key={JSON.stringify(searchData)}
        isEdit={isEdit}
        initialSearchData={searchData}
        onSearch={handleSearch}
        labels={labels}
      />
    </div>
  );
};

export const Default = (props: SearchPanelProps): JSX.Element => {
  const variant =
    props.params?.Theme?.toLowerCase() === "light" ? "light" : "dark";
  const { page: sitecorePage } = useSitecore();
  const isEditing = sitecorePage?.mode?.isEditing ?? false;
  const id = props.params?.RenderingIdentifier;

  // Fallback view for SSR/Suspense loading state (acts as skeletal fallback without url search params)
  const SearchBarFallback = (): JSX.Element => (
    <div className={`w-full ${variant === "light" ? "bg-white" : "bg-[#13213c]"}`}>
      <SearchProperty isEdit={false} />
    </div>
  );

  return (
    <div id={id}>
      {isEditing ? (
        <SearchBarFallback />
      ) : (
        <Suspense fallback={<SearchBarFallback />}>
          <SearchPanelInner props={props} variant={variant} />
        </Suspense>
      )}
    </div>
  );
};
