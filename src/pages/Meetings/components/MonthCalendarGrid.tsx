import { useMemo } from "react";
import type { MeetingItem } from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import { formatMinutesToTime, getMonthCalendarCells } from "../dateUtils";
import { MEETING_COLOR_STYLES } from "./meetingStyles";

const WEEKDAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface MonthCalendarGridProps {
  year: number;
  monthIndex: number;
  selectedDateStr: string;
  meetings: MeetingItem[];
  onSelectDate: (dateStr: string) => void;
  onSelectMeeting: (meeting: MeetingItem) => void;
  onCreateAtDate: (dateStr: string) => void;
}

function formatCompactMonthTime(minutes: number): string {
  return formatMinutesToTime(minutes).toLowerCase().replace(/\s+/g, "");
}

export function MonthCalendarGrid({
  year,
  monthIndex,
  selectedDateStr,
  meetings,
  onSelectDate,
  onSelectMeeting,
  onCreateAtDate,
}: MonthCalendarGridProps) {
  const cells = useMemo(
    () => getMonthCalendarCells(year, monthIndex),
    [year, monthIndex],
  );

  const meetingsByDate = useMemo(() => {
    const map = new Map<string, MeetingItem[]>();
    for (const meeting of meetings) {
      const list = map.get(meeting.date) ?? [];
      list.push(meeting);
      map.set(meeting.date, list);
    }
    for (const [, list] of map) {
      list.sort((a, b) => a.startMinutes - b.startMinutes);
    }
    return map;
  }, [meetings]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
      <div className="grid shrink-0 grid-cols-7 border-b border-border-subtle">
        {WEEKDAY_HEADERS.map((day) => (
          <div
            key={day}
            className="border-l border-border-subtle py-2 text-center text-[12px] font-normal text-text-muted first:border-l-0"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-7 grid-rows-6 overflow-hidden">
        {cells.map((cell, index) => {
          const dayMeetings = meetingsByDate.get(cell.dateStr) ?? [];
          const visibleMeetings = dayMeetings.slice(0, 3);
          const overflowCount = Math.max(0, dayMeetings.length - 3);
          const isSelected = cell.dateStr === selectedDateStr;

          return (
            <div
              key={cell.dateStr}
              onClick={() => {
                onSelectDate(cell.dateStr);
                if (dayMeetings.length === 0) {
                  onCreateAtDate(cell.dateStr);
                }
              }}
              className={cn(
                "flex min-h-0 flex-col border-b border-l border-border-subtle px-2 py-1.5 transition-colors hover:bg-bg-subtle/35",
                index % 7 === 0 && "border-l-0",
                !cell.inCurrentMonth && "bg-bg-app/30",
                isSelected && !cell.isToday && "bg-bg-subtle/30",
              )}
            >
              <div className="mb-1 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelectDate(cell.dateStr);
                  }}
                  className={cn(
                    "inline-flex h-6 w-6 items-center justify-center rounded-full text-[12.5px] font-medium",
                    cell.isToday
                      ? "bg-[#ef4444] text-white font-semibold"
                      : isSelected
                        ? "bg-bg-active text-text-primary font-semibold"
                        : cell.inCurrentMonth
                          ? "text-text-primary hover:bg-bg-subtle"
                          : "text-text-placeholder hover:bg-bg-subtle",
                  )}
                >
                  {cell.dayNumber}
                </button>
              </div>

              <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-hidden">
                {visibleMeetings.map((meeting) => {
                  const colorStyle = MEETING_COLOR_STYLES[meeting.color];
                  return (
                    <button
                      key={meeting.id}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelectMeeting(meeting);
                      }}
                      className="flex items-center gap-1.5 rounded px-1 py-[2px] text-left text-[11.5px] leading-tight transition-colors hover:bg-bg-subtle"
                    >
                      <span
                        aria-hidden="true"
                        className={cn("h-1.5 w-1.5 shrink-0 rounded-full", colorStyle.dotBg)}
                      />
                      <span className="shrink-0 text-[11px] text-text-secondary">
                        {formatCompactMonthTime(meeting.startMinutes)}
                      </span>
                      <span className="truncate font-medium text-text-primary">
                        {meeting.title}
                      </span>
                    </button>
                  );
                })}
                {overflowCount > 0 ? (
                  <span className="px-1 text-[10.5px] font-medium text-text-muted">
                    +{overflowCount} more
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
