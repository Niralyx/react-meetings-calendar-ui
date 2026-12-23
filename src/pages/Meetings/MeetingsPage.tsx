import { X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import meetingsJson from "../../data/meetings.json";
import { useUIContext } from "../../hooks/useUIContext";
import type {
  CalendarViewMode,
  MeetingColor,
  MeetingItem,
  VideoProvider,
} from "../../types/meetings.types";
import { DayCalendarGrid } from "./components/DayCalendarGrid";
import { MeetingDetailDrawer } from "./components/MeetingDetailDrawer";
import { MeetingsToolbar } from "./components/MeetingsToolbar";
import { MiniCalendar } from "./components/MiniCalendar";
import { MonthCalendarGrid } from "./components/MonthCalendarGrid";
import { NewMeetingModal } from "./components/NewMeetingModal";
import { UpNextList } from "./components/UpNextList";
import { WeekCalendarGrid } from "./components/WeekCalendarGrid";
import {
  addDays,
  addMonths,
  CURRENT_TIME_MINUTES,
  DEFAULT_TODAY_STR,
  formatFullDate,
  formatMonthTitle,
  formatWeekRangeTitle,
  getWeekStart,
  parseDateStr,
} from "./dateUtils";

const INITIAL_MEETINGS = meetingsJson as MeetingItem[];
const STORAGE_KEY = "locally.meetings.state.v1";

function loadPersistedMeetings(): MeetingItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_MEETINGS;
    const parsed = JSON.parse(raw) as MeetingItem[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MEETINGS;
  } catch {
    return INITIAL_MEETINGS;
  }
}

