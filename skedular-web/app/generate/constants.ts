export interface DaySchedule {
  day: string;
  items: { time: string; task: string; color: string }[];
}

export interface ColorOption {
  name: string;
  bg: string;
  text: string;
}

export type DeviceType = "desktop" | "mobile";

export const colorOptions: ColorOption[] = [
  { name: "Orange", bg: "bg-orange-100", text: "text-orange-700" },
  { name: "Blue", bg: "bg-blue-100", text: "text-blue-700" },
  { name: "Green", bg: "bg-green-100", text: "text-green-700" },
  { name: "Purple", bg: "bg-purple-100", text: "text-purple-700" },
  { name: "Pink", bg: "bg-pink-100", text: "text-pink-700" },
  { name: "Yellow", bg: "bg-yellow-100", text: "text-yellow-700" },
  { name: "Red", bg: "bg-red-100", text: "text-red-700" },
  { name: "Teal", bg: "bg-teal-100", text: "text-teal-700" },
];

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const currentYear = new Date().getFullYear();
export const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

export const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const defaultSchedule: Record<string, string> = {
  Mon: "07:00 AM - Wake Up ☀️\n09:00 AM - Deep Work 💻\n12:00 PM - Lunch Break 🥗",
  Tue: "08:00 AM - Morning Meeting\n10:00 AM - Project Work\n02:00 PM - Team Sync",
  Wed: "07:30 AM - Gym 💪\n10:00 AM - Focus Time\n03:00 PM - Reviews",
  Thu: "09:00 AM - Planning\n11:00 AM - Development\n04:00 PM - Wrap Up",
  Fri: "08:00 AM - Standup\n10:00 AM - Coding\n06:00 PM - Team Happy Hour 🎉",
  Sat: "10:00 AM - Brunch 🥞\n02:00 PM - Hobbies\n07:00 PM - Movie Night 🎬",
  Sun: "09:00 AM - Sleep In 😴\n12:00 PM - Family Time\n05:00 PM - Week Prep",
};

export const colorMap: Record<string, { bg: string; text: string }> = {
  "bg-orange-100 text-orange-700": { bg: "#ffedd5", text: "#c2410c" },
  "bg-blue-100 text-blue-700": { bg: "#dbeafe", text: "#1d4ed8" },
  "bg-green-100 text-green-700": { bg: "#dcfce7", text: "#15803d" },
  "bg-purple-100 text-purple-700": { bg: "#f3e8ff", text: "#7e22ce" },
  "bg-pink-100 text-pink-700": { bg: "#fce7f3", text: "#be185d" },
  "bg-yellow-100 text-yellow-700": { bg: "#fef9c3", text: "#a16207" },
  "bg-red-100 text-red-700": { bg: "#fee2e2", text: "#b91c1c" },
  "bg-teal-100 text-teal-700": { bg: "#ccfbf1", text: "#0f766e" },
};

export interface PreviewStyles {
  headerPadding: string;
  titleSize: string;
  dateSize: string;
  dayHeaderPadding: string;
  dayHeaderSize: string;
  cellPadding: string;
  cellMinHeight: string;
  itemPadding: string;
  itemSize: string;
  itemMargin: string;
  gridPadding: string;
  gridColumns: string;
  isPortrait: boolean;
}

export const getPreviewStyles = (deviceType: DeviceType): PreviewStyles => {
  if (deviceType === "desktop") {
    return {
      headerPadding: "32px",
      titleSize: "36px",
      dateSize: "18px",
      dayHeaderPadding: "16px 0",
      dayHeaderSize: "18px",
      cellPadding: "16px",
      cellMinHeight: "300px",
      itemPadding: "12px",
      itemSize: "16px",
      itemMargin: "12px",
      gridPadding: "16px",
      gridColumns: "repeat(7, 1fr)",
      isPortrait: false,
    };
  }
  return {
    headerPadding: "20px",
    titleSize: "24px",
    dateSize: "12px",
    dayHeaderPadding: "10px 16px",
    dayHeaderSize: "14px",
    cellPadding: "12px",
    cellMinHeight: "180px",
    itemPadding: "8px",
    itemSize: "13px",
    itemMargin: "6px",
    gridPadding: "8px",
    gridColumns: "1fr",
    isPortrait: true,
  };
};

export const getPreviewWidth = (deviceType: DeviceType): string => {
  return deviceType === "desktop" ? "1920px" : "1080px";
};

export const getPreviewHeight = (deviceType: DeviceType): string => {
  return deviceType === "desktop" ? "auto" : "1920px";
};

export interface ModalStyles {
  overlayBackground: string;
  overlayBlur: string;
  modalBackground: string;
  modalBorderRadius: string;
  modalShadow: string;
  modalMaxWidth: string;
  headerBackground: string;
  headerBorderColor: string;
  headerPadding: string;
  iconDesktopBg: string;
  iconDesktopText: string;
  iconMobileBg: string;
  iconMobileText: string;
  titleColor: string;
  subtitleColor: string;
  closeButtonColor: string;
  closeButtonHoverBg: string;
  closeButtonHoverText: string;
  previewAreaBackground: string;
  previewBorderColor: string;
  previewBadgeBackground: string;
  previewBadgeText: string;
  footerBackground: string;
  footerBorderColor: string;
  cancelButtonColor: string;
  cancelButtonHoverColor: string;
  downloadButtonBackground: string;
  downloadButtonHoverBackground: string;
  downloadButtonShadow: string;
  downloadButtonHoverShadow: string;
  downloadButtonText: string;
}

export const getModalStyles = (deviceType: DeviceType): ModalStyles => {
  return {
    overlayBackground: "rgba(24, 24, 27, 0.6)",
    overlayBlur: "blur(4px)",
    modalBackground: "#ffffff",
    modalBorderRadius: "1rem",
    modalShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    modalMaxWidth: "64rem",
    headerBackground: "#ffffff",
    headerBorderColor: "#f4f4f5",
    headerPadding: "1rem 1.5rem",
    iconDesktopBg: "#dbeafe",
    iconDesktopText: "#2563eb",
    iconMobileBg: "#f3e8ff",
    iconMobileText: "#9333ea",
    titleColor: "#18181b",
    subtitleColor: "#71717a",
    closeButtonColor: "#a1a1aa",
    closeButtonHoverBg: "#f4f4f5",
    closeButtonHoverText: "#3f3f46",
    previewAreaBackground: "#fafafa",
    previewBorderColor: "#e4e4e7",
    previewBadgeBackground: "rgba(0, 0, 0, 0.75)",
    previewBadgeText: "#ffffff",
    footerBackground: "#ffffff",
    footerBorderColor: "#f4f4f5",
    cancelButtonColor: "#71717a",
    cancelButtonHoverColor: "#27272a",
    downloadButtonBackground: "#2563eb",
    downloadButtonHoverBackground: "#3b82f6",
    downloadButtonShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.2)",
    downloadButtonHoverShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.3)",
    downloadButtonText: "#ffffff",
  };
};
