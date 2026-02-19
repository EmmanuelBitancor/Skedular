/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { months } from "../constants";
import { StickyNote } from "./StickyNote";

interface ScheduleContentProps {
  scheduleData: any[];
  title: string;
  selectedMonth: number;
  selectedYear: number;
  deviceType: "desktop" | "mobile";
  cardColors: Record<string, string>;
  description: string;
  onDescriptionChange: (value: string) => void;
  onColorChange: (day: string, color: string) => void;
  contentRef?: React.RefObject<HTMLDivElement | null>;
}

export function ScheduleContent({
  scheduleData,
  title,
  selectedMonth,
  selectedYear,
  deviceType,
  cardColors,
  description,
  onDescriptionChange,
  onColorChange,
  contentRef,
}: ScheduleContentProps) {
  const isDesktop = deviceType === "desktop";

  // Data Splitting
  const mondayData = scheduleData.find((_, i) => i === 0) || { items: [] };
  const daysLabels = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div
      ref={contentRef}
      // Added flex col to properly distribute height
      className="font-sans antialiased flex flex-col"
      style={{
        width: isDesktop ? "1920px" : "1080px",
        height: isDesktop ? "1080px" : "1920px", // Changed from minHeight to strictly enforced height
        backgroundColor: "#334155", // Dark Slate Background
        padding: "48px", // Slightly reduced padding to give cards more room
        boxSizing: "border-box",
      }}
    >
      {/* Top Section - Forced to take roughly 35% of the height */}
      <div className="mb-8 grid grid-cols-12 gap-8 h-[35%] min-h-0 shrink-0">
        {/* Monday Card (Large) */}
        <div className="relative col-span-4 h-full">
          <StickyNote
            dayName="Monday"
            items={mondayData.items}
            color={cardColors["Monday"]}
            onColorChange={(c) => onColorChange("Monday", c)}
            type="clip"
          />
        </div>

        {/* Header Info Block */}
        <div className="col-span-8 flex h-full flex-col rounded-tr-3xl bg-[#475569] shadow-xl">
          {/* Decorative Tabs */}
          <div className="flex gap-4 px-8 -mt-4 shrink-0">
            <div
              className="h-4 w-16 rounded-t-lg transition-colors"
              style={{ backgroundColor: cardColors["Wednesday"] }}
            ></div>
            <div
              className="h-4 w-16 rounded-t-lg transition-colors"
              style={{ backgroundColor: cardColors["Saturday"] }}
            ></div>
            <div
              className="h-4 w-16 rounded-t-lg transition-colors"
              style={{ backgroundColor: cardColors["Friday"] }}
            ></div>
            <div
              className="h-4 w-16 rounded-t-lg transition-colors"
              style={{ backgroundColor: cardColors["Thursday"] }}
            ></div>
          </div>

          <div className="flex-1 overflow-hidden p-8 text-white flex flex-col">
            <div className="mb-4 flex items-end justify-between border-b border-slate-500 pb-4 shrink-0">
              <div>
                <h1
                  className="text-5xl font-black uppercase tracking-tighter text-slate-100 outline-none hover:bg-white/10 focus:bg-white/10 rounded px-2 -ml-2 transition-colors cursor-text"
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                >
                  Weekly Planner
                </h1>
                <div
                  className="mt-2 text-xl font-medium text-slate-400 outline-none hover:bg-white/5 focus:bg-white/5 rounded px-2 -ml-2 transition-colors cursor-text inline-block"
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                >
                  {months[selectedMonth]} {selectedYear}
                </div>
              </div>
              <div className="text-right">
                <span className="block text-sm uppercase tracking-widest text-slate-400">
                  Schedule Title
                </span>
                <span
                  className="text-2xl font-bold outline-none hover:bg-white/10 focus:bg-white/10 rounded px-2 -mr-2 transition-colors cursor-text block"
                  style={{ color: cardColors["Friday"] }}
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                >
                  {title}
                </span>
              </div>
            </div>

            {/* Editable Text Area */}
            <textarea
              value={description}
              onChange={(e) => onDescriptionChange(e.target.value)}
              className="w-full flex-1 resize-none bg-transparent text-xl leading-relaxed text-slate-300 placeholder-slate-500 outline-none focus:text-white hover:bg-white/5 rounded p-2 -ml-2 transition-colors"
              placeholder="Click here to add notes..."
              spellCheck={false}
            />
          </div>
          <div className="h-8 w-full bg-[#334155]/50 shrink-0"></div>
        </div>
      </div>

      {/* Grid for Rest of Week - Forced to take the remaining height perfectly */}
      <div className="grid grid-cols-3 grid-rows-2 gap-8 flex-1 min-h-0">
        {daysLabels.slice(1).map((day, index) => {
          const scheduleIndex = index + 1;
          const dayData = scheduleData[scheduleIndex] || { items: [] };
          const color = cardColors[day] || cardColors["Notes"];
          const decorationType = index % 2 === 0 ? "pin" : "clip";

          return (
            <div key={day} className="h-full w-full">
              <StickyNote
                dayName={day}
                items={dayData.items}
                color={color}
                onColorChange={(c) => onColorChange(day, c)}
                type={decorationType}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}