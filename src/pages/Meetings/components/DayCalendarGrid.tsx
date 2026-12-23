import { Users } from "lucide-react";
import { useMemo } from "react";
import type { MeetingItem } from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import {
  CURRENT_TIME_MINUTES,
  DEFAULT_TODAY_STR,
  formatFullDate,
  formatHourLabel,
  formatTimeRange,
  parseDateStr,
} from "../dateUtils";
import { CompanyEmblemDot } from "./CompanyEmblemDot";
import { MEETING_COLOR_STYLES, VIDEO_PROVIDER_META } from "./meetingStyles";
import { VideoProviderIcon } from "./VideoProviderIcon";

const START_HOUR = 8;
const END_HOUR = 19;
const HOUR_HEIGHT = 68;
const HOURS = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, index) => START_HOUR + index,
);

interface DayCalendarGridProps {
  dateStr: string;
  meetings: MeetingItem[];
  onSelectMeeting: (meeting: MeetingItem) => void;
  onCreateAtSlot: (dateStr: string, startMinutes: number) => void;
}

export function DayCalendarGrid({
  dateStr,
  meetings,
  onSelectMeeting,
  onCreateAtSlot,
}: DayCalendarGridProps) {
  const isToday = dateStr === DEFAULT_TODAY_STR;
  const dayMeetings = useMemo(
    () =>
      meetings
        .filter((m) => m.date === dateStr)
        .sort((a, b) => a.startMinutes - b.startMinutes),
    [meetings, dateStr],
  );

  const parsed = parseDateStr(dateStr);
  const currentTimeTop =
    ((CURRENT_TIME_MINUTES - START_HOUR * 60) / 60) * HOUR_HEIGHT;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-border-subtle px-4">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-semibold",
              isToday
                ? "bg-[#ef4444] text-white"
                : "bg-bg-subtle text-text-primary",
            )}
          >
            {parsed.getDate()}
          </span>
          <span className="text-[13px] font-medium text-text-primary">
            {formatFullDate(dateStr)}
          </span>
          {isToday ? (
            <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[11px] font-medium text-[#ef4444]">
              Today
            </span>
          ) : null}
        </div>
        <span className="text-[12px] text-text-muted">
          {dayMeetings.length}{" "}
          {dayMeetings.length === 1 ? "meeting" : "meetings"}
        </span>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <div
          className="relative flex"
          style={{ height: `${HOURS.length * HOUR_HEIGHT}px` }}
        >
          <div className="w-16 shrink-0 select-none">
            {HOURS.map((hour, index) => (
              <div
                key={hour}
                className="relative pr-3 text-right"
                style={{ height: `${HOUR_HEIGHT}px` }}
              >
                <span
                  className={cn(
                    "block text-[11px] leading-none text-text-muted",
                    index === 0 ? "pt-1.5" : "-translate-y-1.5",
                  )}
                >
                  {formatHourLabel(hour)}
                </span>
              </div>
            ))}
          </div>

          <div className="relative flex-1 border-l border-border-subtle">
            {HOURS.map((hour) => (
              <button
                key={hour}
                type="button"
                aria-label={`Schedule meeting at ${formatHourLabel(hour)}`}
                onClick={() => onCreateAtSlot(dateStr, hour * 60)}
                className="block w-full border-b border-border-subtle transition-colors hover:bg-bg-subtle/40"
                style={{ height: `${HOUR_HEIGHT}px` }}
              />
            ))}

            {isToday &&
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

            {dayMeetings.map((meeting) => {
              const topPx =
                ((meeting.startMinutes - START_HOUR * 60) / 60) * HOUR_HEIGHT;
              const durationMins = Math.max(
                30,
                meeting.endMinutes - meeting.startMinutes,
              );
              const heightPx = Math.max(
                46,
                (durationMins / 60) * HOUR_HEIGHT - 3,
              );
              const colorStyle = MEETING_COLOR_STYLES[meeting.color];

              return (
                <button
                  key={meeting.id}
                  type="button"
                  onClick={() => onSelectMeeting(meeting)}
                  style={{
                    top: `${topPx + 1.5}px`,
                    height: `${heightPx}px`,
                  }}
                  className={cn(
                    "absolute right-3 left-3 z-10 flex items-center justify-between gap-4 overflow-hidden rounded-md border-l-[3px] px-3.5 py-2 text-left transition-colors",
                    colorStyle.eventBg,
                    colorStyle.eventHoverBg,
                    colorStyle.borderLeft,
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[13px] font-semibold text-text-primary">
                        {meeting.title}
                      </span>
                      <span className="shrink-0 text-[12px] text-text-secondary">
                        {formatTimeRange(meeting.startMinutes, meeting.endMinutes)}
                      </span>
                    </div>
                    {meeting.agenda ? (
                      <p className="mt-0.5 truncate text-[12px] text-text-secondary">
                        {meeting.agenda}
                      </p>
                    ) : null}
                  </div>

                  <div className="hidden shrink-0 items-center gap-3 sm:flex">
                    {meeting.company ? (
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-text-secondary">
                        <CompanyEmblemDot emblem={meeting.companyEmblem} />
                        <span>{meeting.company}</span>
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1 text-[11.5px] text-text-muted">
                      <Users className="h-3.5 w-3.5" />
                      <span>{meeting.attendees.length}</span>
                    </span>
                    <span
                      title={VIDEO_PROVIDER_META[meeting.videoProvider].label}
                      className="inline-flex items-center"
                    >
                      <VideoProviderIcon
                        provider={meeting.videoProvider}
                        className="h-5 w-5"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
