/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Palette } from "lucide-react";

// ----------------------------------------------------------------------
// Sticky Note Component with Color Picker & Editable Text
// ----------------------------------------------------------------------

interface StickyNoteProps {
  dayName: string;
  items: any[];
  color: string;
  type: string;
  onColorChange: (newColor: string) => void;
}

export function StickyNote({
  dayName,
  items,
  color,
  type,
  onColorChange,
}: StickyNoteProps) {
  return (
    <div
      className="group relative flex h-full w-full flex-col p-0 text-white shadow-2xl transition-colors duration-300"
      style={{ backgroundColor: color }}
    >
      {/* Color Picker Button - Ignored during image download */}
      <div
        className="absolute right-2 top-2 z-50 opacity-0 transition-opacity group-hover:opacity-100 print:hidden"
        data-html2canvas-ignore="true"
      >
        <label className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors">
          <Palette className="h-4 w-4" />
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </label>
      </div>

      {/* Visual Decoration (Pin or Clip) */}
      <div className="absolute -top-6 left-1/2 z-10 -translate-x-1/2">
        {type === "clip" ? (
          <svg
            width="60"
            height="80"
            viewBox="0 0 50 100"
            className="opacity-90 drop-shadow-lg"
          >
            <path
              d="M15 20 L15 60 A 10 10 0 0 0 35 60 L35 10"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M35 10 L35 60 A 10 10 0 0 1 15 60"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <div className="h-12 w-12 rounded-full border-4 border-slate-300 bg-white/90 shadow-lg"></div>
        )}
      </div>

      {/* Folded Corner Effect */}
      <div
        className="absolute bottom-0 right-0 h-16 w-16"
        style={{
          background: `linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.2) 50%)`,
        }}
      ></div>
      <div
        className="absolute bottom-0 right-0 h-16 w-16"
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%)`,
        }}
      ></div>

      {/* Header Area - Editable */}
      <div className="px-8 pb-4 pt-10">
        <h3
          className="text-4xl font-black uppercase tracking-tight text-black/20 outline-none hover:bg-black/5 focus:bg-black/10 rounded px-2 -ml-2 transition-colors cursor-text inline-block break-words max-w-full"
          contentEditable
          suppressContentEditableWarning
          spellCheck={false}
        >
          {dayName}
        </h3>
      </div>

      {/* Content Area - Editable */}
      <div className="flex-1 px-8 pb-12">
        {items && items.length > 0 ? (
          <div className="space-y-4">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 border-b border-black/10 pb-2"
              >
                {/* Editable Time */}
                <div
                  className="min-w-[90px] shrink-0 font-mono text-xl font-bold text-white drop-shadow-sm outline-none hover:bg-white/20 focus:bg-white/30 rounded px-1 -ml-1 transition-colors cursor-text pt-1"
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                >
                  {item.time}
                </div>
                {/* Editable Task */}
                <div
                  className="text-xl font-medium leading-tight text-white/95 mix-blend-hard-light outline-none hover:bg-white/20 focus:bg-white/30 rounded px-1 flex-1 transition-colors cursor-text break-words whitespace-pre-wrap pt-1"
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                >
                  {item.task}
                </div>
              </div>
            ))}
            {/* Fill lines for spacing if fewer items */}
            {Array.from({ length: Math.max(0, 5 - items.length) }).map(
              (_, k) => (
                <div
                  key={`empty-${k}`}
                  className="h-9 w-full border-b border-black/5"
                ></div>
              )
            )}
          </div>
        ) : (
          // Empty State
          <div className="flex flex-col gap-8 pt-2">
            {[1, 2, 3, 4, 5, 6].map((k) => (
              <div key={k} className="h-px w-full bg-black/10"></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}