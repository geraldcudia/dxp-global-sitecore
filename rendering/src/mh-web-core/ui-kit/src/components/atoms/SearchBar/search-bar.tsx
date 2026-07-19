"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "../Modal";
import dayjs, { Dayjs } from "dayjs";
import {
  SearchBarProps,
  SearchData,
  SearchBarVariant,
  RoomDetail,
  SEARCH_BAR_THEME,
} from "./search-bar.types";
import { SearchDestination } from "./search-destination";
import { SearchDates } from "./search-dates";
import { SearchRoomsGuests } from "./search-rooms-guests";
import { SearchPromoCode } from "./search-promo-code";
import { SearchStayType } from "./search-stay-type";
import { Button } from "../Button/button";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  listingPageUrl,
  variant = "dark",
  className,
  initialData,
  destinationLabel,
  destinationPlaceholder,
  checkInCheckOutLabel,
  roomsGuestsLabel,
  promoCodeLabel,
  findHotelsButtonLabel,
  adultLabel,
  adultHelpText,
  childLabel,
  childHelpText,
  infantLabel,
  infantHelpText,
  maxGuests,
  maxRooms,
  suggestionData,

  // Destination labels
  useCurrentLocationLabel,
  nearLocationLabel,
  recentSearchesLabel,
  trendingDestinationLabel,
  trendingPropertiesLabel,
  destinationsLabel,
  propertiesLabel,
  propertiesCountLabel,
  noMatchesLabel,

  // Dates labels
  selectDatesLabel,
  selectCheckoutLabel,
  cancelLabel,
  selectNightsLabelTemplate,
  selectNightsLabel,
  weekdays,
  soldOutLabel,

  // Rooms & Guests labels
  roomLabel,
  roomsLabel,
  guestLabel,
  guestsLabel,
  applyLabel,
  removeLabel,

  // Promo Code labels
  promoPlaceholder,
  applyButtonLabel,
  appliedPromoLabelPrefix,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const [destination, setDestination] = useState(
    initialData?.destination || "",
  );
  const [startDate, setStartDate] = useState<Dayjs | null>(
    initialData?.checkIn ? dayjs(initialData.checkIn) : dayjs(),
  );

  const [endDate, setEndDate] = useState<Dayjs | null>(
    initialData?.checkOut ? dayjs(initialData.checkOut) : dayjs().add(1, "day"),
  );

  const [rooms, setRooms] = useState(initialData?.rooms || 1);
  const [roomDetail, setRoomDetail] = useState<RoomDetail[]>(
    initialData?.roomDetail || [
      {
        adult: initialData?.adults || 2,
        child: initialData?.child || 0,
        infant: 0,
      },
    ],
  );

  const [promoCode, setPromoCode] = useState(initialData?.promoCode || "");
  const [appliedPromo, setAppliedPromo] = useState(
    initialData?.promoCode || "",
  );

  const [selectedStayTypes, setSelectedStayTypes] = useState<string[]>(
    initialData?.selectedStayTypes || [],
  );

  // Sync state if initialData updates
  useEffect(() => {
    if (initialData) {
      if (initialData.destination !== undefined)
        setDestination(initialData.destination);
      if (initialData.checkIn !== undefined)
        setStartDate(initialData.checkIn ? dayjs(initialData.checkIn) : null);
      if (initialData.checkOut !== undefined)
        setEndDate(initialData.checkOut ? dayjs(initialData.checkOut) : null);
      if (initialData.rooms !== undefined) setRooms(initialData.rooms);
      if (initialData.roomDetail !== undefined)
        setRoomDetail(initialData.roomDetail);
      if (initialData.promoCode !== undefined) {
        setPromoCode(initialData.promoCode);
        setAppliedPromo(initialData.promoCode);
      }
      if (initialData.selectedStayTypes !== undefined) {
        setSelectedStayTypes(initialData.selectedStayTypes);
      }
    }
  }, [initialData]);

  // --- Modal State ---
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Sticky State ---
  const [isSticky, setIsSticky] = useState(false);
  const initialOffsetRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      if (containerRef.current) {
        if (!isSticky) {
          const rect = containerRef.current.getBoundingClientRect();
          initialOffsetRef.current = rect.top + window.scrollY;
        }

        const threshold = initialOffsetRef.current ?? 150;
        setIsSticky(window.scrollY >= threshold);
      }
    };

    window.addEventListener("scroll", handleScroll);
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [isSticky]);

  // --- Dropdown Active States ---
  const [activeDropdown, setActiveDropdown] = useState<
    "destination" | "dates" | "guests" | "promo" | null
  >(null);

  // --- Refs for outside click handling ---
  const destinationRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLDivElement>(null);
  const guestRef = useRef<HTMLDivElement>(null);
  const promoRef = useRef<HTMLDivElement>(null);

  // Handle outside click to close dropdowns
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        activeDropdown === "destination" &&
        destinationRef.current &&
        !destinationRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      } else if (
        activeDropdown === "dates" &&
        dateRef.current &&
        !dateRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      } else if (
        activeDropdown === "guests" &&
        guestRef.current &&
        !guestRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      } else if (
        activeDropdown === "promo" &&
        promoRef.current &&
        !promoRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [activeDropdown]);

  // Handle segment clicks (toggle dropdown inside modal, open modal if main bar)
  const handleSegmentClick = (
    dropdown: "destination" | "dates" | "guests" | "promo" | null,
  ) => {
    if (!isModalOpen) {
      if (dropdown) {
        setIsModalOpen(true);
        setActiveDropdown(dropdown);
      }
    } else {
      setActiveDropdown(dropdown);
    }
  };

  // Handle Search Submission
  const handleSearchSubmit = () => {
    const totalAdults = roomDetail.reduce((sum, r) => sum + r.adult, 0);
    const totalChildren = roomDetail.reduce(
      (sum, r) => sum + (r.child || 0),
      0,
    );
    const totalInfants = roomDetail.reduce(
      (sum, r) => sum + (r.infant || 0),
      0,
    );

    const searchData: SearchData = {
      destination,
      checkIn: startDate ? startDate.format("YYYY-MM-DD") : "",
      checkOut: endDate ? endDate.format("YYYY-MM-DD") : "",
      rooms,
      roomDetail,
      adults: totalAdults,
      child: totalChildren + totalInfants,
      promoCode: appliedPromo,
      selectedStayTypes,
    };

    if (listingPageUrl) {
      const params = new URLSearchParams();
      if (searchData.destination)
        params.append("destination", searchData.destination);
      if (searchData.checkIn) params.append("checkIn", searchData.checkIn);
      if (searchData.checkOut) params.append("checkOut", searchData.checkOut);
      if (searchData.rooms) params.append("rooms", String(searchData.rooms));
      if (searchData.adults) params.append("adults", String(searchData.adults));
      if (searchData.child) params.append("child", String(searchData.child));
      if (searchData.promoCode)
        params.append("promoCode", searchData.promoCode);
      if (
        searchData.selectedStayTypes &&
        searchData.selectedStayTypes.length > 0
      ) {
        params.append(
          "selectedStayTypes",
          searchData.selectedStayTypes.join(","),
        );
      }
      if (searchData.roomDetail && searchData.roomDetail.length > 0) {
        params.append("roomDetail", JSON.stringify(searchData.roomDetail));
      }
      router.push(`${listingPageUrl}?${params.toString()}`);
    }

    if (onSearch) {
      onSearch(searchData);
    } else if (!listingPageUrl) {
      console.log("Search Data:", searchData);
    }
  };

  const activeVariant: SearchBarVariant = variant;

  return (
    <>
      <div
        ref={containerRef}
        className={cn(
          "w-full relative transition-all duration-500 ease-in-out",
          isSticky ? "h-[80px] md:h-[94px]" : "h-auto",
          className,
        )}
      >
        <div
          className={cn(
            "w-full transition-all duration-500 ease-in-out z-40",
            isSticky
              ? "fixed top-0 left-0 right-0 py-0 max-w-full rounded-none"
              : "relative mx-auto  rounded-none",
            activeVariant === "dark"
              ? isSticky
                ? "bg-[#13213c] border-b border-white/10 text-white shadow-[0px_4px_4px_rgba(0,0,0,0.16)] px-4 md:px-[48px]"
                : "bg-[#13213c]/90 backdrop-blur-[4px] border border-white/10 text-white shadow-[0px_4px_8px_rgba(0,0,0,0.16)]"
              : isSticky
                ? "bg-white border-b border-gray-100 text-[#13213c] shadow-[0px_2px_2px_rgba(0,0,0,0.04)] px-4 md:px-[48px]"
                : "bg-white border border-gray-100 text-[#13213c] shadow-[0px_4px_24px_rgba(0,0,0,0.08)]",
          )}
        >
          {/* Desktop Search Bar (Hidden on Mobile, Visible on md and up) */}
          <div className="hidden md:flex w-full mx-auto flex-row items-center justify-between transition-all duration-500 ease-in-out gap-[16px]">
            {/* Fields Container */}
            <div className="flex flex-[944] flex-row items-center min-w-0">
              <SearchDestination
                value={destination}
                onChange={setDestination}
                variant={activeVariant}
                activeDropdown={null}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={destinationRef}
                isSticky={isSticky}
                label={destinationLabel}
                placeholder={destinationPlaceholder}
                suggestionData={suggestionData}
                useCurrentLocationLabel={useCurrentLocationLabel}
                nearLocationLabel={nearLocationLabel}
                recentSearchesLabel={recentSearchesLabel}
                trendingDestinationLabel={trendingDestinationLabel}
                trendingPropertiesLabel={trendingPropertiesLabel}
                destinationsLabel={destinationsLabel}
                propertiesLabel={propertiesLabel}
                propertiesCountLabel={propertiesCountLabel}
                noMatchesLabel={noMatchesLabel}
              />

              <div className="h-[62px] w-px shrink-0 bg-gray-neutral-300" />

              <SearchDates
                startDate={startDate}
                endDate={endDate}
                onChange={(start, end) => {
                  setStartDate(start);
                  setEndDate(end);
                }}
                variant={activeVariant}
                activeDropdown={null}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={dateRef}
                isSticky={isSticky}
                label={checkInCheckOutLabel}
                selectDatesLabel={selectDatesLabel}
                selectCheckoutLabel={selectCheckoutLabel}
                cancelLabel={cancelLabel}
                selectNightsLabelTemplate={selectNightsLabelTemplate}
                selectNightsLabel={selectNightsLabel}
                weekdays={weekdays}
                soldOutLabel={soldOutLabel}
              />

              <div className="h-[62px] w-px shrink-0 bg-gray-neutral-300" />

              <SearchRoomsGuests
                rooms={rooms}
                roomDetail={roomDetail}
                onChange={(r, rd) => {
                  setRooms(r);
                  setRoomDetail(rd);
                }}
                variant={activeVariant}
                activeDropdown={null}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={guestRef}
                isSticky={isSticky}
                label={roomsGuestsLabel}
                adultLabel={adultLabel}
                adultHelpText={adultHelpText}
                childLabel={childLabel}
                childHelpText={childHelpText}
                infantLabel={infantLabel}
                infantHelpText={infantHelpText}
                maxGuests={maxGuests}
                maxRooms={maxRooms}
                roomLabel={roomLabel}
                roomsLabel={roomsLabel}
                guestLabel={guestLabel}
                guestsLabel={guestsLabel}
                cancelLabel={cancelLabel}
                applyLabel={applyLabel}
                removeLabel={removeLabel}
              />

              {/* Vertical Divider */}
              <div className="h-[62px] w-px shrink-0 bg-gray-neutral-300" />
            </div>

            {/* Actions Container */}
            <div className="flex flex-[368] flex-row items-center gap-[24px] pl-[16px] pr-[16px] py-[16px]">
              <SearchPromoCode
                promoCode={promoCode}
                appliedPromo={appliedPromo}
                onPromoChange={setPromoCode}
                onApplyPromo={setAppliedPromo}
                variant={activeVariant}
                activeDropdown={null}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={promoRef}
                isSticky={isSticky}
                label={promoCodeLabel}
                placeholder={promoPlaceholder}
                applyButtonLabel={applyButtonLabel}
                appliedPromoLabelPrefix={appliedPromoLabelPrefix}
              />

              {/* Desktop Find Hotels Button */}
              <div className="flex items-center shrink-0">
                <Button
                  type={
                    activeVariant === "light" && !isSticky
                      ? "primary"
                      : "default"
                  }
                  size={"medium"}
                  onClick={handleSearchSubmit}
                  trailingIcon={
                    <DynamicIcon
                      name="chevron-right"
                      className="size-5"
                      aria-hidden
                    />
                  }
                  className={cn(
                    "flex gap-[8px] items-center justify-center font-sans font-medium text-[16px] tracking-[1.6px] uppercase px-[20px] py-[12px] cursor-pointer select-none rounded-none border-0",
                    activeVariant === "dark"
                      ? "bg-white hover:bg-white/95 text-[#13213c]"
                      : "bg-[#13213c] hover:bg-[#13213c]/95 text-white",
                  )}
                >
                  {findHotelsButtonLabel || "Find Hotels"}
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar Summary (Visible on Mobile, Hidden on Desktop) */}
          <div
            onClick={() => setIsModalOpen(true)}
            className={cn(
              "flex md:hidden w-full items-center cursor-pointer select-none",
              SEARCH_BAR_THEME[activeVariant].text,
            )}
          >
            <SearchDestination
              value={destination}
              onChange={setDestination}
              variant={activeVariant}
              activeDropdown={null}
              setActiveDropdown={handleSegmentClick}
              dropdownRef={destinationRef}
              isSticky={isSticky}
              label={destinationLabel}
              placeholder={destinationPlaceholder}
              suggestionData={suggestionData}
              useCurrentLocationLabel={useCurrentLocationLabel}
              nearLocationLabel={nearLocationLabel}
              recentSearchesLabel={recentSearchesLabel}
              trendingDestinationLabel={trendingDestinationLabel}
              trendingPropertiesLabel={trendingPropertiesLabel}
              destinationsLabel={destinationsLabel}
              propertiesLabel={propertiesLabel}
              propertiesCountLabel={propertiesCountLabel}
              noMatchesLabel={noMatchesLabel}
            />
          </div>
        </div>
      </div>

      {/* Full Screen Modal Overlay */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setActiveDropdown(null);
        }}
        showCloseButton={false} // Hide default close button to render our own custom close button matching Figma exactly!
        backdropBgColor={
          variant === "light"
            ? "bg-[#f5f5f5] md:bg-[#f5f5f5]/90"
            : "bg-[#13213c] md:bg-[#13213c]/90"
        }
        backdropBlur="backdrop-blur-none md:backdrop-blur-[8px]"
        position="top"
        className="pt-0 px-0 pb-0 md:pt-[100px] md:px-[48px] md:pb-10"
      >
        {/* --- MOBILE MODAL CONTENT (Visible on mobile, hidden on desktop) --- */}
        <div className="flex md:hidden flex-col min-h-screen pb-[120px]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-4 w-full relative">
            <span
              className={cn(
                "mx-auto font-sans font-medium text-[16px] tracking-[1.6px] uppercase",
                SEARCH_BAR_THEME[variant].text,
              )}
            >
              YOUR SEARCH
            </span>

            <button
              onClick={() => {
                setIsModalOpen(false);
                setActiveDropdown(null);
              }}
              className={cn(
                "absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center p-1 border-0 bg-transparent cursor-pointer",
                SEARCH_BAR_THEME[variant].text,
              )}
            >
              <DynamicIcon name="close" className="size-6" />
            </button>
          </div>

          {/* Main Body */}
          <div className="px-4 flex-1 flex flex-col gap-6">
            <div className="w-full bg-white shadow-[0px_4px_24px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col">
              <SearchDestination
                value={destination}
                onChange={setDestination}
                variant="light"
                activeDropdown={activeDropdown}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={destinationRef}
                isSticky={false}
                autoFocus={activeDropdown === "destination"}
                label={destinationLabel}
                placeholder={destinationPlaceholder}
                suggestionData={suggestionData}
                useCurrentLocationLabel={useCurrentLocationLabel}
                nearLocationLabel={nearLocationLabel}
                recentSearchesLabel={recentSearchesLabel}
                trendingDestinationLabel={trendingDestinationLabel}
                trendingPropertiesLabel={trendingPropertiesLabel}
                destinationsLabel={destinationsLabel}
                propertiesLabel={propertiesLabel}
                propertiesCountLabel={propertiesCountLabel}
                noMatchesLabel={noMatchesLabel}
              />

              <SearchDates
                startDate={startDate}
                endDate={endDate}
                onChange={(start, end) => {
                  setStartDate(start);
                  setEndDate(end);
                }}
                variant="light"
                activeDropdown={activeDropdown}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={dateRef}
                isSticky={false}
                label={checkInCheckOutLabel}
                selectDatesLabel={selectDatesLabel}
                selectCheckoutLabel={selectCheckoutLabel}
                cancelLabel={cancelLabel}
                selectNightsLabelTemplate={selectNightsLabelTemplate}
                selectNightsLabel={selectNightsLabel}
                weekdays={weekdays}
                soldOutLabel={soldOutLabel}
              />

              <SearchRoomsGuests
                rooms={rooms}
                roomDetail={roomDetail}
                onChange={(r, rd) => {
                  setRooms(r);
                  setRoomDetail(rd);
                }}
                variant="light"
                activeDropdown={activeDropdown}
                setActiveDropdown={handleSegmentClick}
                dropdownRef={guestRef}
                isSticky={false}
                label={roomsGuestsLabel}
                adultLabel={adultLabel}
                adultHelpText={adultHelpText}
                childLabel={childLabel}
                childHelpText={childHelpText}
                infantLabel={infantLabel}
                infantHelpText={infantHelpText}
                maxGuests={maxGuests}
                maxRooms={maxRooms}
                roomLabel={roomLabel}
                roomsLabel={roomsLabel}
                guestLabel={guestLabel}
                guestsLabel={guestsLabel}
                cancelLabel={cancelLabel}
                applyLabel={applyLabel}
                removeLabel={removeLabel}
              />
            </div>

            {destination && (
              <div className="w-full  mx-auto">
                <SearchStayType
                  selectedStayTypes={selectedStayTypes}
                  onChange={setSelectedStayTypes}
                  variant={variant}
                  label="Choose your kind of stay"
                />
              </div>
            )}
          </div>

          {/* Sticky Bottom UPDATE CTA */}
          <div
            className={cn(
              "fixed bottom-0 left-0 right-0 p-4 pb-8 z-40 border-t",
              variant === "light"
                ? "bg-[#f5f5f5] border-gray-200"
                : "bg-[#13213c] border-white/10",
            )}
          >
            <Button
              type="primary"
              size="medium"
              onClick={() => {
                handleSearchSubmit();
                setIsModalOpen(false);
              }}
              className={cn(
                "w-full uppercase font-bold tracking-[1.4px] h-12 flex items-center justify-center transition-colors rounded-none",
                variant === "light"
                  ? "bg-[#13213c] text-white hover:bg-[#13213c]/90"
                  : "bg-white text-[#13213c] hover:bg-white/90 border border-white",
              )}
            >
              UPDATE
            </Button>
          </div>
        </div>

        {/* --- DESKTOP MODAL CONTENT (Hidden on mobile, visible on desktop) --- */}
        <div className="hidden md:block w-full">
          <button
            onClick={() => {
              setIsModalOpen(false);
              setActiveDropdown(null);
            }}
            className={cn(
              "fixed top-[28px] right-4 md:right-[48px] size-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-all duration-300 cursor-pointer border-0 outline-none focus:ring-2 focus:ring-white/50",
            )}
            title="Close Modal"
          >
            <DynamicIcon name="close" className="size-4" aria-hidden />
          </button>
          <div className="w-full mx-auto bg-white border border-gray-100 text-[#13213c] shadow-2xl relative">
            {/* Standard Desktop Popped Search Bar */}
            <div className="w-full mx-auto flex flex-row items-center justify-between gap-[16px]">
              {/* Fields Container */}
              <div className="flex flex-[944] flex-row items-center min-w-0">
                <SearchDestination
                  value={destination}
                  onChange={setDestination}
                  variant="light"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={handleSegmentClick}
                  dropdownRef={destinationRef}
                  isSticky={false}
                  autoFocus={activeDropdown === "destination"}
                  label={destinationLabel}
                  placeholder={destinationPlaceholder}
                  suggestionData={suggestionData}
                  useCurrentLocationLabel={useCurrentLocationLabel}
                  nearLocationLabel={nearLocationLabel}
                  recentSearchesLabel={recentSearchesLabel}
                  trendingDestinationLabel={trendingDestinationLabel}
                  trendingPropertiesLabel={trendingPropertiesLabel}
                  destinationsLabel={destinationsLabel}
                  propertiesLabel={propertiesLabel}
                  propertiesCountLabel={propertiesCountLabel}
                  noMatchesLabel={noMatchesLabel}
                />

                <div className="h-[62px] w-px shrink-0 bg-gray-200" />

                <SearchDates
                  startDate={startDate}
                  endDate={endDate}
                  onChange={(start, end) => {
                    setStartDate(start);
                    setEndDate(end);
                  }}
                  variant="light"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={handleSegmentClick}
                  dropdownRef={dateRef}
                  isSticky={false}
                  label={checkInCheckOutLabel}
                  selectDatesLabel={selectDatesLabel}
                  selectCheckoutLabel={selectCheckoutLabel}
                  cancelLabel={cancelLabel}
                  selectNightsLabelTemplate={selectNightsLabelTemplate}
                  selectNightsLabel={selectNightsLabel}
                  weekdays={weekdays}
                  soldOutLabel={soldOutLabel}
                />

                <div className="h-[62px] w-px shrink-0 bg-gray-200" />

                <SearchRoomsGuests
                  rooms={rooms}
                  roomDetail={roomDetail}
                  onChange={(r, rd) => {
                    setRooms(r);
                    setRoomDetail(rd);
                  }}
                  variant="light"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={handleSegmentClick}
                  dropdownRef={guestRef}
                  isSticky={false}
                  label={roomsGuestsLabel}
                  adultLabel={adultLabel}
                  adultHelpText={adultHelpText}
                  childLabel={childLabel}
                  childHelpText={childHelpText}
                  infantLabel={infantLabel}
                  infantHelpText={infantHelpText}
                  maxGuests={maxGuests}
                  maxRooms={maxRooms}
                  roomLabel={roomLabel}
                  roomsLabel={roomsLabel}
                  guestLabel={guestLabel}
                  guestsLabel={guestsLabel}
                  cancelLabel={cancelLabel}
                  applyLabel={applyLabel}
                  removeLabel={removeLabel}
                />

                <div className="h-[62px] w-px shrink-0 bg-gray-200" />
              </div>

              {/* Actions Container */}
              <div className="flex flex-[368] flex-row items-center gap-[24px] pl-[16px] pr-[16px] py-[16px]">
                <SearchPromoCode
                  promoCode={promoCode}
                  appliedPromo={appliedPromo}
                  onPromoChange={setPromoCode}
                  onApplyPromo={setAppliedPromo}
                  variant="light"
                  activeDropdown={activeDropdown}
                  setActiveDropdown={handleSegmentClick}
                  dropdownRef={promoRef}
                  isSticky={false}
                  label={promoCodeLabel}
                  placeholder={promoPlaceholder}
                  applyButtonLabel={applyButtonLabel}
                  appliedPromoLabelPrefix={appliedPromoLabelPrefix}
                />

                {/* Modal Submit Button */}
                <div className="flex items-center shrink-0">
                  <Button
                    type="primary"
                    size="medium"
                    onClick={() => {
                      handleSearchSubmit();
                      setIsModalOpen(false);
                    }}
                    trailingIcon={
                      <DynamicIcon
                        name="chevron-right"
                        className="size-5"
                        aria-hidden
                      />
                    }
                    className="uppercase font-bold tracking-[1.4px] rounded-none border-0"
                  >
                    {findHotelsButtonLabel || "Find Hotels"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {destination && (
            <div className="w-full  mx-auto">
              <SearchStayType
                selectedStayTypes={selectedStayTypes}
                onChange={setSelectedStayTypes}
                variant={variant}
                className="pt-6 pb-2"
                label="Choose your kind of stay"
              />
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};

export default SearchBar;
