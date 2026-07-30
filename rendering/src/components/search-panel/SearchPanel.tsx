"use client";

import React, { JSX, Suspense, useState, useEffect } from "react";
import { Field, useSitecore, LinkField } from "@sitecore-content-sdk/nextjs";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import { ComponentProps } from "lib/component-props";
import {
  SearchProperty,
  type SearchPropertyLabels,
  type SearchData,
  type RoomSelection,
  DEFAULT_LABELS,
} from "@mhadm/ui-kit";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import { getDestinationSearch, type DestinationSuggestion, type PropertySuggestion } from "../../mh-web-core/sdk-api/src";
import { resolveLocale } from "../../mh-web-core/ui-kit/src/components/atoms/SearchProperty/search-state";

export interface SearchInputPlaceItem {
  id?: string;
  fields: {
    Text: Field<string>;
  };
}

interface Fields {
  //Main Content
  PropertyListingUrl?: LinkField;
  propertyDetailUrl?: LinkField;
  headerSearchTitle?: Field<string>;
  byDestinationLabel?: Field<string>;
  byExperienceLabel?: Field<string>;
  useCurrentLocationLabel?: Field<string>;
  turnOnLocationAccessLabel?: Field<string>;
  recentSearchesSectionTitle?: Field<string>;
  exploreTheWorldSectionTitle?: Field<string>;
  curatedExperiencesSectionTitle?: Field<string>;
  destinationsSectionTitle?: Field<string>;
  propertiesSectionTitle?: Field<string>;
  pointsOfInterestSectionTitle?: Field<string>;
  searchInputPlaceholders: SearchInputPlaceItem[];
  editLabel?: Field<string>;
  nearLabel?: Field<string>;
  whereCanWeTakeYouLabel?: Field<string>;
  findWhatMovesYouLabel?: Field<string>;
  noMatchingDestinationsLabel?: Field<string>;

  // Dates Content
  headerDatesTitle?: Field<string>;
  exactDateTabLabel?: Field<string>;
  flexibleTabLabel?: Field<string>;
  chooseDatesLabel?: Field<string>;
  selectDatesLabel?: Field<string>;
  nightSingleLabel?: Field<string>;
  nightPluralLabel?: Field<string>;
  whenAreYouStayingHeading?: Field<string>;
  checkInLabel?: Field<string>;
  checkOutLabel?: Field<string>;

  //Rooms and Guests Content
  headerRoomGuestTitle?: Field<string>;
  whosStayingHeading?: Field<string>;
  presetLastBookingName?: Field<string>;
  presetLastBookingSubtitle?: Field<string>;
  presetJustMeName?: Field<string>;
  presetJustMeSubtitle?: Field<string>;
  presetTwoOfUsName?: Field<string>;
  presetTwoOfUsSubtitle?: Field<string>;
  presetGroupFriendsName?: Field<string>;
  presetGroupFriendsSubtitle?: Field<string>;
  customLabel?: Field<string>;
  customSubtitle?: Field<string>;
  addAnotherRoomLabel?: Field<string>;
  continueLabel?: Field<string>;
  ageBasedRatesLabel?: Field<string>;
  orLabel?: Field<string>;
  removeLabel?: Field<string>;
  roomHeaderPrefix?: Field<string>;
  adultsLabel?: Field<string>;
  childrenLabel?: Field<string>;

  //Review Details Content
  headerReviewDetailsTitle?: Field<string>;
  roomSingleLabel?: Field<string>;
  roomPluralLabel?: Field<string>;
  guestSingleLabel?: Field<string>;
  guestPluralLabel?: Field<string>;
  searchPropertiesLabel?: Field<string>;
  destinationLabel?: Field<string>;
  datesLabel?: Field<string>;
  roomsLabel?: Field<string>;
  addPromoCodeLabel?: Field<string>;
  enterPromoCodePlaceholder?: Field<string>;
  includeTaxesLabel?: Field<string>;
}

type SearchPanelProps = ComponentProps & {
  fields?: Fields;
};

