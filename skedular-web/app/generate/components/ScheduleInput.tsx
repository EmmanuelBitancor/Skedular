"use client";

import { useState } from "react";
import {
  Calendar,
  ChevronDown,
  Copy,
  LayoutTemplate,
  Monitor,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
} from "lucide-react";
import { months, years, daysOfWeek, DeviceType } from "../constants";

interface ScheduleInputProps {
  title: string;
  setTitle: (value: string) => void;
  selectedMonth: number;
  setSelectedMonth: (value: number) => void;
  selectedYear: number;
  setSelectedYear: (value: number) => void;
  daySchedules: Record<string, string>;
  updateDaySchedule: (day: string, value: string) => void;
  notes: string;
  setNotes: (value: string) => void;
  deviceType: DeviceType;
  setDeviceType: (value: DeviceType) => void;
  onGenerate: () => void;
}

export default function ScheduleInput({
  title,
  setTitle,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
  daySchedules,
  updateDaySchedule,
  notes, // Note: You had this in props but wasn't rendering it. Left it alone.
  setNotes,
  deviceType,
  setDeviceType,
  onGenerate,
}: ScheduleInputProps) {
  // NEW: State to track which day is currently being edited
  const [activeDay, setActiveDay] = useState<string>("Monday");

  const fillWeekdays = () => {
    const mondaySchedule = daySchedules["Monday"];
    if (!mondaySchedule) return;

    ["Tuesday", "Wednesday", "Thursday", "Friday"].forEach((day) => {
      updateDaySchedule(day, mondaySchedule);
    });
  };

  return (
    <div className="space-y-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 sm:p-8">
      {/* Header Section */}
      <div className="border-b border-zinc-100 pb-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-zinc-900">
          <LayoutTemplate className="h-5 w-5 text-blue-600" />
          Customize Schedule
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Enter your details below to generate your aesthetic wallpaper.
        </p>
      </div>

      {/* Title & Date Group */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-zinc-700">
            <Type className="h-4 w-4 text-zinc-400" />
            Schedule Title
          </label>
          <div className="relative">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 pl-4 pr-10 text-zinc-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
              placeholder="e.g. My Weekly Grind"
            />
            {title && (
              <button
                onClick={() => setTitle("")}
                className="absolute right-3 top-3 text-zinc-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-zinc-700">
            <Calendar className="h-4 w-4 text-zinc-400" />
            Date
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="w-full appearance-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
              >
                {months.map((month, index) => (
                  <option key={index} value={index}>
                    {month}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-zinc-400" />
            </div>

            <div className="relative w-1/3">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full appearance-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-zinc-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Device Type Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-zinc-700">
          Choose Format
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setDeviceType("desktop")}
            className={`group relative flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
              deviceType === "desktop"
                ? "border-blue-600 bg-blue-50/50"
                : "border-zinc-100 bg-zinc-50 hover:border-zinc-300"
            }`}
          >
            <div
              className={`rounded-full p-2 ${deviceType === "desktop" ? "bg-blue-600 text-white" : "bg-white text-zinc-500"}`}
            >
              <Monitor className="h-6 w-6" />
            </div>
            <div>
              <span
                className={`block font-bold ${deviceType === "desktop" ? "text-blue-700" : "text-zinc-700"}`}
              >
                Desktop
              </span>
              <span className="text-xs text-zinc-500">Landscape (16:9)</span>
            </div>
          </button>

          <button
            onClick={() => setDeviceType("mobile")}
            className={`group relative flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
              deviceType === "mobile"
                ? "border-blue-600 bg-blue-50/50"
                : "border-zinc-100 bg-zinc-50 hover:border-zinc-300"
            }`}
          >
            <div
              className={`rounded-full p-2 ${deviceType === "mobile" ? "bg-blue-600 text-white" : "bg-white text-zinc-500"}`}
            >
              <Smartphone className="h-6 w-6" />
            </div>
            <div>
              <span
                className={`block font-bold ${deviceType === "mobile" ? "text-blue-700" : "text-zinc-700"}`}
              >
                Mobile
              </span>
              <span className="text-xs text-zinc-500">Portrait (9:16)</span>
            </div>
          </button>
        </div>
      </div>

      <hr className="border-dashed border-zinc-200" />

      {/* REFACTORED: Tabbed Day Schedules */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="block font-semibold text-zinc-900">
            Weekly Routine
          </label>
          <button
            onClick={fillWeekdays}
            className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
            title="Copy Monday's schedule to Tu-Fr"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy Mon to Weekdays
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {daysOfWeek.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeDay === day
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {day}
              {/* Optional: Add a subtle indicator if a day has content */}
              {daySchedules[day] && activeDay !== day && (
                <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-blue-500"></span>
              )}
            </button>
          ))}
        </div>

        {/* Active Day Textarea */}
        <div className="relative rounded-xl border border-zinc-200 bg-zinc-50 shadow-inner transition-shadow focus-within:ring-2 focus-within:ring-blue-500/20">
          <textarea
            value={daySchedules[activeDay] || ""}
            onChange={(e) => updateDaySchedule(activeDay, e.target.value)}
            className="min-h-[160px] w-full resize-none rounded-xl border-0 bg-transparent p-4 font-mono text-sm leading-relaxed text-zinc-800 placeholder-zinc-400 focus:ring-0"
            placeholder={`Enter schedule for ${activeDay}...\n\n09:00 - Deep Work\n12:00 - Lunch break\n14:00 - Meetings`}
          />
        </div>
      </div>

      {/* Generate Button */}
      <div className="pt-4">
        <button
          onClick={onGenerate}
          className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-zinc-900 py-4 font-bold text-white shadow-lg transition-transform active:scale-[0.99] hover:bg-zinc-800"
        >
          <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
          Generate Schedule
        </button>
        <p className="mt-3 text-center text-xs text-zinc-400">
          Generates a high-quality image instantly in your browser.
        </p>
      </div>
    </div>
  );
}