import { useMemo } from "react";
import type { MeetingItem } from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import {
  CURRENT_TIME_MINUTES,
  formatHourLabel,
  formatTimeRange,
  getWeekDays,
} from "../dateUtils";
import { CompanyEmblemDot } from "./CompanyEmblemDot";
import { MEETING_COLOR_STYLES } from "./meetingStyles";

const START_HOUR = 8;
const END_HOUR = 19; // 8 AM to 7 PM
const HOUR_HEIGHT = 64;
const HOURS = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, index) => START_HOUR + index,
);

interface PositionedMeeting {
  meeting: MeetingItem;
  lane: number;
  laneCount: number;
}

function layoutDayMeetings(items: MeetingItem[]): PositionedMeeting[] {
  const sorted = [...items].sort((a, b) => a.startMinutes - b.startMinutes);
  const clusters: MeetingItem[][] = [];

  for (const item of sorted) {
    const lastCluster = clusters[clusters.length - 1];
    if (
      lastCluster &&
      lastCluster.some((existing) => existing.endMinutes > item.startMinutes)
    ) {
      lastCluster.push(item);
    } else {
      clusters.push([item]);
    }
  }

  const positioned: PositionedMeeting[] = [];
  for (const cluster of clusters) {
    const lanesEnd: number[] = [];
    const laneAssignments: number[] = [];

    for (const item of cluster) {
      let assignedLane = lanesEnd.findIndex((end) => end <= item.startMinutes);
      if (assignedLane === -1) {
        assignedLane = lanesEnd.length;
        lanesEnd.push(item.endMinutes);
      } else {
        lanesEnd[assignedLane] = item.endMinutes;
      }
      laneAssignments.push(assignedLane);
    }

    const laneCount = lanesEnd.length;
    cluster.forEach((meeting, index) => {
      positioned.push({
        meeting,
        lane: laneAssignments[index],
        laneCount,
      });
    });
  }

  return positioned;
}

interface WeekCalendarGridProps {
  weekStartStr: string;
  selectedDateStr: string;
  meetings: MeetingItem[];
  onSelectDate: (dateStr: string) => void;
  onSelectMeeting: (meeting: MeetingItem) => void;
  onCreateAtSlot: (dateStr: string, startMinutes: number) => void;
}

