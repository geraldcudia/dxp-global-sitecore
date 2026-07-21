import React, { useEffect, useState } from "react";
import { SearchData, RoomSelection } from "./types";
import { GuestCounter } from "./GuestCounter";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

interface GuestStepProps {
  searchData: SearchData;
  onChange: (
    rooms: number,
    adults: number,
    children: number,
    roomList: RoomSelection[],
  ) => void;
}

interface PresetOption {
  id: string;
  name: string;
  subtitle: string;
  roomList: RoomSelection[];
}

const PRESETS: PresetOption[] = [
  {
    id: "from-last-booking",
    name: "From your last booking",
    subtitle: "3 Rooms, 6 Adults",
    roomList: [
      { adults: 2, children: 0 },
      { adults: 2, children: 0 },
      { adults: 2, children: 0 },
    ],
  },
  {
    id: "just-me",
    name: "Just me",
    subtitle: "1 Room, 1 Adult",
    roomList: [{ adults: 1, children: 0 }],
  },
  {
    id: "two-of-us",
    name: "Two of us",
    subtitle: "1 Room, 2 Adults",
    roomList: [{ adults: 2, children: 0 }],
  },
  {
    id: "group-of-friends",
    name: "Group of friends",
    subtitle: "2 Rooms, 4 Adults",
    roomList: [
      { adults: 2, children: 0 },
      { adults: 2, children: 0 },
    ],
  },
];