// Inner component to safely read useSearchParams inside a Suspense boundary
const SearchPanelInner = ({
  props,
}: {
  props: SearchPanelProps;
}): JSX.Element => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams();
  const fields = props.fields;
  const { page: sitecorePage } = useSitecore();
  const t = useTranslations(sitecorePage.siteName);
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
    const checkOut =
      searchParams.get("checkOut") ||
      dayjs().add(2, "day").format("YYYY-MM-DD");

    const roomsStr = searchParams.get("rooms");
    const rooms = roomsStr ? parseInt(roomsStr, 10) : 1;

    const adultsStr = searchParams.get("adults");
    const adults = adultsStr ? parseInt(adultsStr, 10) : 2;

    const childStr = searchParams.get("child");
    const child = childStr ? parseInt(childStr, 10) : 0;

    const promoCode = searchParams.get("promoCode") || undefined;
    const cityCode = searchParams.get("cityCode") || undefined;
    const countryCode = searchParams.get("countryCode") || undefined;
    const destinationType = searchParams.get("destinationType") || undefined;
    const countryName = searchParams.get("countryName") || undefined;
    const cityName = searchParams.get("cityName") || undefined;
    const searchType = searchParams.get("searchType") || undefined;

    const roomListStr = searchParams.get("roomList");
    let roomList: RoomSelection[] = [];
    if (roomListStr) {
      try {
        roomList = JSON.parse(roomListStr);
      } catch (e) {
        console.error("Failed to parse roomList from query params:", e);
      }
    }
    if (roomList.length === 0) {
      roomList = Array.from({ length: rooms }, (_, i) => {
        if (i === 0) return { adults, children: child };
        return { adults: 2, children: 0 };
      });
    }

    return {
      destination,
      checkIn,
      checkOut,
      rooms,
      adults,
      children: child,
      roomList,
      promoCode,
      cityCode,
      countryCode,
      destinationType,
      countryName,
      cityName,
      searchType,
    };
  });

  useEffect(() => {
    if (!isEdit || !searchData.destination || !searchData.searchType) return;

    const fetchDestinationDetails = async () => {
      try {
        const query = searchData.destination;
        const type = searchData.searchType;

        const resolvedLocale = resolveLocale(params?.locale as string);
        const response = await getDestinationSearch(
          { q: query },
          {
            headers: {
              "x-language": resolvedLocale,
            },
          },
        );

        if (response.status === 200 && response.data?.data) {
          const apiData = response.data.data;
          const list = apiData[type as "destinations" | "properties"];
          if (Array.isArray(list)) {
            const found = list.find(
              (item: DestinationSuggestion | PropertySuggestion) =>
                item.title === query
            );
            if (found) {
              if (type === "destinations") {
                const destItem = found as DestinationSuggestion;
                const countryName =
                  destItem.countryName ||
                  (destItem.destinationType === "country" ? destItem.title : undefined);
                const cityName =
                  destItem.destinationType === "city" ? destItem.title : undefined;

                setSearchData((prev) => ({
                  ...prev,
                  cityCode: destItem.cityCode,
                  countryCode: destItem.countryCode,
                  destinationType: destItem.destinationType,
                  countryName,
                  cityName,
                }));
              } else if (type === "properties") {
                const propItem = found as PropertySuggestion;
                setSearchData((prev) => ({
                  ...prev,
                  cityName: propItem.cityName,
                  countryName: propItem.countryName,
                }));
              }
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch isEdit destination search details:", err);
      }
    };

    fetchDestinationDetails();
  }, [isEdit, searchData.destination, searchData.searchType, params?.locale]);

  const propertyListUrl =
    fields?.PropertyListingUrl?.value?.href || "/property-listing";
  const propertyDetailUrl =
    fields?.propertyDetailUrl?.value?.href || "/property-details";

  const constructQueryString = (data: SearchData) => {
    const params = new URLSearchParams();
    if (data.destination) params.set("destination", data.destination);
    if (data.checkIn) params.set("checkIn", data.checkIn);
    if (data.checkOut) params.set("checkOut", data.checkOut);
    if (data.rooms) params.set("rooms", data.rooms.toString());
    if (data.adults) params.set("adults", data.adults.toString());
    if (data.children !== undefined)
      params.set("child", data.children.toString());
    if (data.selectedExperience)
      params.set("selectedExperience", data.selectedExperience);
    if (data.promoCode) params.set("promoCode", data.promoCode);

    if (data.destinationType) {
      params.set("destinationType", data.destinationType);
      if (data.destinationType === "city" && data.cityCode) {
        params.set("cityCode", data.cityCode);
      } else if (data.destinationType === "country" && data.countryCode) {
        params.set("countryCode", data.countryCode);
      }
    }
    if (data.countryName) params.set("countryName", data.countryName);
    if (data.cityName) params.set("cityName", data.cityName);
    if (data.searchType) params.set("searchType", data.searchType);
    if (data.roomList) params.set("roomList", JSON.stringify(data.roomList));
    return params.toString();
  };

  const handleSearch = (data: SearchData) => {
    const queryString = constructQueryString(data);
    setSearchData(data);
    router.push(`${propertyListUrl}?${queryString}`);
  };

  // Map Sitecore Fields directly falling back to DEFAULT_LABELS values
  const labels: SearchPropertyLabels = {
    editLabel: fields?.editLabel?.value || DEFAULT_LABELS.editLabel,
    continueLabel: fields?.continueLabel?.value || DEFAULT_LABELS.continueLabel,
    chooseDatesLabel:
      fields?.chooseDatesLabel?.value || DEFAULT_LABELS.chooseDatesLabel,
    selectDatesLabel:
      fields?.selectDatesLabel?.value || DEFAULT_LABELS.selectDatesLabel,
    roomSingleLabel:
      fields?.roomSingleLabel?.value || DEFAULT_LABELS.roomSingleLabel,
    roomPluralLabel:
      fields?.roomPluralLabel?.value || DEFAULT_LABELS.roomPluralLabel,
    guestSingleLabel:
      fields?.guestSingleLabel?.value || DEFAULT_LABELS.guestSingleLabel,
    guestPluralLabel:
      fields?.guestPluralLabel?.value || DEFAULT_LABELS.guestPluralLabel,
    nightSingleLabel:
      fields?.nightSingleLabel?.value || DEFAULT_LABELS.nightSingleLabel,
    nightPluralLabel:
      fields?.nightPluralLabel?.value || DEFAULT_LABELS.nightPluralLabel,
    searchPropertiesLabel:
      fields?.searchPropertiesLabel?.value ||
      DEFAULT_LABELS.searchPropertiesLabel,
    ageBasedRatesLabel:
      fields?.ageBasedRatesLabel?.value || DEFAULT_LABELS.ageBasedRatesLabel,
    orLabel: fields?.orLabel?.value || DEFAULT_LABELS.orLabel,
    customLabel: fields?.customLabel?.value || DEFAULT_LABELS.customLabel,
    customSubtitle:
      fields?.customSubtitle?.value || DEFAULT_LABELS.customSubtitle,
    removeLabel: fields?.removeLabel?.value || DEFAULT_LABELS.removeLabel,
    headerSearchTitle:
      fields?.headerSearchTitle?.value || DEFAULT_LABELS.headerSearchTitle,
    headerDatesTitle:
      fields?.headerDatesTitle?.value || DEFAULT_LABELS.headerDatesTitle,
    headerRoomGuestTitle:
      fields?.headerRoomGuestTitle?.value ||
      DEFAULT_LABELS.headerRoomGuestTitle,
    headerReviewDetailsTitle:
      fields?.headerReviewDetailsTitle?.value ||
      DEFAULT_LABELS.headerReviewDetailsTitle,

    monthLabels: [
      t("January"),
      t("February"),
      t("March"),
      t("April"),
      t("May"),
      t("June"),
      t("July"),
      t("August"),
      t("September"),
      t("October"),
      t("November"),
      t("December"),
    ],

    searchInputPlaceholders: fields?.searchInputPlaceholders
      .map((item) => item?.fields?.Text?.value)
      .filter((val): val is string => !!val),

    nearLabel: fields?.nearLabel?.value || DEFAULT_LABELS.nearLabel,
    whereCanWeTakeYouLabel:
      fields?.whereCanWeTakeYouLabel?.value ||
      DEFAULT_LABELS.whereCanWeTakeYouLabel,
    findWhatMovesYouLabel:
      fields?.findWhatMovesYouLabel?.value ||
      DEFAULT_LABELS.findWhatMovesYouLabel,

    byDestinationLabel:
      fields?.byDestinationLabel?.value || DEFAULT_LABELS.byDestinationLabel,
    byExperienceLabel:
      fields?.byExperienceLabel?.value || DEFAULT_LABELS.byExperienceLabel,
    destinationsSectionTitle:
      fields?.destinationsSectionTitle?.value ||
      DEFAULT_LABELS.destinationsSectionTitle,
    propertiesSectionTitle:
      fields?.propertiesSectionTitle?.value ||
      DEFAULT_LABELS.propertiesSectionTitle,
    pointsOfInterestSectionTitle:
      fields?.pointsOfInterestSectionTitle?.value ||
      DEFAULT_LABELS.pointsOfInterestSectionTitle,
    noMatchingDestinationsLabel:
      fields?.noMatchingDestinationsLabel?.value ||
      DEFAULT_LABELS.noMatchingDestinationsLabel,
    useCurrentLocationLabel:
      fields?.useCurrentLocationLabel?.value ||
      DEFAULT_LABELS.useCurrentLocationLabel,
    turnOnLocationAccessLabel:
      fields?.turnOnLocationAccessLabel?.value ||
      DEFAULT_LABELS.turnOnLocationAccessLabel,
    recentSearchesSectionTitle:
      fields?.recentSearchesSectionTitle?.value ||
      DEFAULT_LABELS.recentSearchesSectionTitle,
    exploreTheWorldSectionTitle:
      fields?.exploreTheWorldSectionTitle?.value ||
      DEFAULT_LABELS.exploreTheWorldSectionTitle,
    curatedExperiencesSectionTitle:
      fields?.curatedExperiencesSectionTitle?.value ||
      DEFAULT_LABELS.curatedExperiencesSectionTitle,

    exactDateTabLabel:
      fields?.exactDateTabLabel?.value || DEFAULT_LABELS.exactDateTabLabel,
    flexibleTabLabel:
      fields?.flexibleTabLabel?.value || DEFAULT_LABELS.flexibleTabLabel,
    whenAreYouStayingHeading:
      fields?.whenAreYouStayingHeading?.value ||
      DEFAULT_LABELS.whenAreYouStayingHeading,
    checkInLabel: fields?.checkInLabel?.value || DEFAULT_LABELS.checkInLabel,
    checkOutLabel: fields?.checkOutLabel?.value || DEFAULT_LABELS.checkOutLabel,

    whosStayingHeading:
      fields?.whosStayingHeading?.value || DEFAULT_LABELS.whosStayingHeading,
    roomHeaderPrefix:
      fields?.roomHeaderPrefix?.value || DEFAULT_LABELS.roomHeaderPrefix,
    adultsLabel: fields?.adultsLabel?.value || DEFAULT_LABELS.adultsLabel,
    childrenLabel: fields?.childrenLabel?.value || DEFAULT_LABELS.childrenLabel,
    addAnotherRoomLabel:
      fields?.addAnotherRoomLabel?.value || DEFAULT_LABELS.addAnotherRoomLabel,
    presetLastBookingName:
      fields?.presetLastBookingName?.value ||
      DEFAULT_LABELS.presetLastBookingName,
    presetLastBookingSubtitle:
      fields?.presetLastBookingSubtitle?.value ||
      DEFAULT_LABELS.presetLastBookingSubtitle,
    presetJustMeName:
      fields?.presetJustMeName?.value || DEFAULT_LABELS.presetJustMeName,
    presetJustMeSubtitle:
      fields?.presetJustMeSubtitle?.value ||
      DEFAULT_LABELS.presetJustMeSubtitle,
    presetTwoOfUsName:
      fields?.presetTwoOfUsName?.value || DEFAULT_LABELS.presetTwoOfUsName,
    presetTwoOfUsSubtitle:
      fields?.presetTwoOfUsSubtitle?.value ||
      DEFAULT_LABELS.presetTwoOfUsSubtitle,
    presetGroupFriendsName:
      fields?.presetGroupFriendsName?.value ||
      DEFAULT_LABELS.presetGroupFriendsName,
    presetGroupFriendsSubtitle:
      fields?.presetGroupFriendsSubtitle?.value ||
      DEFAULT_LABELS.presetGroupFriendsSubtitle,

    destinationLabel:
      fields?.destinationLabel?.value || DEFAULT_LABELS.destinationLabel,
    datesLabel: fields?.datesLabel?.value || DEFAULT_LABELS.datesLabel,
    roomsLabel: fields?.roomsLabel?.value || DEFAULT_LABELS.roomsLabel,
    addPromoCodeLabel:
      fields?.addPromoCodeLabel?.value || DEFAULT_LABELS.addPromoCodeLabel,
    enterPromoCodePlaceholder:
      fields?.enterPromoCodePlaceholder?.value ||
      DEFAULT_LABELS.enterPromoCodePlaceholder,
    includeTaxesLabel:
      fields?.includeTaxesLabel?.value || DEFAULT_LABELS.includeTaxesLabel,

    weekdayLabels: [
      t("Monday"),
      t("Tuesday"),
      t("Wednesday"),
      t("Thursday"),
      t("Friday"),
      t("Saturday"),
      t("Sunday"),
    ],
  };

  return (
    <SearchProperty
      key={JSON.stringify(searchData)}
      isEdit={isEdit}
      initialSearchData={searchData}
      onSearch={handleSearch}
      labels={labels}
      propertyDetailUrl={propertyDetailUrl}
    />
  );
};

export const Default = (props: SearchPanelProps): JSX.Element => {
  const { page: sitecorePage } = useSitecore();
  const isEditing = sitecorePage?.mode?.isEditing ?? false;
  const id = props.params?.RenderingIdentifier;

  // Fallback view for SSR/Suspense loading state (acts as skeletal fallback without url search params)
  const SearchBarFallback = (): JSX.Element => (
    <SearchProperty isEdit={false} />
  );

  return (
    <div id={id}>
      {isEditing ? (
        <SearchBarFallback />
      ) : (
        <Suspense fallback={<SearchBarFallback />}>
          <SearchPanelInner props={props} />
        </Suspense>
      )}
    </div>
  );
};