export function MeetingsPage() {
  const { appSearchQuery } = useUIContext();

  const [meetings, setMeetings] = useState<MeetingItem[]>(() =>
    loadPersistedMeetings(),
  );
  const [viewMode, setViewMode] = useState<CalendarViewMode>("week");
  const [colorFilter, setColorFilter] = useState<MeetingColor | "all">("all");
  const [providerFilter, setProviderFilter] = useState<VideoProvider | "all">("all");
  const [mobileSidePanelOpen, setMobileSidePanelOpen] = useState(false);

  const [selectedDateStr, setSelectedDateStr] = useState<string>(DEFAULT_TODAY_STR);
  const [weekStartStr, setWeekStartStr] = useState<string>(() =>
    getWeekStart(DEFAULT_TODAY_STR),
  );
  const [miniCalMonth, setMiniCalMonth] = useState<{ year: number; month: number }>(() => {
    const d = parseDateStr(DEFAULT_TODAY_STR);
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<string>(DEFAULT_TODAY_STR);
  const [draftStartMinutes, setDraftStartMinutes] = useState<number>(10 * 60);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(meetings));
    } catch {
      // Ignore storage quota errors
    }
  }, [meetings]);

  const selectedMeeting = useMemo(
    () => meetings.find((item) => item.id === selectedMeetingId) ?? null,
    [meetings, selectedMeetingId],
  );

  const filteredMeetings = useMemo(() => {
    const query = appSearchQuery.trim().toLowerCase();
    return meetings.filter((item) => {
      if (colorFilter !== "all" && item.color !== colorFilter) return false;
      if (providerFilter !== "all" && item.videoProvider !== providerFilter) {
        return false;
      }
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        (item.company?.toLowerCase().includes(query) ?? false) ||
        item.attendees.some((person) => person.name.toLowerCase().includes(query))
      );
    });
  }, [meetings, appSearchQuery, colorFilter, providerFilter]);

  const upNextMeetings = useMemo(() => {
    return [...filteredMeetings]
      .filter((item) => {
        if (item.date > DEFAULT_TODAY_STR) return true;
        if (item.date === DEFAULT_TODAY_STR) {
          return item.startMinutes >= CURRENT_TIME_MINUTES;
        }
        return false;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return a.startMinutes - b.startMinutes;
      });
  }, [filteredMeetings]);

  const toolbarTitle = useMemo(() => {
    if (viewMode === "day") {
      return formatFullDate(selectedDateStr);
    }
    if (viewMode === "month") {
      return formatMonthTitle(miniCalMonth.year, miniCalMonth.month);
    }
    return formatWeekRangeTitle(weekStartStr);
  }, [viewMode, selectedDateStr, miniCalMonth, weekStartStr]);

  const syncDateSelection = useCallback((dateStr: string) => {
    setSelectedDateStr(dateStr);
    setWeekStartStr(getWeekStart(dateStr));
    const parsed = parseDateStr(dateStr);
    setMiniCalMonth({ year: parsed.getFullYear(), month: parsed.getMonth() });
  }, []);

  const handleToday = useCallback(() => {
    syncDateSelection(DEFAULT_TODAY_STR);
  }, [syncDateSelection]);

  const handlePrev = () => {
    if (viewMode === "day") {
      syncDateSelection(addDays(selectedDateStr, -1));
      return;
    }
    if (viewMode === "month") {
      const next = addMonths(miniCalMonth.year, miniCalMonth.month, -1);
      setMiniCalMonth(next);
      return;
    }
    const prevWeekStart = addDays(weekStartStr, -7);
    setWeekStartStr(prevWeekStart);
    const parsed = parseDateStr(prevWeekStart);
    setMiniCalMonth({ year: parsed.getFullYear(), month: parsed.getMonth() });
  };

  const handleNext = () => {
    if (viewMode === "day") {
      syncDateSelection(addDays(selectedDateStr, 1));
      return;
    }
    if (viewMode === "month") {
      const next = addMonths(miniCalMonth.year, miniCalMonth.month, 1);
      setMiniCalMonth(next);
      return;
    }
    const nextWeekStart = addDays(weekStartStr, 7);
    setWeekStartStr(nextWeekStart);
    const parsed = parseDateStr(nextWeekStart);
    setMiniCalMonth({ year: parsed.getFullYear(), month: parsed.getMonth() });
  };

  const handleOpenNewMeeting = useCallback(
    (dateStr = selectedDateStr, startMins = 10 * 60) => {
      setDraftDate(dateStr);
      setDraftStartMinutes(startMins);
      setModalOpen(true);
    },
    [selectedDateStr],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (modalOpen || selectedMeetingId) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "t") {
        event.preventDefault();
        handleToday();
      } else if (key === "d") {
        event.preventDefault();
        setViewMode("day");
      } else if (key === "w") {
        event.preventDefault();
        setViewMode("week");
      } else if (key === "m") {
        event.preventDefault();
        setViewMode("month");
      } else if (key === "n") {
        event.preventDefault();
        handleOpenNewMeeting();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, selectedMeetingId, handleToday, handleOpenNewMeeting]);

  const handleSaveNewMeeting = (saved: MeetingItem) => {
    setMeetings((prev) => [...prev, saved]);
    syncDateSelection(saved.date);
  };

  const handleUpdateMeeting = (updated: MeetingItem) => {
    setMeetings((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
    syncDateSelection(updated.date);
  };

  const handleDeleteMeeting = (meetingId: string) => {
    setMeetings((prev) => prev.filter((item) => item.id !== meetingId));
    if (selectedMeetingId === meetingId) {
      setSelectedMeetingId(null);
    }
  };

  const handleResetDefaults = () => {
    setMeetings(INITIAL_MEETINGS);
    setColorFilter("all");
    setProviderFilter("all");
    syncDateSelection(DEFAULT_TODAY_STR);
  };

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
      <MeetingsToolbar
        title={toolbarTitle}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        colorFilter={colorFilter}
        onColorFilterChange={setColorFilter}
        providerFilter={providerFilter}
        onProviderFilterChange={setProviderFilter}
        onResetDefaults={handleResetDefaults}
        onToggleMobileSidePanel={() => setMobileSidePanelOpen(true)}
        onToday={handleToday}
        onPrev={handlePrev}
        onNext={handleNext}
        onNewMeeting={() => handleOpenNewMeeting()}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {viewMode === "day" ? (
            <DayCalendarGrid
              dateStr={selectedDateStr}
              meetings={filteredMeetings}
              onSelectMeeting={(meeting) => setSelectedMeetingId(meeting.id)}
              onCreateAtSlot={(dateStr, startMins) =>
                handleOpenNewMeeting(dateStr, startMins)
              }
            />
          ) : viewMode === "week" ? (
            <WeekCalendarGrid
              weekStartStr={weekStartStr}
              selectedDateStr={selectedDateStr}
              meetings={filteredMeetings}
              onSelectDate={syncDateSelection}
              onSelectMeeting={(meeting) => setSelectedMeetingId(meeting.id)}
              onCreateAtSlot={(dateStr, startMins) =>
                handleOpenNewMeeting(dateStr, startMins)
              }
            />
          ) : (
            <MonthCalendarGrid
              year={miniCalMonth.year}
              monthIndex={miniCalMonth.month}
              selectedDateStr={selectedDateStr}
              meetings={filteredMeetings}
              onSelectDate={syncDateSelection}
              onSelectMeeting={(meeting) => setSelectedMeetingId(meeting.id)}
              onCreateAtDate={(dateStr) => handleOpenNewMeeting(dateStr, 10 * 60)}
            />
          )}
        </div>

        <aside
          aria-label="Calendar overview and upcoming meetings"
          className="hidden w-[272px] shrink-0 flex-col overflow-hidden border-l border-border-subtle bg-white lg:flex"
        >
          <MiniCalendar
            year={miniCalMonth.year}
            monthIndex={miniCalMonth.month}
            selectedDateStr={selectedDateStr}
            weekStartStr={weekStartStr}
            meetings={filteredMeetings}
            onPrevMonth={() =>
              setMiniCalMonth((prev) => addMonths(prev.year, prev.month, -1))
            }
            onNextMonth={() =>
              setMiniCalMonth((prev) => addMonths(prev.year, prev.month, 1))
            }
            onSelectDate={syncDateSelection}
          />

          <UpNextList
            meetings={upNextMeetings}
            onSelectMeeting={(meeting) => setSelectedMeetingId(meeting.id)}
          />
        </aside>
      </div>

      {mobileSidePanelOpen ? (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/20 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Upcoming meetings"
          onClick={() => setMobileSidePanelOpen(false)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-[290px] max-w-full flex-col border-l border-border-default bg-white shadow-xl"
          >
            <div className="flex h-11 shrink-0 items-center justify-between border-b border-border-subtle px-4">
              <span className="text-[13px] font-semibold text-text-primary">
                Overview
              </span>
              <button
                type="button"
                onClick={() => setMobileSidePanelOpen(false)}
                aria-label="Close panel"
                className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <MiniCalendar
              year={miniCalMonth.year}
              monthIndex={miniCalMonth.month}
              selectedDateStr={selectedDateStr}
              weekStartStr={weekStartStr}
              meetings={filteredMeetings}
              onPrevMonth={() =>
                setMiniCalMonth((prev) => addMonths(prev.year, prev.month, -1))
              }
              onNextMonth={() =>
                setMiniCalMonth((prev) => addMonths(prev.year, prev.month, 1))
              }
              onSelectDate={(dateStr) => {
                syncDateSelection(dateStr);
                setMobileSidePanelOpen(false);
              }}
            />
            <UpNextList
              meetings={upNextMeetings}
              onSelectMeeting={(meeting) => {
                setMobileSidePanelOpen(false);
                setSelectedMeetingId(meeting.id);
              }}
            />
          </div>
        </div>
      ) : null}

      <NewMeetingModal
        open={modalOpen}
        initialDate={draftDate}
        initialStartMinutes={draftStartMinutes}
        existingMeetings={meetings}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveNewMeeting}
      />

      <MeetingDetailDrawer
        meeting={selectedMeeting}
        existingMeetings={meetings}
        onClose={() => setSelectedMeetingId(null)}
        onUpdate={handleUpdateMeeting}
        onDelete={handleDeleteMeeting}
      />
    </div>
  );
}