export const GuestStep: React.FC<GuestStepProps> = ({
  searchData,
  onChange,
}) => {
  const [roomList, setRoomList] = useState<RoomSelection[]>(
    searchData.roomList && searchData.roomList.length > 0
      ? searchData.roomList
      : [{ adults: 2, children: 0 }],
  );

  const [showCustomEditor, setShowCustomEditor] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(() => {
    // Attempt to match initial roomList with one of the presets
    const match = PRESETS.find(
      (p) => JSON.stringify(p.roomList) === JSON.stringify(roomList),
    );
    return match ? match.id : null;
  });

  // If a preset is not matched initially, we should default to custom editor
  useEffect(() => {
    const isMatched = PRESETS.some(
      (p) => JSON.stringify(p.roomList) === JSON.stringify(roomList),
    );
    if (!isMatched) {
      setShowCustomEditor(true);
    }
  }, [roomList]);

  useEffect(() => {
    const totalRooms = roomList.length;
    const totalAdults = roomList.reduce((sum, r) => sum + r.adults, 0);
    const totalChildren = roomList.reduce((sum, r) => sum + r.children, 0);
    onChange(totalRooms, totalAdults, totalChildren, roomList);
  }, [roomList, onChange]);

  const handlePresetSelect = (preset: PresetOption) => {
    setSelectedPreset(preset.id);
    setRoomList(preset.roomList);
    setShowCustomEditor(false);
  };

  const handleCustomClick = () => {
    setSelectedPreset(null);
    setShowCustomEditor(true);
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
      <div className="flex flex-col gap-6 py-8 px-6 w-full bg-white select-none animate-fadeIn h-full">
        {/* Editor Title and Back CTA */}
        <div className="flex justify-between items-center mb-6">
          <button
            type="button"
            onClick={() => {
              setShowCustomEditor(false);
              // Default back to "Two of us" if no selection was made
              if (!selectedPreset) {
                const twoOfUs = PRESETS.find((p) => p.id === "two-of-us")!;
                handlePresetSelect(twoOfUs);
              }
            }}
            className="text-[12px] font-bold text-[#13213c] tracking-widest uppercase hover:text-amber-500 transition-colors flex items-center gap-1.5 focus:outline-none"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Quick presets
          </button>
          <span className="text-[12px] font-bold text-neutral-400 uppercase tracking-widest">
            Custom setup
          </span>
        </div>

        <div className="space-y-6 flex-1 overflow-y-auto max-h-[calc(100vh-280px)] pr-1 -mr-1">
          {roomList.map((room, index) => (
            <div
              key={index}
              className="border-b border-neutral-100 pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0"
            >
              {/* Room Header with Optional Remove CTA */}
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-[#13213c] text-[14px] tracking-widest uppercase">
                  Room {index + 1}
                </h4>
                {roomList.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRoom(index)}
                    className="text-[12px] font-bold text-[#13213c] tracking-widest uppercase border-b border-[#13213c] hover:text-amber-600 hover:border-amber-600 transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>

              {/* Adults Counter for this Room */}
              <GuestCounter
                label="Adults"
                value={room.adults}
                onIncrement={() => handleAdultChange(index, 1)}
                onDecrement={() => handleAdultChange(index, -1)}
                min={1}
                max={10}
              />

              {/* Children Counter for this Room */}
              <GuestCounter
                label="Children"
                value={room.children}
                onIncrement={() => handleChildrenChange(index, 1)}
                onDecrement={() => handleChildrenChange(index, -1)}
                min={0}
                max={10}
              />
            </div>
          ))}

          {/* Add Another Room CTA */}
          {roomList.length < 10 && (
            <button
              type="button"
              onClick={handleAddRoom}
              className="w-full py-4 border border-dashed border-neutral-300 hover:border-neutral-400 text-[#13213c] hover:text-amber-600 rounded-lg text-[14px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors focus:outline-none"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add another room
            </button>
          )}
        </div>

        {/* Info notification */}
        <div className="mt-6 flex items-center gap-2 p-3 bg-neutral-50 rounded-lg border border-neutral-100">
          <svg
            className="w-5 h-5 text-neutral-400 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-[12px] text-neutral-600 font-medium leading-normal">
            Age-based rates and promotions may be available for child guests.
          </span>
        </div>
      </div>
    );
  }

  // Pre-sets View Mode (Figma node-id 2024:31514)
  return (
    <div className="flex flex-col gap-[24px] py-[32px] px-[137px] w-full bg-white select-none animate-fadeIn h-full">
      {/* Title */}
      <div className="flex flex-col items-center w-full">
        <p className="text-[16px] font-normal leading-[24px] text-[#13213c] text-center w-full">
          Who’s staying?
        </p>
      </div>

      {/* Preset List */}
      <div className="flex flex-col gap-[16px] w-full">
        {PRESETS.map((preset) => {
          const isSelected = selectedPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetSelect(preset)}
              className="w-full text-left py-[12px] flex items-center justify-between gap-[12px] focus:outline-none rounded-lg hover:bg-neutral-50/50 transition-colors"
            >
              <div className="flex flex-col items-start">
                <p className="text-[16px] font-semibold leading-[24px] text-[#13213c] tracking-[0px]">
                  {preset.name}
                </p>
                <p className="text-[14px] font-normal leading-[20px] text-[#5c5c5c] tracking-[0px] mt-0.5">
                  {preset.subtitle}
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                  isSelected
                    ? "bg-[#13213c] border-[#13213c] text-white"
                    : "border-[#13213c] bg-transparent"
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
        <div className="h-px bg-[#d4d4d4] flex-1" />
        <span className="px-[16px] text-[12px] font-normal leading-[18px] text-[#7a7a7a] uppercase tracking-wider whitespace-nowrap">
          Or
        </span>
        <div className="h-px bg-[#d4d4d4] flex-1" />
      </div>

      {/* Custom Navigation Button Option */}
      <button
        type="button"
        onClick={handleCustomClick}
        className="w-full text-left py-[16px] flex items-center justify-between gap-[12px] focus:outline-none rounded-lg hover:bg-neutral-50/50 transition-colors"
      >
        <div className="flex flex-col items-start">
          <p className="text-[16px] font-semibold leading-[24px] text-[#13213c] tracking-[0px]">
            Custom
          </p>
          <p className="text-[14px] font-normal leading-[20px] text-[#5c5c5c] tracking-[0px] mt-0.5">
            Set rooms, adults and children
          </p>
        </div>
        <DynamicIcon
          name="arrow-right"
          className="w-6 h-6 text-[#13213c] shrink-0"
        />
      </button>
    </div>
  );
};