export function WeekCalendarGrid({
  weekStartStr,
  selectedDateStr,
  meetings,
  onSelectDate,
  onSelectMeeting,
  onCreateAtSlot,
}: WeekCalendarGridProps) {
  const weekDays = useMemo(() => getWeekDays(weekStartStr), [weekStartStr]);

  const meetingsByDay = useMemo(() => {
    const map = new Map<string, PositionedMeeting[]>();
    for (const day of weekDays) {
      const dayItems = meetings.filter((m) => m.date === day.dateStr);
      map.set(day.dateStr, layoutDayMeetings(dayItems));
    }
    return map;
  }, [meetings, weekDays]);

  const currentTimeTop =
    ((CURRENT_TIME_MINUTES - START_HOUR * 60) / 60) * HOUR_HEIGHT;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
      <div className="flex shrink-0 border-b border-border-subtle bg-white">
        <div className="w-14 shrink-0" />
        <div className="grid flex-1 grid-cols-7">
          {weekDays.map((day) => {
            const isSelected = day.dateStr === selectedDateStr;
            return (
              <button
                key={day.dateStr}
                type="button"
                onClick={() => onSelectDate(day.dateStr)}
                className={cn(
                  "flex h-10 items-center justify-center gap-1.5 border-l border-border-subtle px-1 text-[12.5px] transition-colors hover:bg-bg-subtle/60",
                  isSelected && !day.isToday && "bg-bg-subtle/40",
                )}
              >
                <span
                  className={cn(
                    "font-normal",
                    day.isToday ? "font-medium text-[#ef4444]" : "text-text-muted",
                  )}
                >
                  {day.dayName}
                </span>
                <span
                  className={cn(
                    "inline-flex h-6 w-6 items-center justify-center rounded-full text-[12.5px] font-medium",
                    day.isToday
                      ? "bg-[#ef4444] text-white font-semibold"
                      : isSelected
                        ? "bg-bg-active text-text-primary font-semibold"
                        : "text-text-primary",
                  )}
                >
                  {day.dayNumber}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <div
          className="relative flex"
          style={{ height: `${HOURS.length * HOUR_HEIGHT}px` }}
        >
          <div className="w-14 shrink-0 select-none">
            {HOURS.map((hour, index) => (
              <div
                key={hour}
                className="relative pr-2.5 text-right"
                style={{ height: `${HOUR_HEIGHT}px` }}
              >
                <span
                  className={cn(
                    "block text-[11px] font-normal leading-none text-text-muted",
                    index === 0 ? "pt-1.5" : "-translate-y-1.5",
                  )}
                >
                  {formatHourLabel(hour)}
                </span>
              </div>
            ))}
          </div>

          <div className="relative grid flex-1 grid-cols-7">
            {weekDays.map((day) => {
              const dayMeetings = meetingsByDay.get(day.dateStr) ?? [];

              return (
                <div
                  key={day.dateStr}
                  className="relative border-l border-border-subtle"
                >
                  {HOURS.map((hour) => (
                    <button
                      key={hour}
                      type="button"
                      aria-label={`Schedule meeting on ${day.dayName} ${day.dayNumber} at ${formatHourLabel(hour)}`}
                      onClick={() => onCreateAtSlot(day.dateStr, hour * 60)}
                      className="block w-full border-b border-border-subtle transition-colors hover:bg-bg-subtle/40"
                      style={{ height: `${HOUR_HEIGHT}px` }}
                    />
                  ))}

                  {day.isToday &&
                  currentTimeTop >= 0 &&
                  currentTimeTop <= HOURS.length * HOUR_HEIGHT ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 left-0 z-20 flex items-center"
                      style={{ top: `${currentTimeTop}px` }}
                    >
                      <span className="-ml-[4.5px] h-2 w-2 shrink-0 rounded-full bg-[#ef4444]" />
                      <div className="h-[1.5px] w-full bg-[#ef4444]" />
                    </div>
                  ) : null}

                  {dayMeetings.map(({ meeting, lane, laneCount }) => {
                    const topPx =
                      ((meeting.startMinutes - START_HOUR * 60) / 60) *
                      HOUR_HEIGHT;
                    const durationMins = Math.max(
                      30,
                      meeting.endMinutes - meeting.startMinutes,
                    );
                    const heightPx = Math.max(
                      38,
                      (durationMins / 60) * HOUR_HEIGHT - 2,
                    );
                    const colorStyle = MEETING_COLOR_STYLES[meeting.color];
                    const widthPct = 100 / laneCount;
                    const leftPct = lane * widthPct;
                    const showCompany = Boolean(meeting.company) && heightPx >= 52;

                    return (
                      <button
                        key={meeting.id}
                        type="button"
                        onClick={() => onSelectMeeting(meeting)}
                        style={{
                          top: `${topPx + 1}px`,
                          height: `${heightPx}px`,
                          left: `calc(${leftPct}% + 3px)`,
                          width: `calc(${widthPct}% - 6px)`,
                        }}
                        className={cn(
                          "absolute z-10 flex flex-col justify-between overflow-hidden rounded-md border-l-[3px] px-2 py-1 text-left transition-colors",
                          colorStyle.eventBg,
                          colorStyle.eventHoverBg,
                          colorStyle.borderLeft,
                        )}
                      >
                        <div className="min-w-0">
                          <span className="block truncate text-[12px] font-medium leading-[1.25] text-text-primary">
                            {meeting.title}
                          </span>
                          <p className="mt-0.5 truncate text-[10.5px] leading-[1.2] text-text-secondary">
                            {formatTimeRange(
                              meeting.startMinutes,
                              meeting.endMinutes,
                            )}
                          </p>
                        </div>

                        {showCompany ? (
                          <div className="mt-0.5 flex items-center gap-1.5 overflow-hidden">
                            <CompanyEmblemDot emblem={meeting.companyEmblem} />
                            <span className="truncate text-[10.5px] font-normal text-text-secondary">
                              {meeting.company}
                            </span>
                          </div>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
