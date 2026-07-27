"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "../Modal/modal";
import { Button } from "../Button/button";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export interface DiscoveryModalProps {
  /** If true, the modal is rendered */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
  /** Callback function when a D$ amount is applied */
  onApply: (amount: number) => void;
  /** Maximum D$ amount available to redeem (default: 300) */
  maxAmount?: number;
  /** Currently applied D$ amount */
  currentAmount?: number;
  /** Exchange rate from D$ to local currency, e.g. 1 D$ = 30 THB */
  exchangeRate?: number;
  /** Currency code (default: "THB") */
  currency?: string;

  // Custom label props
  titleLabel?: React.ReactNode;
  selectAmountLabel?: React.ReactNode;
  customAmountLabel?: React.ReactNode;
  applyButtonLabel?: React.ReactNode;
}

export const DiscoveryModal: React.FC<DiscoveryModalProps> = ({
  isOpen,
  onClose,
  onApply,
  maxAmount = 300,
  currentAmount = 300,
  exchangeRate = 30,
  currency = "THB",
  titleLabel = "Use Discovery Dollars",
  selectAmountLabel = "Select Amount",
  customAmountLabel = "Custom",
  applyButtonLabel = "Apply",
}) => {
  // Option types: 300 | 150 | "custom"
  const [selectedType, setSelectedType] = useState<number | "custom">(300);
  const [customValue, setCustomValue] = useState<number>(10);

  // Synchronize selection with current applied amount on open
  useEffect(() => {
    if (isOpen) {
      if (currentAmount === maxAmount) {
        setSelectedType(maxAmount);
      } else if (currentAmount === maxAmount / 2) {
        setSelectedType(maxAmount / 2);
      } else {
        setSelectedType("custom");
        setCustomValue(currentAmount || 10);
      }
    }
  }, [isOpen, currentAmount, maxAmount]);

  const handleOptionSelect = (type: number | "custom") => {
    setSelectedType(type);
    if (type === "custom" && customValue === 10) {
      // Default custom slider to midway or close if not adjusted
      setCustomValue(Math.min(150, maxAmount));
    }
  };

  const handleApply = () => {
    const finalAmount =
      selectedType === "custom" ? customValue : (selectedType as number);
    onApply(finalAmount);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      className="flex items-center justify-center p-4 md:p-6"
    >
      <div className="relative w-full max-w-[440px] bg-white shadow-2xl flex flex-col font-body">
        <Modal.Header title={titleLabel} onClose={onClose} />

        <Modal.Content className="p-6 gap-6 max-h-[500px]">
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-[1.6px] uppercase text-base-brand/70">
              {selectAmountLabel}
            </h3>

            {/* List of select options */}
            <div className="flex flex-col gap-3">
              {/* Option 1: Max Amount */}
              <button
                onClick={() => handleOptionSelect(maxAmount)}
                className={`flex items-center justify-between p-4 border text-left transition-all ${
                  selectedType === maxAmount
                    ? "border-base-brand bg-gray-50/50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-base-brand text-base">
                    D$ {maxAmount}
                  </span>
                  <span className="text-sm text-gray-neutral-600">
                    = {currency} {(maxAmount * exchangeRate).toLocaleString()}
                  </span>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    selectedType === maxAmount
                      ? "border-base-brand bg-base-brand text-white"
                      : "border-gray-400"
                  }`}
                >
                  {selectedType === maxAmount && (
                    <DynamicIcon name="check" className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>

              {/* Option 2: Half Amount */}
              <button
                onClick={() => handleOptionSelect(maxAmount / 2)}
                className={`flex items-center justify-between p-4 border text-left transition-all ${
                  selectedType === maxAmount / 2
                    ? "border-base-brand bg-gray-50/50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-base-brand text-base">
                    D$ {maxAmount / 2}
                  </span>
                  <span className="text-sm text-gray-neutral-600">
                    = {currency}{" "}
                    {((maxAmount / 2) * exchangeRate).toLocaleString()}
                  </span>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    selectedType === maxAmount / 2
                      ? "border-base-brand bg-base-brand text-white"
                      : "border-gray-400"
                  }`}
                >
                  {selectedType === maxAmount / 2 && (
                    <DynamicIcon name="check" className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>

              {/* Option 3: Custom Amount */}
              <button
                onClick={() => handleOptionSelect("custom")}
                className={`flex items-center justify-between p-4 border text-left transition-all ${
                  selectedType === "custom"
                    ? "border-base-brand bg-gray-50/50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-base-brand text-base">
                    {customAmountLabel}
                  </span>
                  <span className="text-sm text-gray-neutral-600">
                    = {currency} {(customValue * exchangeRate).toLocaleString()}
                  </span>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    selectedType === "custom"
                      ? "border-base-brand bg-base-brand text-white"
                      : "border-gray-400"
                  }`}
                >
                  {selectedType === "custom" && (
                    <DynamicIcon name="check" className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Range Slider for Custom Option */}
          {selectedType === "custom" && (
            <div className="flex flex-col gap-4 mt-2">
              {/* Massive Value Display */}
              <div className="text-center">
                <span className="text-base-brand font-bold text-[32px] md:text-[36px]">
                  D$ {customValue}
                </span>
              </div>

              {/* Slider Input */}
              <div className="flex flex-col gap-2">
                <input
                  type="range"
                  min={10}
                  max={maxAmount}
                  step={10}
                  value={customValue}
                  onChange={(e) => setCustomValue(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-base-brand"
                />
                <div className="flex justify-between text-sm text-base-brand/75 font-medium">
                  <span>D$ 10</span>
                  <span>D$ {maxAmount}</span>
                </div>
              </div>
            </div>
          )}
        </Modal.Content>

        {/* Footer with Apply Button */}
        <Modal.Footer className="p-6">
          <Button
            type="primary"
            block
            onClick={handleApply}
            className="uppercase tracking-widest font-bold h-12 w-full"
          >
            {applyButtonLabel}
          </Button>
        </Modal.Footer>
      </div>
    </Modal>
  );
};

export default DiscoveryModal;
