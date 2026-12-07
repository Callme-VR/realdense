"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";

interface ISTDatePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

interface DateParts {
  year: number;
  month: number; // 0-indexed (0 = Jan, 11 = Dec)
  day: number;
}

const MONTH_NAMES = [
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

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/**
 * Returns today's calendar date in Indian Standard Time (Asia/Kolkata, UTC+05:30).
 */
function getTodayIST(): DateParts {
  const istNow = new Date(Date.now() + 330 * 60 * 1000);
  return {
    year: istNow.getUTCFullYear(),
    month: istNow.getUTCMonth(),
    day: istNow.getUTCDate(),
  };
}

/**
 * Formats date parts strictly as DD/MM/YYYY (Indian date order).
 */
function formatIndianDate(parts: DateParts): string {
  const dd = String(parts.day).padStart(2, "0");
  const mm = String(parts.month + 1).padStart(2, "0");
  const yyyy = String(parts.year);
  return `${dd}/${mm}/${yyyy}`;
}

function parseIndianDate(value: string): DateParts | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]) - 1;
  const year = Number(match[3]);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function compareDateParts(a: DateParts, b: DateParts): number {
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
}

/**
 * Accessible calendar date picker locked to Indian Standard Time (IST, DD/MM/YYYY)
 * so day and month never swap across browser locales or produce invalid years.
 */
export default function ISTDatePicker({
  value,
  onChange,
  placeholder = "Preferred consultation date (Optional)",
}: ISTDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [todayIST, setTodayIST] = useState<DateParts | null>(null);
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(11);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    if (!open) {
      const today = getTodayIST();
      setTodayIST(today);
      const parsed = parseIndianDate(value);
      setViewYear(parsed ? parsed.year : today.year);
      setViewMonth(parsed ? parsed.month : today.month);
    }
    setOpen((prev) => !prev);
  };

  const minMonthLimit = todayIST
    ? { year: todayIST.year, month: todayIST.month }
    : { year: viewYear, month: viewMonth };
  const maxMonthLimit = todayIST
    ? { year: todayIST.year + 2, month: todayIST.month }
    : { year: viewYear + 2, month: viewMonth };

  const canGoPrev =
    viewYear > minMonthLimit.year ||
    (viewYear === minMonthLimit.year && viewMonth > minMonthLimit.month);

  const canGoNext =
    viewYear < maxMonthLimit.year ||
    (viewYear === maxMonthLimit.year && viewMonth < maxMonthLimit.month);

  const goToPrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (!canGoNext) return;
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const firstDayOfMonth = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
  const selectedParts = parseIndianDate(value);

  const handleSelectDay = (day: number) => {
    const picked: DateParts = { year: viewYear, month: viewMonth, day };
    if (todayIST && compareDateParts(picked, todayIST) < 0) return;
    onChange(formatIndianDate(picked));
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex items-center">
        <div className="pointer-events-none absolute left-3.5 text-[#94A3B8]">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label="Choose preferred consultation date in Indian Standard Time"
          className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-full border border-[#D5E0EB] bg-white py-2 pl-9.5 pr-9 text-left text-[13px] transition-all focus:outline-none focus-visible:border-[#00a8ff] focus-visible:ring-2 focus-visible:ring-[#00a8ff]/25 sm:min-h-[44px] sm:py-2.5 sm:text-[13.5px] ${
            value ? "font-medium text-[#001e56]" : "text-[#94A3B8]"
          }`}
        >
          <span className="truncate">
            {value ? `${value} (IST)` : placeholder}
          </span>
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear selected date"
            className="absolute right-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#001e56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8ff]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Consultation date calendar (IST)"
          className="absolute bottom-full left-0 z-40 mb-2 w-full min-w-[272px] max-w-[320px] rounded-2xl border border-[#cceafe] bg-white p-3.5 shadow-[0_18px_42px_rgba(0,30,86,0.16)]"
        >
          {/* Month / Year Header */}
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={goToPrevMonth}
              disabled={!canGoPrev}
              aria-label="Previous month"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#001e56] transition-colors hover:bg-[#e9f4fd] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8ff]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="text-[13.5px] font-bold text-[#001e56]">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>

            <button
              type="button"
              onClick={goToNextMonth}
              disabled={!canGoNext}
              aria-label="Next month"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#001e56] transition-colors hover:bg-[#e9f4fd] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8ff]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-semibold text-slate-500">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <div key={`empty-${idx}`} aria-hidden="true" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const currentParts: DateParts = {
                year: viewYear,
                month: viewMonth,
                day: dayNum,
              };
              const isPast =
                todayIST !== null &&
                compareDateParts(currentParts, todayIST) < 0;
              const isToday =
                todayIST !== null &&
                compareDateParts(currentParts, todayIST) === 0;
              const isSelected =
                selectedParts !== null &&
                compareDateParts(currentParts, selectedParts) === 0;

              return (
                <button
                  key={dayNum}
                  type="button"
                  disabled={isPast}
                  onClick={() => handleSelectDay(dayNum)}
                  className={`flex h-8 w-full cursor-pointer items-center justify-center rounded-lg text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8ff] ${
                    isSelected
                      ? "bg-[#001e56] font-bold text-white"
                      : isPast
                        ? "cursor-not-allowed text-slate-300"
                        : isToday
                          ? "bg-[#e9f4fd] font-bold text-[#001e56] ring-1 ring-[#00a8ff]"
                          : "text-[#001e56] hover:bg-[#e9f4fd]"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Footer Quick Actions */}
          <div className="mt-3 flex items-center justify-between border-t border-[#e2effa] pt-2.5 text-[11.5px]">
            <span className="font-medium text-slate-500">
              Format: DD/MM/YYYY (IST)
            </span>
            <div className="flex items-center gap-2">
              {todayIST && (
                <button
                  type="button"
                  onClick={() => {
                    onChange(formatIndianDate(todayIST));
                    setOpen(false);
                  }}
                  className="cursor-pointer rounded-md px-2 py-1 font-semibold text-[#0369a1] hover:bg-[#e9f4fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8ff]"
                >
                  Today
                </button>
              )}
              {value && (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    setOpen(false);
                  }}
                  className="cursor-pointer rounded-md px-2 py-1 font-semibold text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a8ff]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
