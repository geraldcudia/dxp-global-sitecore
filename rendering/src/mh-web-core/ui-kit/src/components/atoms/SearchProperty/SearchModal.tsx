import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SearchData, SearchStep, RoomSelection } from "./types";
import { ModalHeader } from "./ModalHeader";
import { ModalFooter } from "./ModalFooter";
import { DestinationStep } from "./DestinationStep";
import { DateStep } from "./DateStep";
import { GuestStep } from "./GuestStep";
import { SummaryStep } from "./SummaryStep";
import { useClickOutside } from "./hooks";
import { getNightsCount } from "./utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchData: SearchData;
  setSearchData: React.Dispatch<React.SetStateAction<SearchData>>;
  currentStep: SearchStep;
  setCurrentStep: (step: SearchStep) => void;
  onSearch: (data: SearchData) => void;
  maxMonth?: number;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  searchData,
  setSearchData,
  currentStep,
  setCurrentStep,
  onSearch,
  maxMonth,
}) => {
  const [mounted, setMounted] = useState(false);
  const modalRef = useClickOutside<HTMLDivElement>(onClose, isOpen);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const handleBack = () => {
    if (currentStep === "dates") {
      setCurrentStep("destination");
    } else if (currentStep === "guests") {
      setCurrentStep("dates");
    } else if (currentStep === "summary") {
      setCurrentStep("guests");
    }
  };

  const showBack = currentStep !== "destination";

  return createPortal(
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        ref={modalRef}
        className="relative w-full md:w-[714px] h-full bg-white shadow-2xl flex flex-col z-10 transition-transform duration-300 transform translate-x-0"
      >
        {/* Dynamic header - Hide for Summary Step since it renders its own title */}
        {currentStep !== "summary" && (
          <ModalHeader
            step={currentStep}
            onBack={handleBack}
            onClose={onClose}
            showBack={showBack}
          />
        )}

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto">
          {currentStep === "destination" && (
            <DestinationStep
              searchData={searchData}
              onChange={(dest: string, experience?: string) => {
                setSearchData((prev) => ({
                  ...prev,
                  destination: dest,
                  selectedExperience: experience,
                }));
              }}
              onContinue={() => setCurrentStep("dates")}
            />
          )}

          {currentStep === "dates" && (
            <DateStep
              searchData={searchData}
              onChange={(inDate: string, outDate: string) => {
                setSearchData((prev) => ({
                  ...prev,
                  checkIn: inDate,
                  checkOut: outDate,
                }));
              }}
              maxMonth={maxMonth}
            />
          )}

          {currentStep === "guests" && (
            <GuestStep
              searchData={searchData}
              onChange={(
                rooms: number,
                adults: number,
                children: number,
                roomList: RoomSelection[],
              ) => {
                setSearchData((prev) => ({
                  ...prev,
                  rooms,
                  adults,
                  children,
                  roomList,
                }));
              }}
            />
          )}

          {currentStep === "summary" && (
            <SummaryStep
              searchData={searchData}
              onEdit={() => setCurrentStep("destination")}
              onSearch={(data) => {
                onSearch(data);
                onClose();
              }}
            />
          )}
        </div>

        {/* Dynamic Step Footer */}
        {currentStep === "destination" && (
          <ModalFooter
            onContinue={() => setCurrentStep("dates")}
            isContinueDisabled={
              !searchData.destination && !searchData.selectedExperience
            }
          />
        )}

        {currentStep === "dates" && (
          <ModalFooter
            onContinue={() => setCurrentStep("guests")}
            continueLabel={
              getNightsCount(searchData.checkIn, searchData.checkOut) > 0
                ? `Select ${getNightsCount(searchData.checkIn, searchData.checkOut)} ${getNightsCount(searchData.checkIn, searchData.checkOut) === 1 ? "night" : "nights"}`
                : "Choose dates"
            }
            isContinueDisabled={!searchData.checkIn || !searchData.checkOut}
          />
        )}

        {currentStep === "guests" && (
          <ModalFooter onContinue={() => setCurrentStep("summary")} />
        )}
      </div>
    </div>,
    document.body,
  );
};
