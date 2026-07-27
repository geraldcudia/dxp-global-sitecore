/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import { Modal } from "../Modal/modal";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";

export type RoomDetailHighlightItem = {
  icon: string;
  label: string;
};

export type RoomDetailAmenityItem = {
  icon: string;
  label: string;
};

export type RoomDetailAmenityGroup = {
  label: string;
  items: RoomDetailAmenityItem[];
};

export type RoomDetailProps = {
  isOpen: boolean;
  onClose: () => void;
  roomName: string;
  description?: string;
  images?: string[];
  highlights?: RoomDetailHighlightItem[];
  amenityGroups?: RoomDetailAmenityGroup[];
  modalTitle?: string;
  closeButtonAriaLabel?: string;
  noImageLabel?: string;
};

export function RoomDetail({
  isOpen,
  onClose,
  roomName,
  description,
  images = [],
  highlights = [],
  amenityGroups = [],
  modalTitle = "Room Details",
  closeButtonAriaLabel = "Close room details",
  noImageLabel = "No image available",
}: RoomDetailProps) {
  const validImages = (images || []).filter((img) => typeof img === "string" && img.trim().length > 0);
  const currentImage = validImages[0] || null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      backdropBgColor="bg-base-brand/90"
      backdropBlur="backdrop-blur-[8px]"
      zIndex="z-[100]"
      position="center"
    >
      <div className="bg-white w-full max-w-[892px] mx-auto relative flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center gap-3 px-8 py-4 shrink-0">
          <div className="flex-1 flex items-center justify-center">
            <h2 className="font-display font-bold text-text-on-light-strong text-[54px] leading-[48px] tracking-normal text-center">
              {modalTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="size-11 flex items-center justify-center cursor-pointer border-0 outline-none bg-transparent hover:opacity-80 transition-opacity shrink-0"
            aria-label={closeButtonAriaLabel}
          >
            <DynamicIcon name="close" className="size-3 text-text-on-light-strong" aria-hidden />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto">
          {/* Top section: image + room info */}
          <div className="flex flex-col md:flex-row bg-base-primary-lower">
            {/* Image */}
            <div className="w-full md:w-[500px] shrink-0 aspect-[500/334] md:min-h-[334px] relative overflow-hidden bg-gray-100">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={roomName}
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 size-full flex items-center justify-center text-gray-400 font-body text-sm select-none">
                  {noImageLabel}
                </div>
              )}
            </div>

            {/* Room info */}
            <div className="flex-1 flex flex-col justify-center gap-6 px-8 py-10 min-w-px">
              <div className="flex flex-col gap-4">
                <h3 className="font-body font-bold text-text-on-light-strong text-[30px] leading-[42px] tracking-[3px] uppercase">
                  {roomName}
                </h3>
                {description && (
                  <p className="font-body font-normal text-ui-medium text-base leading-6">
                    {description}
                  </p>
                )}
              </div>

              {/* Highlights row */}
              {highlights.length > 0 && (
                <div className="flex gap-4 items-start justify-center w-full">
                  {highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col gap-1 items-center justify-center p-1 rounded-[99px] min-w-px"
                    >
                      <DynamicIcon
                        name={item.icon}
                        className="size-10 text-text-on-light-strong"
                        fallback={<DynamicIcon name="info" className="size-10 text-text-on-light-strong" aria-hidden />}
                        aria-hidden
                      />
                      <span
                        className={cn(
                          "font-body font-semibold text-sm leading-5 text-text-on-light-strong text-center min-w-full",
                          idx === 1 && "whitespace-pre-wrap",
                        )}
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Amenity groups */}
          {amenityGroups.length > 0 && (
            <div className="flex flex-col gap-6 px-8 py-6">
              {amenityGroups.map((group, gIdx) => (
                <React.Fragment key={gIdx}>
                  {gIdx > 0 && <div className="h-px bg-base-brand/10 w-full" />}
                  <div className="flex flex-col gap-4 items-start w-full">
                    <div className="flex items-center justify-center w-full">
                      <span className="flex-1 font-body font-semibold text-base leading-6 text-text-on-light-strong tracking-[1.6px] uppercase">
                        {group.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-3 items-center w-full">
                      {group.items.map((item, iIdx) => (
                        <div
                          key={iIdx}
                          className="flex gap-1 items-center py-2 rounded-[99px]"
                        >
                          <DynamicIcon
                            name={item.icon}
                            className="size-6 text-text-on-light-strong"
                            fallback={<DynamicIcon name="info" className="size-6 text-text-on-light-strong" aria-hidden />}
                            aria-hidden
                          />
                          <span className="font-body font-normal text-sm leading-5 text-text-on-light-strong whitespace-nowrap">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default RoomDetail;
