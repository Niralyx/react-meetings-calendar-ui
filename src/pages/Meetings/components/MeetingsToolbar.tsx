import {
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  ListFilter,
  Plus,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";
import type {
  CalendarViewMode,
  MeetingColor,
  VideoProvider,
} from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import { MEETING_COLOR_STYLES, VIDEO_PROVIDER_META } from "./meetingStyles";

interface MeetingsToolbarProps {
  title: string;
  viewMode: CalendarViewMode;
  onViewModeChange: (mode: CalendarViewMode) => void;
  colorFilter: MeetingColor | "all";
  onColorFilterChange: (color: MeetingColor | "all") => void;
  providerFilter: VideoProvider | "all";
  onProviderFilterChange: (provider: VideoProvider | "all") => void;
  onResetDefaults: () => void;
  onToggleMobileSidePanel: () => void;
  onToday: () => void;
  onPrev: () => void;
  onNext: () => void;
  onNewMeeting: () => void;
}

const COLOR_FILTERS: Array<{ value: MeetingColor | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "blue", label: "Blue" },
  { value: "emerald", label: "Green" },
  { value: "purple", label: "Purple" },
];

const PROVIDER_FILTERS: Array<{ value: VideoProvider | "all"; label: string }> = [
  { value: "all", label: "All platforms" },
  { value: "google-meet", label: VIDEO_PROVIDER_META["google-meet"].label },
  { value: "zoom", label: VIDEO_PROVIDER_META.zoom.label },
  { value: "teams", label: VIDEO_PROVIDER_META.teams.label },
];

export function MeetingsToolbar({
  title,
  viewMode,
  onViewModeChange,
  colorFilter,
  onColorFilterChange,
  providerFilter,
  onProviderFilterChange,
  onResetDefaults,
  onToggleMobileSidePanel,
  onToday,
  onPrev,
  onNext,
  onNewMeeting,
}: MeetingsToolbarProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const activeFilterCount =
    (colorFilter !== "all" ? 1 : 0) + (providerFilter !== "all" ? 1 : 0);

  return (
    <div className="relative flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-white px-4 py-2.5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToday}
          title="Jump to Today (T)"
          className="inline-flex h-8 items-center rounded-md border border-border-default bg-white px-3 text-[13px] font-medium text-text-primary transition-colors hover:bg-bg-subtle"
        >
          Today
        </button>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label={`Previous ${viewMode}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={`Next ${viewMode}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <h1 className="ml-1 text-[15px] font-semibold tracking-[-0.01em] text-text-primary">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleMobileSidePanel}
          aria-label="Open mini calendar and upcoming meetings"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border-default bg-white px-2.5 text-[12.5px] font-medium text-text-primary hover:bg-bg-subtle lg:hidden"
        >
          <CalendarClock className="h-3.5 w-3.5 text-text-muted" />
          <span>Up next</span>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setFilterOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px] font-medium transition-colors",
              activeFilterCount > 0
                ? "border-[#2563eb]/40 bg-[#ebf3ff] text-[#1e40af]"
                : "border-border-default bg-white text-text-secondary hover:bg-bg-subtle hover:text-text-primary",
            )}
          >
            <ListFilter className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Filter</span>
            {activeFilterCount > 0 ? (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2563eb] px-1 text-[10px] font-semibold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </button>

          {filterOpen ? (
            <div className="absolute top-9 right-0 z-30 w-60 rounded-md border border-border-default bg-white p-3 shadow-lg">
              <div className="space-y-3">
                <div>
                  <p className="mb-1.5 text-[11px] font-medium text-text-muted">
                    Category color
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {COLOR_FILTERS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onColorFilterChange(opt.value)}
                        className={cn(
                          "flex h-7 items-center gap-1.5 rounded-md border px-2 text-[12px] font-medium",
                          colorFilter === opt.value
                            ? "border-border-strong bg-bg-subtle text-text-primary"
                            : "border-border-default bg-white text-text-secondary hover:bg-bg-app",
                        )}
                      >
                        {opt.value !== "all" ? (
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
                              MEETING_COLOR_STYLES[opt.value].dotBg,
                            )}
                          />
                        ) : null}
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-[11px] font-medium text-text-muted">
                    Video platform
                  </p>
                  <div className="space-y-1">
                    {PROVIDER_FILTERS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onProviderFilterChange(opt.value)}
                        className={cn(
                          "flex h-7 w-full items-center justify-between rounded-md px-2 text-left text-[12px]",
                          providerFilter === opt.value
                            ? "bg-bg-subtle font-medium text-text-primary"
                            : "text-text-secondary hover:bg-bg-app",
                        )}
                      >
                        <span>{opt.label}</span>
                        {providerFilter === opt.value ? (
                          <Check className="h-3.5 w-3.5 text-[#2563eb]" />
                        ) : null}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border-subtle pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onColorFilterChange("all");
                      onProviderFilterChange("all");
                    }}
                    className="text-[11.5px] font-medium text-text-secondary hover:text-text-primary"
                  >
                    Clear filters
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetDefaults();
                      setFilterOpen(false);
                    }}
                    className="inline-flex items-center gap-1 text-[11.5px] text-text-muted hover:text-text-primary"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset data</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div
          role="tablist"
          aria-label="Calendar view"
          className="inline-flex h-8 items-center rounded-md border border-border-default bg-bg-subtle p-0.5"
        >
          {(["day", "week", "month"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={viewMode === mode}
              onClick={() => onViewModeChange(mode)}
              className={cn(
                "h-full rounded-[4px] px-2.5 text-[12.5px] font-medium capitalize transition-colors",
                viewMode === mode
                  ? "bg-white text-text-primary shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              {mode}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onNewMeeting}
          title="Schedule new meeting (N)"
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#1a63eb] px-3 text-[13px] font-medium text-white transition-colors hover:bg-[#1552c8]"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
          <span className="hidden sm:inline">New meeting</span>
        </button>
      </div>
    </div>
  );
}
