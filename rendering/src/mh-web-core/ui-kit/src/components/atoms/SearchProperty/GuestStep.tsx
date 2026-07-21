import React, { useEffect, useState } from "react";
import { SearchData, RoomSelection } from "./types";
import { GuestCounter } from "./GuestCounter";
import { ChevronRightIcon } from "../../../assets/icons/generated";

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
      <div className="flex flex-col h-full bg-white p-6 select-none animate-fadeIn">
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
            className="text-xs font-bold text-[#13213c] tracking-widest uppercase hover:text-amber-500 transition-colors flex items-center gap-1.5 focus:outline-none"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Quick presets
          </button>
          <span className="text-xs font-bold text-gray-neutral-400 uppercase tracking-widest">
            Custom setup
          </span>
        </div>

        <div className="space-y-6 flex-1 overflow-y-auto max-h-[calc(100vh-280px)]">
          {roomList.map((room, index) => (
            <div
              key={index}
              className="border-b border-neutral-100 pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0"
            >
              {/* Room Header with Optional Remove CTA */}
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-[#13213c] text-sm tracking-widest uppercase">
                  Room {index + 1}
                </h4>
                {roomList.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRoom(index)}
                    className="text-xs font-bold text-[#13213c] tracking-widest uppercase border-b border-[#13213c] hover:text-amber-600 hover:border-amber-600 transition-colors"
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
              className="w-full py-4 border border-dashed border-neutral-300 hover:border-neutral-400 text-[#13213c] hover:text-amber-600 rounded-lg text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors focus:outline-none"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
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
            className="w-5 h-5 text-gray-neutral-400 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-xs text-neutral-600 font-medium">
            Age-based rates and promotions may be available for child guests.
          </span>
        </div>
      </div>
    );
  }

  // Pre-sets View Mode (Figma node-id 2024:31513)
  return (
    <div className="flex flex-col h-full bg-white p-6 select-none animate-fadeIn">
      {/* Title */}
      <div className="text-center mb-6">
        <h3 className="text-neutral-500 text-sm font-semibold tracking-wider uppercase mb-1">
          Who&rsquo;s staying?
        </h3>
        <p className="text-gray-neutral-400 text-xs">
          Select standard room selections or build a custom room configuration.
        </p>
      </div>

      {/* Preset List */}
      <div className="space-y-2 flex-1">
        {PRESETS.map((preset) => {
          const isSelected = selectedPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetSelect(preset)}
              className="w-full text-left py-4 px-5 rounded-xl border border-neutral-100 hover:bg-neutral-50 flex items-center justify-between gap-4 transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <div>
                <div className="font-semibold text-neutral-800 text-base">
                  {preset.name}
                </div>
                <div className="text-sm text-neutral-500 mt-0.5">
                  {preset.subtitle}
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? "bg-[#13213c] text-white"
                    : "border border-neutral-300 hover:border-neutral-400"
                }`}
              >
                {isSelected && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            </button>
          );
        })}

        {/* OR Divider separator */}
        <div className="flex items-center gap-4 py-4">
          <div className="h-px bg-neutral-200 flex-1" />
          <span className="text-[11px] font-bold text-gray-neutral-400 tracking-wider uppercase">
            Or
          </span>
          <div className="h-px bg-neutral-200 flex-1" />
        </div>

        {/* Custom Navigation Button Option */}
        <button
          type="button"
          onClick={handleCustomClick}
          className="w-full text-left py-4 px-5 rounded-xl border border-neutral-100 hover:bg-neutral-50 flex items-center justify-between gap-4 transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        >
          <div>
            <div className="font-semibold text-[#13213c] text-base">Custom</div>
            <div className="text-sm text-neutral-500 mt-0.5">
              Set rooms, adults and children
            </div>
          </div>
          <ChevronRightIcon className="w-5 h-5 text-neutral-500 shrink-0" />
        </button>
      </div>
    </div>
  );
};
