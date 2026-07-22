"use client";

import React, { JSX, Suspense } from "react";
import {
  Field,
  useSitecore,
  LinkField,
} from "@sitecore-content-sdk/nextjs";
import { useSearchParams } from "next/navigation";
import { ComponentProps } from "lib/component-props";
import { SearchBar } from "@mhadm/ui-kit";
import { RoomDetail } from "@mhadm/ui-kit/components/atoms/SearchBar/search-bar.types";

// Mock API suggestion data according to Figma specs
const mockSuggestionData = {
  destinations: [
    {
      id: "dest-phuket",
      title: "Phuket",
      destinationType: "Region",
      propertyCount: 5,
      countryName: "Thailand",
      regionName: "Southern Thailand",
    },
    {
      id: "dest-sydney",
      title: "Sydney",
      destinationType: "City",
      propertyCount: 2,
      countryName: "Australia",
      regionName: "New South Wales",
    },
    {
      id: "dest-bali",
      title: "Bali",
      destinationType: "Region",
      propertyCount: 4,
      countryName: "Indonesia",
      regionName: "Lesser Sunda Islands",
    },
    {
      id: "dest-bangkok",
      title: "Bangkok",
      destinationType: "City",
      propertyCount: 6,
      countryName: "Thailand",
      regionName: "Central Thailand",
    },
  ],
  properties: [
    {
      id: "prop-anantara-maikhao",
      title: "Anantara Mai Khao Phuket Villas",
      cityName: "Phuket",
      countryName: "Thailand",
      regionName: "Southern Thailand",
    },
    {
      id: "prop-anantara-riverside",
      title: "Anantara Riverside Bangkok Resort",
      cityName: "Bangkok",
      countryName: "Thailand",
      regionName: "Central Thailand",
    },
    {
      id: "prop-avani-maikhao",
      title: "Avani+ Mai Khao Phuket Suites",
      cityName: "Phuket",
      countryName: "Thailand",
      regionName: "Southern Thailand",
    },
    {
      id: "prop-anantara-resorts",
      title: "Anantara Hotels & Resorts",
      cityName: "Phuket",
      countryName: "Thailand",
      regionName: "Southern Thailand",
    },
  ],
};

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

  // Parse query parameters
  const destination = searchParams.get("destination") || undefined;
  const checkIn = searchParams.get("checkIn") || undefined;
  const checkOut = searchParams.get("checkOut") || undefined;

  const roomsStr = searchParams.get("rooms");
  const rooms = roomsStr ? parseInt(roomsStr, 10) : undefined;

  const adultsStr = searchParams.get("adults");
  const adults = adultsStr ? parseInt(adultsStr, 10) : undefined;

  const childStr = searchParams.get("child");
  const child = childStr ? parseInt(childStr, 10) : undefined;

  const promoCode = searchParams.get("promoCode") || undefined;

  const selectedStayTypesStr = searchParams.get("selectedStayTypes");
  const selectedStayTypes = selectedStayTypesStr
    ? selectedStayTypesStr.split(",")
    : undefined;

  const roomDetailStr = searchParams.get("roomDetail");
  let roomDetail: RoomDetail[] | undefined = undefined;
  if (roomDetailStr) {
    try {
      roomDetail = JSON.parse(roomDetailStr) as RoomDetail[];
    } catch (e) {
      console.error("Failed to parse roomDetail from query params", e);
    }
  }

  const initialData = {
    destination,
    checkIn,
    checkOut,
    rooms,
    adults,
    child,
    promoCode,
    selectedStayTypes,
    roomDetail,
  };

  return (
    <SearchBar
      variant={variant}
      listingPageUrl={
        (props.fields?.PropertyListingUrl?.value?.href ||
          props.fields?.PropertyListingUrl?.value?.url) as string | undefined
      }
      initialData={initialData}

      checkInCheckOutLabel={
        props.fields?.CheckInCheckOutLabel?.value || "Dates"
      }
      roomsGuestsLabel={
        props.fields?.RoomsGuestsLabel?.value || "Rooms & Guests"
      }

      suggestionData={mockSuggestionData}
    />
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
    <SearchBar
      variant={variant}
      listingPageUrl={
        (props.fields?.PropertyListingUrl?.value?.href ||
          props.fields?.PropertyListingUrl?.value?.url) as string | undefined
      }
    
      checkInCheckOutLabel={
        props.fields?.CheckInCheckOutLabel?.value || "Dates"
      }
      roomsGuestsLabel={
        props.fields?.RoomsGuestsLabel?.value || "Rooms & Guests"
      }
     
    
      suggestionData={mockSuggestionData}
    />
  );

  return (
    <div id={id}>
      {isEditing ? (
        <SearchBarFallback />
      ) : (
        <Suspense fallback={<SearchBarFallback />}>
          <SearchPanelInner
            props={props}
            variant={variant}
          />
        </Suspense>
      )}
    </div>
  );
};
