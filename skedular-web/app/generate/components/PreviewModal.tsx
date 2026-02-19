/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { RefObject } from "react";
import { X, Download, Monitor, Smartphone, RotateCcw } from "lucide-react";
import { DaySchedule, DeviceType } from "../constants";
import { ScheduleContent } from "./ScheduleContent";

interface PreviewModalProps {
  showModal: boolean;
  title: string;
  selectedMonth: number;
  selectedYear: number;
  deviceType: DeviceType;
  onDeviceTypeChange: (type: DeviceType) => void;
  scheduleData: DaySchedule[];
  cardColors: Record<string, string>;
  description: string;
  onDescriptionChange: (value: string) => void;
  onColorChange: (day: string, color: string) => void;
  onResetColors: () => void;
  onClose: () => void;
  onDownload: () => void;
  isDownloading: boolean;
  contentRef: RefObject<HTMLDivElement | null>;
}

export default function PreviewModal({
  showModal,
  title,
  selectedMonth,
  selectedYear,
  deviceType,
  onDeviceTypeChange,
  scheduleData,
  cardColors,
  description,
  onDescriptionChange,
  onColorChange,
  onResetColors,
  onClose,
  onDownload,
  isDownloading,
  contentRef,
}: PreviewModalProps) {
  if (!showModal) return null;

  const isDesktop = deviceType === "desktop";

  // Define the "Real" dimensions the content expects and how much to scale it down
  const dimensions = isDesktop
    ? { width: 1920, height: 1080, scale: 0.45 }
    : { width: 1080, height: 1920, scale: 0.35 };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      {/* Modal Container */}
      <div className="flex max-h-[95vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4">
          <div className="flex items-center gap-6">
            <h2 className="text-xl font-bold tracking-tight text-zinc-900">
              Export Preview
            </h2>
            
            {/* Device Toggle */}
            <div className="flex rounded-xl bg-zinc-100 p-1 ring-1 ring-zinc-200">
              <button
                onClick={() => onDeviceTypeChange("desktop")}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  isDesktop
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                <Monitor className="h-4 w-4" />
                Desktop (16:9)
              </button>
              <button
                onClick={() => onDeviceTypeChange("mobile")}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  !isDesktop
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                <Smartphone className="h-4 w-4" />
                Mobile (9:16)
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onResetColors}
              className="flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Colors
            </button>
            <button
              onClick={onDownload}
              disabled={isDownloading}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-bold text-white shadow-md transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {isDownloading ? "Capturing..." : "Download PNG"}
            </button>
            <div className="ml-2 h-8 w-[1px] bg-zinc-200" />
            <button
              onClick={onClose}
              className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Workspace */}
        <div className="flex flex-1 items-center justify-center overflow-auto bg-zinc-50 p-8">
          
          {/* 1. Bounding Box Wrapper (Reserves the physical space for the scaled content) */}
          <div
            className="relative shrink-0 transition-all duration-300 ease-in-out"
            style={{
              width: `${dimensions.width * dimensions.scale}px`,
              height: `${dimensions.height * dimensions.scale}px`,
            }}
          >
            {/* 2. Scaled Canvas (Full native resolution, scaled down visually) */}
            <div
              ref={contentRef}
              className="absolute left-0 top-0 overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] ring-1 ring-zinc-200"
              style={{
                width: `${dimensions.width}px`,
                height: `${dimensions.height}px`,
                transform: `scale(${dimensions.scale})`,
                transformOrigin: "top left",
              }}
            >
              <ScheduleContent
                scheduleData={scheduleData}
                title={title}
                selectedMonth={selectedMonth}
                selectedYear={selectedYear}
                deviceType={deviceType}
                cardColors={cardColors}
                description={description}
                onDescriptionChange={onDescriptionChange}
                onColorChange={onColorChange}
                contentRef={contentRef}
              />
            </div>
          </div>

        </div>

        {/* Footer Hint */}
        <div className="border-t border-zinc-100 bg-white px-6 py-3 text-center">
          <p className="text-xs text-zinc-400">
            Preview is scaled for your screen. Exports will be high-resolution {isDesktop ? "1920x1080" : "1080x1920"}.
          </p>
        </div>
      </div>
    </div>
  );
}

export const DEFAULT_CARD_COLORS: Record<string, string> = {
  Monday: "#ef4444",
  Tuesday: "#f97316",
  Wednesday: "#eab308",
  Thursday: "#22c55e",
  Friday: "#3b82f6",
  Saturday: "#a855f7",
  Sunday: "#ec4899",
};