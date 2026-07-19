"use client";

import React, { useState, useEffect } from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { RoomsGuestsProps, RoomDetail, SEARCH_BAR_THEME } from "./search-bar.types";
import { cn } from "../../../lib/utils";

const MinusButton: React.FC<{ disabled?: boolean; onClick?: () => void }> = ({
  disabled,
  onClick,
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={cn(
      "size-8 rounded-full flex items-center justify-center transition-colors shrink-0 outline-none select-none",
      disabled
        ? "bg-[#d4d4d4] text-[#7a7a7a] cursor-not-allowed"
        : "border border-[#13213c] text-[#13213c] hover:bg-[#13213c]/5 cursor-pointer",
    )}
  >
    <DynamicIcon name="minus" className="size-3" aria-hidden />
  </button>
);

const PlusButton: React.FC<{ disabled?: boolean; onClick?: () => void }> = ({
  disabled,
  onClick,
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={cn(
      "size-8 rounded-full flex items-center justify-center transition-colors shrink-0 outline-none select-none",
      disabled
        ? "bg-[#d4d4d4] text-[#7a7a7a] cursor-not-allowed"
        : "border border-[#13213c] text-[#13213c] hover:bg-[#13213c]/5 cursor-pointer",
    )}
  >
    <DynamicIcon name="plus" className="size-3" aria-hidden />
  </button>
);

export const SearchRoomsGuests: React.FC<RoomsGuestsProps> = ({
  rooms,
  roomDetail,
  onChange,
  variant,
  activeDropdown,
  setActiveDropdown,
  dropdownRef,
  isSticky,
  label,
  adultLabel,
  adultHelpText,
  childLabel,
  childHelpText,
  infantLabel,
  infantHelpText,
  maxGuests,
  maxRooms,
  roomLabel = "Room",
  roomsLabel = "Rooms",
  guestLabel = "Guest",
  guestsLabel = "Guests",
  cancelLabel = "Cancel",
  applyLabel = "Apply",
  removeLabel = "Remove",
}) => {
  const theme = SEARCH_BAR_THEME[variant];

  // --- Local States for isolation before Apply is clicked ---
  const [localRooms, setLocalRooms] = useState(rooms);
  const [localRoomDetail, setLocalRoomDetail] =
    useState<RoomDetail[]>(roomDetail);

  // Sync state with parent props when dropdown is opened
  useEffect(() => {
    if (activeDropdown === "guests") {
      setLocalRooms(rooms);
      // Deep copy to prevent mutating parent state before Apply
      setLocalRoomDetail(JSON.parse(JSON.stringify(roomDetail)));
    }
  }, [activeDropdown, rooms, roomDetail]);

  const handleToggle = () => {
    setActiveDropdown(activeDropdown === "guests" ? null : "guests");
  };

  const getGuestString = () => {
    const totalAdults = roomDetail.reduce((sum, r) => sum + r.adult, 0);
    const totalChildren = roomDetail.reduce(
      (sum, r) => sum + (r.child || 0),
      0,
    );
    // Exclude infants from the guest count display in the search bar!
    const totalGuests = totalAdults + totalChildren;

    const roomStr = rooms === 1 ? `1 ${roomLabel}` : `${rooms} ${roomsLabel}`;
    const guestStr = totalGuests === 1 ? `1 ${guestLabel}` : `${totalGuests} ${guestsLabel}`;
    return `${roomStr}, ${guestStr}`;
  };

  const handleRoomsChange = (newRooms: number) => {
    const limit = maxRooms || 9; // up to 9 rooms max as per criteria
    if (newRooms < 1 || newRooms > limit) return;

    setLocalRooms(newRooms);
    setLocalRoomDetail((prev) => {
      const copy = [...prev];
      if (newRooms > copy.length) {
        // Add more rooms with default values: 1 Adult, 0 Children, 0 Infants as per criteria
        for (let i = copy.length; i < newRooms; i++) {
          copy.push({ adult: 1, child: 0, infant: 0 });
        }
      } else if (newRooms < copy.length) {
        // Truncate rooms
        return copy.slice(0, newRooms);
      }
      return copy;
    });
  };

  const handleRemoveRoom = (index: number) => {
    if (localRooms <= 1) return;
    setLocalRooms((prev) => prev - 1);
    setLocalRoomDetail((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateRoomGuest = (
    roomIndex: number,
    type: "adult" | "child" | "infant",
    operation: "add" | "sub",
  ) => {
    setLocalRoomDetail((prev) =>
      prev.map((r, idx) => {
        if (idx !== roomIndex) return r;

        const currentVal = r[type] || 0;
        let newVal = currentVal;

        const roomGuestLimit = maxGuests || 12; // 12 people per room max as per criteria
        const currentTotalGuests =
          (r.adult || 0) + (r.child || 0) + (r.infant || 0);

        if (operation === "add") {
          // If total room guests exceeds the 12 person cap, block adding
          if (currentTotalGuests >= roomGuestLimit) {
            return r;
          }
          const maxLimit = type === "infant" ? 4 : roomGuestLimit;
          newVal = Math.min(maxLimit, currentVal + 1);
        } else {
          // Allow decreasing adult to 0 so we can validate it
          const minLimit = 0;
          newVal = Math.max(minLimit, currentVal - 1);
        }

        return { ...r, [type]: newVal };
      }),
    );
  };

  const handleApply = () => {
    onChange(localRooms, localRoomDetail);
    setActiveDropdown(null);
  };

  const handleCancel = () => {
    setActiveDropdown(null);
  };

  // Disabled if any room has 0 Adults (User criteria requirement)
  const isApplyDisabled = localRoomDetail.some((r) => (r.adult || 0) === 0);

  return (
    <div ref={dropdownRef} className="relative flex-1 min-w-0 font-sans">
      <button
        onClick={handleToggle}
        className={cn(
          "w-full text-left flex items-center gap-3 px-[24px] transition-all duration-300 relative select-none outline-none",
          isSticky ? "py-[12px]" : "py-[16px]",
          activeDropdown === "guests" ? theme.bgActive : theme.bgHover,
        )}
      >
        <div
          className={cn(
            "shrink-0 flex items-center justify-center size-6",
            theme.text,
          )}
        >
          <DynamicIcon name="guests" className="size-6" aria-hidden />
        </div>

        <div className="flex flex-col flex-1 min-w-0 gap-[8px]">
          <span
            className={cn(
              "font-sans font-medium text-[16px] uppercase tracking-[1.6px]",
              theme.text,
            )}
          >
            {label || "Rooms & Guests"}
          </span>
          <span
            className={cn(
              "font-sans font-bold text-[22px] leading-[30px] truncate",
              theme.text,
            )}
          >
            {getGuestString()}
          </span>
        </div>
      </button>

      {/* Guests counter dropdown */}
      {activeDropdown === "guests" && (
        <div className="absolute top-full left-0 mt-3 w-full md:w-[327px] bg-white shadow-2xl border border-gray-100 z-50 flex flex-col overflow-hidden animate-fade-in">
          {/* Header & Scrollable content container */}
          <div className="max-h-[380px] overflow-y-auto pt-[24px] px-[24px] pb-[96px] flex flex-col gap-4">
            {/* Rooms Row */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <span className="font-sans font-medium text-[16px] text-[#13213c] whitespace-nowrap">
                {roomsLabel}
              </span>
              <div className="flex items-center gap-[4px]">
                <MinusButton
                  disabled={localRooms <= 1}
                  onClick={() => handleRoomsChange(localRooms - 1)}
                />
                <span className="font-sans font-medium text-[16px] text-[#13213c] text-center w-8 select-none">
                  {localRooms}
                </span>
                <PlusButton
                  disabled={localRooms >= (maxRooms || 9)}
                  onClick={() => handleRoomsChange(localRooms + 1)}
                />
              </div>
            </div>

            {/* Room configurations list */}
            <div className="flex flex-col gap-6">
              {localRoomDetail.map((room, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-4 border-b border-gray-50 pb-4 last:border-b-0"
                >
                  {/* Room label + optional Remove button */}
                  <div className="flex items-center justify-between uppercase">
                    <span className="font-sans font-bold leading-6 text-[16px] text-[#13213c] tracking-[1.6px]">
                      {roomLabel} {index + 1}
                    </span>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRoom(index)}
                        className="cursor-pointer font-sans font-medium leading-none text-[#13213c] text-[14px] tracking-[1.4px] underline hover:text-[#13213c]/80 select-none outline-none"
                      >
                        {removeLabel}
                      </button>
                    )}
                  </div>

                  {/* Room details form */}
                  <div className="flex flex-col gap-4">
                    {/* Adults Row */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col text-left">
                        <span className="font-sans font-medium text-[16px] text-[#161f38] whitespace-nowrap">
                          {adultLabel || "Adult(s)"}
                        </span>
                        {adultHelpText && (
                          <span className="font-sans font-normal text-[12px] text-[#5c5c5c] tracking-wide uppercase">
                            {adultHelpText}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-[4px]">
                        <MinusButton
                          disabled={room.adult <= 0}
                          onClick={() => updateRoomGuest(index, "adult", "sub")}
                        />
                        <span
                          className={cn(
                            "font-sans font-medium text-[16px] text-center w-8 select-none",
                            room.adult === 0
                              ? "text-red-500 font-bold"
                              : "text-[#13213c]",
                          )}
                        >
                          {room.adult}
                        </span>
                        <PlusButton
                          disabled={
                            room.adult >= (maxGuests || 12) ||
                            room.adult +
                              (room.child || 0) +
                              (room.infant || 0) >=
                              (maxGuests || 12)
                          }
                          onClick={() => updateRoomGuest(index, "adult", "add")}
                        />
                      </div>
                    </div>

                    {/* Children Row */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col text-left">
                        <span className="font-sans font-medium text-[16px] text-[#161f38] whitespace-nowrap">
                          {childLabel || "Child(ren)"}
                        </span>
                        <span className="font-sans font-normal text-[12px] text-[#5c5c5c] tracking-wide uppercase">
                          {childHelpText || "Ages 3-12"}
                        </span>
                      </div>
                      <div className="flex items-center gap-[4px]">
                        <MinusButton
                          disabled={(room.child || 0) <= 0}
                          onClick={() => updateRoomGuest(index, "child", "sub")}
                        />
                        <span className="font-sans font-medium text-[16px] text-center w-8 select-none text-[#13213c]">
                          {room.child || 0}
                        </span>
                        <PlusButton
                          disabled={
                            (room.child || 0) >= (maxGuests || 12) ||
                            room.adult +
                              (room.child || 0) +
                              (room.infant || 0) >=
                              (maxGuests || 12)
                          }
                          onClick={() => updateRoomGuest(index, "child", "add")}
                        />
                      </div>
                    </div>

                    {/* Infants Row */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col text-left">
                        <span className="font-sans font-medium text-[16px] text-[#161f38] whitespace-nowrap">
                          {infantLabel || "Infant(s)"}
                        </span>
                        <span className="font-sans font-normal text-[12px] text-[#5c5c5c] tracking-wide uppercase">
                          {infantHelpText || "Under 3"}
                        </span>
                      </div>
                      <div className="flex items-center gap-[4px]">
                        <MinusButton
                          disabled={(room.infant || 0) <= 0}
                          onClick={() =>
                            updateRoomGuest(index, "infant", "sub")
                          }
                        />
                        <span className="font-sans font-medium text-[16px] text-center w-8 select-none text-[#13213c]">
                          {room.infant || 0}
                        </span>
                        <PlusButton
                          disabled={
                            (room.infant || 0) >= 4 ||
                            room.adult +
                              (room.child || 0) +
                              (room.infant || 0) >=
                              (maxGuests || 12)
                          }
                          onClick={() =>
                            updateRoomGuest(index, "infant", "add")
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Absolute bottom actions bar */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-gray-100 bg-white flex gap-6 items-center justify-end py-4 px-[24px] z-[10]">
            <button
              type="button"
              onClick={handleCancel}
              className="cursor-pointer font-sans font-medium leading-[20px] text-[14px] text-[#13213c] tracking-[1.4px] underline uppercase hover:text-[#13213c]/80 select-none outline-none"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={handleApply}
              disabled={isApplyDisabled}
              className="bg-[#13213c] hover:bg-[#13213c]/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-sans font-medium leading-[24px] text-[16px] tracking-[1.6px] uppercase h-12 min-w-[148px] px-5 flex items-center justify-center transition-colors cursor-pointer select-none outline-none"
            >
              {applyLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
