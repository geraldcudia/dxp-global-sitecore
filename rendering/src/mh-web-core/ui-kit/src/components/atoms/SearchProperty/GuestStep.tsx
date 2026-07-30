import React, { useEffect, useState } from "react";
import { SearchData, RoomSelection, SearchPropertyLabels } from "./types";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

interface GuestStepProps {
  searchData: SearchData;
  onChange: (
    rooms: number,
    adults: number,
    children: number,
    roomList: RoomSelection[],
  ) => void;
  showCustomEditor?: boolean;
  onCustomEditorToggle?: (active: boolean) => void;
  onClose?: () => void;
  onContinue?: () => void;
  labels: Required<SearchPropertyLabels>;
}

interface PresetOption {
  id: string;
  name: string;
  subtitle: string;
  roomList: RoomSelection[];
}

export const GuestStep: React.FC<GuestStepProps> = ({
  searchData,
  onChange,
  showCustomEditor = false,
  onCustomEditorToggle,
  labels,
}) => {
  const [roomList, setRoomList] = useState<RoomSelection[]>(
    searchData.roomList && searchData.roomList.length > 0
      ? searchData.roomList
      : [{ adults: 2, children: 0 }],
  );

  const presets: PresetOption[] = React.useMemo(() => [
    // {
    //   id: "from-last-booking",
    //   name: labels.presetLastBookingName,
    //   subtitle: labels.presetLastBookingSubtitle,
    //   roomList: [
    //     { adults: 2, children: 0 },
    //     { adults: 2, children: 0 },
    //     { adults: 2, children: 0 },
    //   ],
    // },
    {
      id: "just-me",
      name: labels.presetJustMeName,
      subtitle: labels.presetJustMeSubtitle,
      roomList: [{ adults: 1, children: 0 }],
    },
    {
      id: "two-of-us",
      name: labels.presetTwoOfUsName,
      subtitle: labels.presetTwoOfUsSubtitle,
      roomList: [{ adults: 2, children: 0 }],
    },
    {
      id: "group-of-friends",
      name: labels.presetGroupFriendsName,
      subtitle: labels.presetGroupFriendsSubtitle,
      roomList: [
        { adults: 2, children: 0 },
        { adults: 2, children: 0 },
      ],
    },
  ], [labels]);

  const [selectedPreset, setSelectedPreset] = useState<string | null>(() => {
    // Attempt to match initial roomList with one of the presets
    const match = presets.find(
      (p) => JSON.stringify(p.roomList) === JSON.stringify(roomList),
    );
    return match ? match.id : null;
  });

  // If a preset is not matched initially, we should default to custom editor
  useEffect(() => {
    const isMatched = presets.some(
      (p) => JSON.stringify(p.roomList) === JSON.stringify(roomList),
    );
    if (!isMatched) {
      onCustomEditorToggle?.(true);
    }
  }, [roomList, onCustomEditorToggle, presets]);

  // If we transition to preset view (showCustomEditor === false) but no preset is selected,
  // default back to "Two of us"
  useEffect(() => {
    if (!showCustomEditor && !selectedPreset) {
      const twoOfUs = presets.find((p) => p.id === "two-of-us")!;
      setSelectedPreset(twoOfUs.id);
      setRoomList(twoOfUs.roomList);
    }
  }, [showCustomEditor, selectedPreset, presets]);

  useEffect(() => {
    const totalRooms = roomList.length;
    const totalAdults = roomList.reduce((sum, r) => sum + r.adults, 0);
    const totalChildren = roomList.reduce((sum, r) => sum + r.children, 0);
    onChange(totalRooms, totalAdults, totalChildren, roomList);
  }, [roomList, onChange]);

  const handlePresetSelect = (preset: PresetOption) => {
    setSelectedPreset(preset.id);
    setRoomList(preset.roomList);
    onCustomEditorToggle?.(false);
  };

  const handleCustomClick = () => {
    setSelectedPreset(null);
    onCustomEditorToggle?.(true);
  };

  const handleAddRoom = () => {
    if (roomList.length < 10) {
      setRoomList([...roomList, { adults: 2, children: 0 }]);
    }
  };

  const handleRemoveRoom = (index: number) => {
    if (roomList.length > 1) {
      const newList = roomList.filter((_, idx) => idx !== index);
      setRoomList(newList);
    }
  };

  const handleAdultChange = (roomIndex: number, delta: number) => {
    const newList = roomList.map((room, idx) => {
      if (idx === roomIndex) {
        const val = Math.max(1, Math.min(10, room.adults + delta));
        return { ...room, adults: val };
      }
      return room;
    });
    setRoomList(newList);
  };

  const handleChildrenChange = (roomIndex: number, delta: number) => {
    const newList = roomList.map((room, idx) => {
      if (idx === roomIndex) {
        const val = Math.max(0, Math.min(10, room.children + delta));
        return { ...room, children: val };
      }
      return room;
    });
    setRoomList(newList);
  };

  if (showCustomEditor) {
    return (
      <div className="w-full mx-auto flex flex-col gap-[20px] md:gap-[32px] px-[16px] md:px-0 py-[24px] md:py-[32px] max-w-[343px] md:max-w-[440px] select-none animate-fadeIn bg-white">
        {/* Subtitle / Heading 1 */}
        <div className="w-full px-[24px] text-center flex flex-col items-center shrink-0">
          <p className="font-sans font-normal text-[16px] leading-[24px] text-text-on-light-strong">
            {labels.whosStayingHeading}
          </p>
        </div>

        {/* Rooms list */}
        <div className="flex flex-col gap-4 md:gap-[16px] w-full">
          {roomList.map((room, index) => (
            <div
              key={index}
              className="flex flex-col gap-2 py-2 border-b border-neutral-100 last:border-b-0 w-full"
            >
              {/* Room Header with Optional Remove CTA */}
              <div className="flex justify-between items-center w-full py-2">
                <h4 className="font-sans font-bold text-text-on-light-strong text-[16px] leading-[24px] tracking-[1.6px] uppercase">
                  {labels.roomHeaderPrefix} {index + 1}
                </h4>
                {roomList.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRoom(index)}
                    className="group flex flex-col items-center justify-center relative focus:outline-none"
                  >
                    <span className="font-sans font-medium text-text-on-light-strong text-[14px] leading-[20px] tracking-[1.4px] uppercase whitespace-nowrap border-b border-base-brand group-hover:text-amber-600 group-hover:border-amber-600 transition-colors">
                      {labels.removeLabel}
                    </span>
                  </button>
                )}
              </div>

              {/* Guests Controls */}
              <div className="flex flex-col gap-3 w-full mt-1">
                {/* Adults Row */}
                <div className="flex items-center justify-between w-full py-1">
                  <span className="font-sans font-medium text-text-on-light-strong text-[16px] leading-[24px]">
                    {labels.adultsLabel}
                  </span>
                  <div className="flex items-center gap-4">
                    {/* Minus Button */}
                    <div className="flex items-center justify-center p-[4px] relative shrink-0">
                      <button
                        type="button"
                        disabled={room.adults <= 1}
                        onClick={() => handleAdultChange(index, -1)}
                        className={`content-stretch flex flex-col items-center justify-center relative rounded-[100px] shrink-0 size-[32px] transition-all focus:outline-none ${
                          room.adults <= 1
                            ? "bg-ui-muted border-none text-text-on-light-subtle cursor-not-allowed"
                            : "border border-base-brand border-solid bg-transparent text-text-on-light-strong hover:bg-neutral-50 active:bg-neutral-100"
                        }`}
                      >
                        <div className="bg-current h-px w-3 relative shrink-0" />
                      </button>
                    </div>

                    {/* Value */}
                    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[32px]">
                      <span className="font-sans font-normal text-text-on-light-strong text-[16px] leading-[24px] text-center select-none">
                        {room.adults}
                      </span>
                    </div>

                    {/* Plus Button */}
                    <div className="flex items-center justify-center p-[4px] relative shrink-0">
                      <button
                        type="button"
                        disabled={room.adults >= 10}
                        onClick={() => handleAdultChange(index, 1)}
                        className={`content-stretch flex flex-col items-center justify-center relative rounded-[100px] shrink-0 size-[32px] transition-all focus:outline-none ${
                          room.adults >= 10
                            ? "bg-ui-muted border-none text-text-on-light-subtle cursor-not-allowed"
                            : "border border-base-brand border-solid bg-transparent text-text-on-light-strong hover:bg-neutral-50 active:bg-neutral-100"
                        }`}
                      >
                        <div className="bg-current h-px w-3 absolute" />
                        <div className="bg-current w-px h-3 absolute" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Children Row */}
                <div className="flex items-center justify-between w-full py-1">
                  <span className="font-sans font-medium text-text-on-light-strong text-[16px] leading-[24px]">
                    {labels.childrenLabel}
                  </span>
                  <div className="flex items-center gap-4">
                    {/* Minus Button */}
                    <div className="flex items-center justify-center p-[4px] relative shrink-0">
                      <button
                        type="button"
                        disabled={room.children <= 0}
                        onClick={() => handleChildrenChange(index, -1)}
                        className={`content-stretch flex flex-col items-center justify-center relative rounded-[100px] shrink-0 size-[32px] transition-all focus:outline-none ${
                          room.children <= 0
                            ? "bg-ui-muted border-none text-text-on-light-subtle cursor-not-allowed"
                            : "border border-base-brand border-solid bg-transparent text-text-on-light-strong hover:bg-neutral-50 active:bg-neutral-100"
                        }`}
                      >
                        <div className="bg-current h-px w-3 relative shrink-0" />
                      </button>
                    </div>

                    {/* Value */}
                    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[32px]">
                      <span className="font-sans font-normal text-text-on-light-strong text-[16px] leading-[24px] text-center select-none">
                        {room.children}
                      </span>
                    </div>

                    {/* Plus Button */}
                    <div className="flex items-center justify-center p-[4px] relative shrink-0">
                      <button
                        type="button"
                        disabled={room.children >= 10}
                        onClick={() => handleChildrenChange(index, 1)}
                        className={`content-stretch flex flex-col items-center justify-center relative rounded-[100px] shrink-0 size-[32px] transition-all focus:outline-none ${
                          room.children >= 10
                            ? "bg-ui-muted border-none text-text-on-light-subtle cursor-not-allowed"
                            : "border border-base-brand border-solid bg-transparent text-text-on-light-strong hover:bg-neutral-50 active:bg-neutral-100"
                        }`}
                      >
                        <div className="bg-current h-px w-3 absolute" />
                        <div className="bg-current w-px h-3 absolute" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Another Room Button */}
        {roomList.length < 10 && (
          <button
            type="button"
            onClick={handleAddRoom}
            className="w-full flex items-center justify-center gap-[8px] py-4 text-text-on-light-strong transition-colors focus:outline-none shrink-0"
          >
            <div className="size-[24px] flex items-center justify-center shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 1V13M1 7H13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="font-sans font-medium text-text-on-light-strong text-[16px] leading-[24px] tracking-[1.6px] uppercase whitespace-nowrap">
              {labels.addAnotherRoomLabel}
            </span>
          </button>
        )}
      </div>
    );
  }

  // Pre-sets View Mode (Figma node-id 2024:31514)
  return (
    <div className="flex flex-col gap-[20px] md:gap-[24px] py-[24px] md:py-[32px] px-[16px] md:px-[137px] w-full bg-white select-none animate-fadeIn h-full">
      {/* Title */}
      <div className="flex flex-col items-center w-full px-[24px] md:px-0">
        <p className="text-[16px] font-normal leading-[24px] text-text-on-light-strong text-center w-full">
          {labels.whosStayingHeading}
        </p>
      </div>

      {/* Preset List */}
      <div className="flex flex-col gap-0 md:gap-[16px] w-full">
        {presets.map((preset) => {
          const isSelected = selectedPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetSelect(preset)}
              className="w-full text-left py-[12px] flex items-center justify-between gap-[12px] focus:outline-none rounded-lg hover:bg-neutral-50/50 transition-colors"
            >
              <div className="flex flex-col items-start">
                <p className="text-[16px] font-semibold leading-[24px] text-text-on-light-strong tracking-[0px]">
                  {preset.name}
                </p>
                <p className="text-[14px] font-normal leading-[20px] text-ui-medium tracking-[0px] mt-0.5">
                  {preset.subtitle}
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                  isSelected
                    ? "bg-base-brand border-base-brand text-white"
                    : "border-base-brand bg-transparent"
                }`}
              >
                {isSelected && (
                  <DynamicIcon
                    name="check"
                    className="w-3.5 h-3.5 text-white"
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* OR Divider separator */}
      <div className="flex items-center w-full">
        <div className="h-px bg-ui-muted flex-1" />
        <span className="px-[16px] text-[12px] font-normal leading-[18px] text-text-on-light-subtle uppercase tracking-normal md:tracking-wider whitespace-nowrap">
          {labels.orLabel}
        </span>
        <div className="h-px bg-ui-muted flex-1" />
      </div>

      {/* Custom Navigation Button Option */}
      <button
        type="button"
        onClick={handleCustomClick}
        className="w-full text-left py-[16px] flex items-center justify-between gap-[12px] focus:outline-none rounded-lg hover:bg-neutral-50/50 transition-colors"
      >
        <div className="flex flex-col items-start">
          <p className="text-[16px] font-semibold leading-[24px] text-text-on-light-strong tracking-[0px]">
            {labels.customLabel}
          </p>
          <p className="text-[14px] font-normal leading-[20px] text-ui-medium tracking-[0px] mt-0.5">
            {labels.customSubtitle}
          </p>
        </div>
        <DynamicIcon
          name="arrow-right"
          className="w-6 h-6 text-text-on-light-strong shrink-0"
        />
      </button>
    </div>
  );
};
