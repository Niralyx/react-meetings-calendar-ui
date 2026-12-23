import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";
import type { MeetingColor, MeetingItem } from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import { addDays, formatMonthTitle, getMonthCalendarCells } from "../dateUtils";
import { MEETING_COLOR_STYLES } from "./meetingStyles";

const MINI_WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

interface MiniCalendarProps {
  year: number;
  monthIndex: number;
  selectedDateStr: string;
  weekStartStr: string;
  meetings: MeetingItem[];
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDate: (dateStr: string) => void;
}

export function MiniCalendar({
  year,
  monthIndex,
  selectedDateStr,
  weekStartStr,
  meetings,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
}: MiniCalendarProps) {
  const cells = useMemo(
    () => getMonthCalendarCells(year, monthIndex),
    [year, monthIndex],
  );

  const weekDatesSet = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < 7; i += 1) {
      set.add(addDays(weekStartStr, i));
    }
    return set;
  }, [weekStartStr]);

  const meetingColorByDate = useMemo(() => {
    const map = new Map<string, MeetingColor>();
    for (const item of meetings) {
      if (!map.has(item.date)) {
        map.set(item.date, item.color);
      }
    }
    return map;
  }, [meetings]);

  return (
    <div className="mx-3.5 mt-3.5 mb-2.5 rounded-md border border-border-default bg-bg-app/60 p-2.5">
      <div className="mb-2 flex items-center justify-between px-0.5">
        <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-text-primary">
          {formatMonthTitle(year, monthIndex)}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrevMonth}
            aria-label="Previous month in mini calendar"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border-default bg-white text-text-muted transition-colors hover:border-border-strong hover:text-text-primary"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onNextMonth}
            aria-label="Next month in mini calendar"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border-default bg-white text-text-muted transition-colors hover:border-border-strong hover:text-text-primary"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-1 grid grid-cols-7 border-b border-border-subtle pb-1 text-center">
        {MINI_WEEKDAYS.map((day, idx) => (
          <span
            key={`${day}-${idx}`}
            className="text-[10px] font-medium text-text-muted"
          >
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((cell, index) => {
          const isSelected = cell.dateStr === selectedDateStr;
          const inActiveWeek = weekDatesSet.has(cell.dateStr);
          const colIndex = index % 7;
          const meetingColor = meetingColorByDate.get(cell.dateStr);

          return (
            <button
              key={cell.dateStr}
              type="button"
              onClick={() => onSelectDate(cell.dateStr)}
              className={cn(
                "group relative flex h-[27px] items-center justify-center tabular-nums transition-colors",
                inActiveWeek && "bg-[#e8effe]/75",
                inActiveWeek && colIndex === 0 && "rounded-l-md",
                inActiveWeek && colIndex === 6 && "rounded-r-md",
              )}
            >
              <span
                className={cn(
                  "relative inline-flex h-[24px] w-[26px] flex-col items-center justify-center rounded-md text-[11.5px] leading-none transition-colors",
                  isSelected
                    ? "bg-[#1a63eb] font-semibold text-white shadow-[0_1px_2px_rgba(26,99,235,0.28)]"
                    : cell.isToday
                      ? "bg-rose-50 font-semibold text-[#ef4444] ring-1 ring-[#ef4444]/30 group-hover:bg-rose-100/80"
                      : cell.inCurrentMonth
                        ? "font-medium text-text-primary group-hover:bg-white"
                        : "font-normal text-text-placeholder group-hover:bg-white/70",
                )}
              >
                <span className={meetingColor ? "-mt-0.5" : undefined}>
                  {cell.dayNumber}
                </span>
                {meetingColor ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-[2px] h-[3px] w-[3px] rounded-full",
                      isSelected
                        ? "bg-white/90"
                        : MEETING_COLOR_STYLES[meetingColor].dotBg,
                    )}
                  />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
