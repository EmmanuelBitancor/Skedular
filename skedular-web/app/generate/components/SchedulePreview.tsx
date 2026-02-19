/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { RefObject } from "react";
import { Download, Maximize2, RefreshCcw, Edit3 } from "lucide-react";
import { DaySchedule, DeviceType } from "../constants";
import { ScheduleContent } from "./ScheduleContent";

interface SchedulePreviewProps {
  scheduleData: DaySchedule[];
  isGenerated: boolean;
  title: string;
  selectedMonth: number;
  selectedYear: number;
  deviceType: DeviceType;
  scheduleRef: RefObject<HTMLDivElement | null>;
  isDownloading: boolean;
  onOpenPreview: () => void;
  onDownload: () => void;
  // Shared customization state
  cardColors: Record<string, string>;
  onColorChange: (day: string, color: string) => void;
  onResetColors: () => void;
  description: string;
  onDescriptionChange: (value: string) => void;
}

export default function SchedulePreview({
  scheduleData,
  isGenerated,
  title,
  selectedMonth,
  selectedYear,
  deviceType,
  scheduleRef,
  isDownloading,
  onOpenPreview,
  onDownload,
  cardColors,
  onColorChange,
  onResetColors,
  description,
  onDescriptionChange,
}: SchedulePreviewProps) {
  const isDesktop = deviceType === "desktop";

  // Calculate scaling so the massive 1920px/1080px canvas fits neatly in the UI
  // Desktop scaled to 45% (864px width) | Mobile scaled to 35% (378px width)
  const previewScale = isDesktop ? 0.45 : 0.35;
  const wrapperWidth = isDesktop ? 1920 * previewScale : 1080 * previewScale;
  const wrapperHeight = isDesktop ? 1080 * previewScale : 1920 * previewScale;

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="flex items-center gap-2 font-semibold text-zinc-900">
            Preview
            <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs font-normal text-zinc-500">
              {isDesktop ? "16:9 Landscape" : "9:16 Portrait"}
            </span>
          </h2>
          {/* Reset Colors Button */}
          {isGenerated && (
            <button
              onClick={onResetColors}
              className="text-xs flex items-center gap-1 text-zinc-400 hover:text-zinc-600 transition-colors"
              title="Reset default colors"
            >
              <RefreshCcw className="h-3 w-3" /> Reset Colors
            </button>
          )}
        </div>

        {isGenerated && (
          <div className="flex gap-2">
            <button
              onClick={onOpenPreview}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              <Maximize2 className="h-4 w-4" />
              Full View
            </button>
            <button
              onClick={onDownload}
              disabled={isDownloading}
              className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {isDownloading ? "Generating..." : "Download PNG"}
            </button>
          </div>
        )}
      </div>

      {isGenerated && (
        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <Edit3 className="h-4 w-4 shrink-0" />
          <p>
            <strong>Tip:</strong> Click on any task, time, or title in the
            preview below to edit the text before downloading!
          </p>
        </div>
      )}

      {/* Main Preview Container */}
      <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 shadow-inner">
        {!isGenerated && (
          <div className="flex aspect-video w-full flex-col items-center justify-center text-zinc-400">
            <div className="mb-4 rounded-full bg-zinc-200 p-4">
              <Maximize2 className="h-8 w-8 text-zinc-400" />
            </div>
            <p className="font-medium">Generate your schedule to see preview</p>
          </div>
        )}

        {/* Scrollable / Scaled Preview Area */}
        <div
          className={`relative flex w-full justify-center overflow-auto p-6 md:p-10 transition-opacity duration-300 ${
            isGenerated
              ? "opacity-100"
              : "opacity-0 absolute top-0 left-0 pointer-events-none"
          }`}
        >
          {/* Dot Pattern Background */}
          <div
            className="absolute inset-0 opacity-[0.5] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Bounding Box Wrapper:
            Provides the exact physical space for the scaled down element so flex/centering 
            works normally without creating invisible overflow bounds. 
          */}
          <div
            className="relative z-10"
            style={{
              width: `${wrapperWidth}px`,
              height: `${wrapperHeight}px`,
            }}
          >
            {/* The Actual Scaled Element */}
            <div
              className="origin-top-left absolute top-0 left-0 shadow-2xl ring-1 ring-zinc-200/50 bg-white"
              style={{
                transform: `scale(${previewScale})`,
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
                contentRef={scheduleRef}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}