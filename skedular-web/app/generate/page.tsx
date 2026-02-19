"use client";

import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import Header from "@/components/Header";
import ScheduleInput from "./components/ScheduleInput";
import SchedulePreview from "./components/SchedulePreview";
import PreviewModal from "./components/PreviewModal";
import {
  DaySchedule,
  DeviceType,
  colorOptions,
  daysOfWeek,
  defaultSchedule,
} from "./constants";

import { DEFAULT_CARD_COLORS } from "./components/PreviewModal";

const themes: Record<string, string>[] = [
  {
    // Vibrant Theme
    ...DEFAULT_CARD_COLORS,
    Notes: "#CBD5E1",
  },
  {
    // Pastel Theme
    Monday: "#fecaca",
    Tuesday: "#fed7aa",
    Wednesday: "#fef08a",
    Thursday: "#bbf7d0",
    Friday: "#bfdbfe",
    Saturday: "#e9d5ff",
    Sunday: "#fbcfe8",
    Notes: "#e2e8f0",
  },
  {
    // Monochrome Theme
    Monday: "#6b7280",
    Tuesday: "#9ca3af",
    Wednesday: "#d1d5db",
    Thursday: "#9ca3af",
    Friday: "#6b7280",
    Saturday: "#4b5563",
    Sunday: "#374151",
    Notes: "#f3f4f6",
  },
  {
    // Earth Tones Theme
    Monday: "#b45309",
    Tuesday: "#a16207",
    Wednesday: "#854d0e",
    Thursday: "#4d7c0f",
    Friday: "#15803d",
    Saturday: "#0f766e",
    Sunday: "#0e7490",
    Notes: "#e7e5e4",
  },
];

export default function GeneratePage() {
  const [title, setTitle] = useState("My Weekly Schedule");
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return now.getMonth();
  });
  const [selectedYear, setSelectedYear] = useState(() => {
    const now = new Date();
    return now.getFullYear();
  });
  const [daySchedules, setDaySchedules] =
    useState<Record<string, string>>(defaultSchedule);
  const [scheduleData, setScheduleData] = useState<DaySchedule[]>([]);
  const [notes, setNotes] = useState("");
  const [isGenerated, setIsGenerated] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [deviceType, setDeviceType] = useState<DeviceType>("desktop");
  const scheduleRef = useRef<HTMLDivElement>(null);
  const modalScheduleRef = useRef<HTMLDivElement>(null);

  // Shared state for customization
  const [description, setDescription] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sed rutrum turpis.",
  );
  const [themeIndex, setThemeIndex] = useState(0);
  const [cardColors, setCardColors] = useState<Record<string, string>>({
    ...themes[0],
  });

  const updateDaySchedule = (day: string, value: string) => {
    setDaySchedules((prev) => ({ ...prev, [day]: value }));
  };

  const parseInput = () => {
    const data: DaySchedule[] = daysOfWeek.map((day, dayIndex) => {
      const lines =
        daySchedules[day]?.split("\n").filter((line) => line.trim()) || [];
      const items = lines.map((line, itemIndex) => {
        const parts = line.split(" - ");
        const time = parts[0]?.trim() || "";
        const task = parts.slice(1).join(" - ").trim() || line;
        const color =
          colorOptions[(dayIndex * 2 + itemIndex) % colorOptions.length];
        return {
          time,
          task,
          color: `${color.bg} ${color.text}`,
        };
      });
      return { day, items };
    });
    setScheduleData(data);
    setIsGenerated(true);
  };

  // Helper to update color
  const handleColorChange = (day: string, newColor: string) => {
    setCardColors((prev) => ({
      ...prev,
      [day]: newColor,
    }));
  };

  // Cycle colors to next theme
  const resetColors = () => {
    const newIndex = (themeIndex + 1) % themes.length;
    setThemeIndex(newIndex);
    setCardColors({ ...themes[newIndex] });
    console.log(`Changed to theme ${newIndex + 1}`);
  };
  // Open modal with interactive preview
  const openPreviewModal = () => {
    setShowModal(true);
  };

  // Download image directly from the preview (without opening modal)
  const downloadDirectly = async () => {
    if (!scheduleRef.current) return;

    setIsDownloading(true);
    try {
      const imageUrl = await toPng(scheduleRef.current, {
        quality: 1,
        pixelRatio: 1,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      const deviceSuffix = deviceType === "mobile" ? "-mobile" : "-desktop";
      link.download = `${title.toLowerCase().replace(/\s+/g, "-")}${deviceSuffix}.png`;
      link.href = imageUrl;
      link.click();
    } catch (error) {
      console.error("Error generating image:", error);
    }
    setIsDownloading(false);
  };

  // Download image from modal
  const downloadFromModal = async () => {
    if (!modalScheduleRef.current) return;

    setIsDownloading(true);
    try {
      const imageUrl = await toPng(modalScheduleRef.current, {
        quality: 1,
        pixelRatio: 1,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      const deviceSuffix = deviceType === "mobile" ? "-mobile" : "-desktop";
      link.download = `${title.toLowerCase().replace(/\s+/g, "-")}${deviceSuffix}.png`;
      link.href = imageUrl;
      link.click();
      setShowModal(false);
    } catch (error) {
      console.error("Error generating image:", error);
    }
    setIsDownloading(false);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header showBackToHome />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-zinc-900">
            Create Your Schedule
          </h1>
          <p className="mt-2 text-zinc-600">
            Enter your routine for each day and generate a beautiful schedule
            image.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <ScheduleInput
            title={title}
            setTitle={setTitle}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            daySchedules={daySchedules}
            updateDaySchedule={updateDaySchedule}
            notes={notes}
            setNotes={setNotes}
            deviceType={deviceType}
            setDeviceType={setDeviceType}
            onGenerate={parseInput}
          />

          {/* Preview Section */}
          <SchedulePreview
            scheduleData={scheduleData}
            isGenerated={isGenerated}
            title={title}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            deviceType={deviceType}
            scheduleRef={scheduleRef}
            isDownloading={isDownloading}
            onOpenPreview={openPreviewModal}
            onDownload={downloadDirectly}
            cardColors={cardColors}
            onColorChange={handleColorChange}
            onResetColors={resetColors}
            description={description}
            onDescriptionChange={setDescription}
          />
        </div>
      </main>

      {/* Modal */}
      <PreviewModal
        showModal={showModal}
        title={title}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        deviceType={deviceType}
        onDeviceTypeChange={setDeviceType}
        scheduleData={scheduleData}
        cardColors={cardColors}
        description={description}
        onDescriptionChange={setDescription}
        onColorChange={handleColorChange}
        onResetColors={resetColors}
        onClose={closeModal}
        onDownload={downloadFromModal}
        isDownloading={isDownloading}
        contentRef={modalScheduleRef}
      />

      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Schedular. Open Source.
          </p>
        </div>
      </footer>
    </div>
  );
}
