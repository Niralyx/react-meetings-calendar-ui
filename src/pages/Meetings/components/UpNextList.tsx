import type { MeetingItem } from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import { formatUpNextDate } from "../dateUtils";
import { CompanyEmblemDot } from "./CompanyEmblemDot";
import { MEETING_COLOR_STYLES } from "./meetingStyles";

interface UpNextListProps {
  meetings: MeetingItem[];
  onSelectMeeting: (meeting: MeetingItem) => void;
}

export function UpNextList({ meetings, onSelectMeeting }: UpNextListProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col px-4 pt-1 pb-4">
      <h2 className="mb-2.5 shrink-0 text-[13px] font-semibold text-text-primary">
        Up next
      </h2>

      {meetings.length === 0 ? (
        <div className="rounded-md border border-dashed border-border-default bg-bg-app px-3 py-6 text-center text-[12px] text-text-muted">
          No upcoming meetings match your search.
        </div>
      ) : (
        <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto">
          {meetings.map((meeting) => {
            const colorStyle = MEETING_COLOR_STYLES[meeting.color];
            return (
              <button
                key={meeting.id}
                type="button"
                onClick={() => onSelectMeeting(meeting)}
                className="relative flex w-full flex-col overflow-hidden rounded-md border border-border-default bg-white p-2.5 pl-4 text-left transition-colors hover:border-border-strong hover:bg-bg-app/50"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-2 bottom-2 left-1.5 w-[3px] rounded-full",
                    colorStyle.barBg,
                  )}
                />

                <span className="truncate text-[12.5px] font-semibold leading-snug text-text-primary">
                  {meeting.title}
                </span>

                <span className="mt-0.5 text-[11.5px] text-text-secondary">
                  {formatUpNextDate(meeting.date, meeting.startMinutes)}
                </span>

                {meeting.company ? (
                  <div className="mt-2 flex items-center gap-1.5 overflow-hidden">
                    <CompanyEmblemDot emblem={meeting.companyEmblem} />
                    <span className="truncate text-[11.5px] text-text-secondary">
                      {meeting.company}
                    </span>
                  </div>
                ) : null}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
