import { Check, ChevronDown, ChevronLeft, ChevronRight, Mic, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type {
  MeetingAttendee,
  MeetingColor,
  MeetingItem,
  VideoProvider,
} from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import {
  CUSTOMER_DIRECTORY,
  TEAM_MEMBERS,
  TITLE_PRESETS,
} from "../data/meetingDirectory";
import {
  addMonths,
  DEFAULT_TODAY_STR,
  formatMinutesToTime,
  formatMonthTitle,
  formatTimeRange,
  getMonthCalendarCells,
  parseDateStr,
} from "../dateUtils";
import { CompanyEmblemDot } from "./CompanyEmblemDot";
import { MEETING_COLOR_STYLES, VIDEO_PROVIDER_META } from "./meetingStyles";
import { VideoProviderIcon } from "./VideoProviderIcon";

interface NewMeetingModalProps {
  open: boolean;
  initialDate: string;
  initialStartMinutes: number;
  existingMeetings: MeetingItem[];
  onClose: () => void;
  onSave: (meeting: MeetingItem) => void;
}

const LENGTH_OPTIONS = [15, 30, 45, 60];
const START_TIME_SLOTS = Array.from({ length: 16 }, (_, idx) => 8 * 60 + idx * 30); // 8:00 AM – 3:30 PM
const MINI_WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const SHORT_MONTHS_UPPER = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];
const FULL_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const COLOR_OPTIONS: Array<{ value: MeetingColor; label: string; dotClass: string }> = [
  { value: "blue", label: "Blue", dotClass: "bg-[#2563eb]" },
  { value: "emerald", label: "Green", dotClass: "bg-[#10b981]" },
  { value: "purple", label: "Purple", dotClass: "bg-[#8b5cf6]" },
];

const VIDEO_PROVIDERS: VideoProvider[] = ["google-meet", "zoom", "teams"];

function formatPreviewDateLine(
  dateStr: string,
  startMinutes: number,
  endMinutes: number,
): string {
  const d = parseDateStr(dateStr);
  return `${SHORT_DAYS[d.getDay()]}, ${SHORT_MONTHS[d.getMonth()]} ${d.getDate()} · ${formatTimeRange(startMinutes, endMinutes)}`;
}

function formatDayHeaderLine(dateStr: string): string {
  const d = parseDateStr(dateStr);
  return `${FULL_DAYS[d.getDay()]}, ${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`;
}

function WizardBody({
  initialDate,
  initialStartMinutes,
  existingMeetings,
  onClose,
  onSave,
}: Omit<NewMeetingModalProps, "open">) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [title, setTitle] = useState("");
  const [customerId, setCustomerId] = useState<string>("");
  const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);

  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [selectedTeamIds, setSelectedTeamIds] = useState<string[]>(["team-jane"]);

  const [dateStr, setDateStr] = useState(initialDate);
  const [miniMonth, setMiniMonth] = useState(() => {
    const d = parseDateStr(initialDate);
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [duration, setDuration] = useState(30);
  const [startMinutes, setStartMinutes] = useState(initialStartMinutes);

  const [videoProvider, setVideoProvider] = useState<VideoProvider>("google-meet");
  const [color, setColor] = useState<MeetingColor>("emerald");
  const [agenda, setAgenda] = useState("");

  const selectedCustomer = useMemo(
    () => CUSTOMER_DIRECTORY.find((c) => c.id === customerId) ?? null,
    [customerId],
  );

  const handleSelectCustomer = (nextCustomerId: string) => {
    setCustomerId(nextCustomerId);
    setCustomerDropdownOpen(false);
    const customer = CUSTOMER_DIRECTORY.find((c) => c.id === nextCustomerId);
    setSelectedContactIds(customer?.contacts.map((c) => c.id) ?? []);
  };

  const selectedAttendees = useMemo<MeetingAttendee[]>(() => {
    const customerPeople =
      selectedCustomer?.contacts.filter((c) => selectedContactIds.includes(c.id)) ?? [];
    const teamPeople = TEAM_MEMBERS.filter((t) => selectedTeamIds.includes(t.id));
    return [...customerPeople, ...teamPeople];
  }, [selectedCustomer, selectedContactIds, selectedTeamIds]);

  const meetingsOnDate = useMemo(
    () =>
      existingMeetings
        .filter((m) => m.date === dateStr)
        .sort((a, b) => a.startMinutes - b.startMinutes),
    [existingMeetings, dateStr],
  );

  const isSlotBusy = (slotStart: number) => {
    const slotEnd = slotStart + duration;
    return meetingsOnDate.some(
      (m) => slotStart < m.endMinutes && slotEnd > m.startMinutes,
    );
  };

  const miniCells = useMemo(
    () => getMonthCalendarCells(miniMonth.year, miniMonth.month),
    [miniMonth],
  );

  const canContinueStep1 = title.trim().length > 0 && Boolean(selectedCustomer);
  const canContinueStep2 = selectedAttendees.length > 0;
  const canContinueStep3 = !isSlotBusy(startMinutes);

  const handleFinish = () => {
    const trimmedTitle = title.trim() || "Untitled meeting";
    const slug = trimmedTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const prefix = VIDEO_PROVIDER_META[videoProvider].domainPrefix;
    const linkSuffix =
      videoProvider === "zoom"
        ? String(Math.floor(1000000000 + Math.random() * 8999999999))
        : slug || "meeting-room";

    onSave({
      id: `mtg-${Date.now()}`,
      title: trimmedTitle,
      date: dateStr,
      startMinutes,
      endMinutes: startMinutes + duration,
      color,
      company: selectedCustomer?.name,
      companyEmblem: selectedCustomer?.emblem,
      videoProvider,
      meetingLink: `${prefix}${linkSuffix}`,
      attendees: selectedAttendees,
      agenda: agenda.trim() || undefined,
      notesList: [],
    });
    onClose();
  };

  const parsedDate = parseDateStr(dateStr);
  const previewMonthLabel = SHORT_MONTHS_UPPER[parsedDate.getMonth()];
  const previewDayNum = parsedDate.getDate();

  const toggleContact = (id: string) => {
    setSelectedContactIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleTeamMember = (id: string) => {
    setSelectedTeamIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="grid h-[540px] max-h-[88vh] w-full grid-cols-1 overflow-hidden rounded-md border border-border-default bg-white shadow-xl md:grid-cols-[375px_1fr]">
      {/* Left live preview pane */}
      <div
        className="relative hidden flex-col items-center justify-center overflow-hidden border-r border-border-subtle bg-[#fbfbfd] p-6 md:flex"
        style={{
          backgroundImage: "radial-gradient(#e5e5ea 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl",
            step === 1 ? "bg-emerald-200/45" : "bg-violet-200/45",
          )}
        />

        {step === 1 ? (
          <div className="relative z-10 w-full max-w-[270px] space-y-2.5">
            <div className="flex items-center gap-3.5 rounded-md border border-border-default bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
              <div className="flex h-12 w-11 shrink-0 flex-col overflow-hidden rounded-md border border-border-default bg-white text-center">
                <span className="bg-[#ef4444] py-0.5 text-[9px] font-bold tracking-wider text-white">
                  {previewMonthLabel}
                </span>
                <span className="flex flex-1 items-center justify-center text-[17px] font-bold text-text-primary">
                  {previewDayNum}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-text-muted">Invitation</p>
                <p className="truncate text-[13.5px] font-semibold text-text-primary">
                  {title.trim() || "Untitled meeting"}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-text-secondary">
                  {formatPreviewDateLine(dateStr, startMinutes, startMinutes + duration)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-md border border-border-default bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
              {selectedCustomer ? (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-bg-app">
                  <CompanyEmblemDot emblem={selectedCustomer.emblem} />
                </span>
              ) : (
                <span className="h-8 w-8 shrink-0 rounded-md border border-dashed border-border-strong bg-bg-app" />
              )}
              <div className="min-w-0">
                <p className="text-[11px] text-text-muted">With</p>
                <p className="truncate text-[13px] font-medium text-text-primary">
                  {selectedCustomer?.name ?? "Choose a customer"}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="relative z-10 flex h-64 w-64 items-center justify-center">
            <div className="h-52 w-52 rounded-full border border-dashed border-border-strong/70" />
            <div className="absolute h-14 w-14 rounded-xl bg-[linear-gradient(135deg,#6366f1,#38bdf8_45%,#f472b6_80%,#fef08a)] shadow-md ring-4 ring-white" />

            {selectedAttendees.slice(0, 6).map((person, index, list) => {
              const angle = (-Math.PI / 2) + (index * (2 * Math.PI)) / Math.max(2, list.length);
              const radius = 104;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const shortName = person.id === "team-jane" ? "You" : person.name.split(" ")[0];
              return (
                <div
                  key={person.id}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className="absolute flex flex-col items-center gap-1"
                >
                  <span
                    className={`h-8 w-8 rounded-full shadow-sm ring-2 ring-white ${person.swatch}`}
                  />
                  <span className="rounded bg-white/95 px-1.5 py-0.5 text-[10.5px] font-medium text-text-secondary shadow-xs">
                    {shortName}
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}

        {step === 3 ? (
          <div className="relative z-10 w-full max-w-[300px] overflow-hidden rounded-md border border-border-default bg-white shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between border-b border-border-subtle px-3.5 py-2.5">
              <span className="text-[12.5px] font-semibold text-text-primary">
                {formatDayHeaderLine(dateStr)}
              </span>
              <span className="text-[11px] text-text-muted">
                {meetingsOnDate.length} booked
              </span>
            </div>

            <div className="relative h-[308px] px-3 py-2">
              {Array.from({ length: 11 }, (_, idx) => 8 + idx).map((hr) => (
                <div key={hr} className="flex h-[28px] items-start gap-2">
                  <span className="w-9 shrink-0 -translate-y-1 text-right text-[9.5px] text-text-muted">
                    {hr > 12 ? `${hr - 12} PM` : hr === 12 ? "12 PM" : `${hr} AM`}
                  </span>
                  <div className="h-full flex-1 border-t border-border-subtle/70" />
                </div>
              ))}

              {/* Existing booked meetings */}
              {meetingsOnDate.map((mtg) => {
                const top = ((mtg.startMinutes - 8 * 60) / 60) * 28 + 8;
                const height = Math.max(18, ((mtg.endMinutes - mtg.startMinutes) / 60) * 28);
                return (
                  <div
                    key={mtg.id}
                    style={{ top: `${top}px`, height: `${height}px` }}
                    className="absolute right-3 left-14 flex items-center truncate rounded bg-bg-subtle px-2 text-[10.5px] text-text-secondary"
                  >
                    <span className="truncate">{mtg.title}</span>
                  </div>
                );
              })}

              {/* Proposed new meeting slot */}
              {(() => {
                const top = ((startMinutes - 8 * 60) / 60) * 28 + 8;
                const height = Math.max(20, (duration / 60) * 28);
                const colorStyle = MEETING_COLOR_STYLES[color];
                return (
                  <div
                    style={{ top: `${top}px`, height: `${height}px` }}
                    className={cn(
                      "absolute right-3 left-14 z-10 flex items-center rounded border-l-2 px-2 text-[10.5px] font-medium text-text-primary shadow-xs",
                      colorStyle.eventBg,
                      colorStyle.borderLeft,
                    )}
                  >
                    <span className="truncate">{title.trim() || "New meeting"}</span>
                  </div>
                );
              })()}
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="relative z-10 w-full max-w-[305px] rounded-md border border-border-default bg-white p-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <VideoProviderIcon provider={videoProvider} className="h-5 w-5" />
                <span className="text-[12.5px] font-semibold text-text-primary">
                  {VIDEO_PROVIDER_META[videoProvider].label}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Ready
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(selectedAttendees.slice(0, 2).length > 0
                ? selectedAttendees.slice(0, 2)
                : [TEAM_MEMBERS[0]]
              ).map((person) => (
                <div
                  key={person.id}
                  className="flex h-24 flex-col justify-between rounded-md border border-border-subtle bg-bg-app p-2.5"
                >
                  <div className="flex flex-1 items-center justify-center">
                    <span
                      className={`h-10 w-10 rounded-full ring-2 ring-white ${person.swatch}`}
                    />
                  </div>
                  <div className="flex items-center gap-1 text-[10.5px] text-text-secondary">
                    <Mic className="h-3 w-3 text-text-muted" />
                    <span className="truncate">{person.name.split(" ")[0]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-md border border-border-subtle bg-bg-app px-2.5 py-2 text-[11px] text-text-secondary">
              <span className="truncate font-medium text-text-primary">
                {title.trim() || "Untitled meeting"}
              </span>
              <span className="shrink-0 text-text-muted">{duration}m</span>
            </div>
          </div>
        ) : null}
      </div>

      {/* Right form pane */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
        {/* Progress header */}
        <div className="flex shrink-0 items-center gap-3 px-6 pt-4 pb-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : prev))}
              aria-label="Previous step"
              className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : null}

          <div className="grid flex-1 grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((index) => (
              <span
                key={index}
                className={cn(
                  "h-[3px] rounded-full transition-colors",
                  index <= step ? "bg-[#2563eb]" : "bg-border-default",
                )}
              />
            ))}
          </div>

          <span className="shrink-0 text-[12px] font-medium text-text-muted">
            {step}/4
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step body */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-7 pt-3 pb-4">
          {step === 1 ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-[17px] font-semibold text-text-primary">
                  Schedule a meeting
                </h2>
                <p className="mt-0.5 text-[12.5px] text-text-muted">
                  What it&apos;s about and which customer it&apos;s with.
                </p>
              </div>

              <div>
                <label
                  htmlFor="wizard-meeting-title"
                  className="mb-1.5 block text-[12.5px] font-medium text-text-primary"
                >
                  Title
                </label>
                <input
                  id="wizard-meeting-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Contract extension meeting"
                  autoFocus
                  className="h-9 w-full rounded-md border border-border-default bg-white px-3 text-[13px] text-text-primary placeholder:text-text-placeholder focus:border-[#2563eb] focus:outline-none"
                />
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TITLE_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTitle(preset)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[11.5px] transition-colors",
                        title === preset
                          ? "border-[#2563eb] bg-[#ebf3ff] font-medium text-[#1e40af]"
                          : "border-border-default bg-white text-text-secondary hover:bg-bg-subtle hover:text-text-primary",
                      )}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <span className="mb-1.5 block text-[12.5px] font-medium text-text-primary">
                  Customer
                </span>
                <button
                  type="button"
                  onClick={() => setCustomerDropdownOpen((prev) => !prev)}
                  className="flex h-9 w-full items-center justify-between rounded-md border border-border-default bg-white px-3 text-[13px] transition-colors hover:border-border-strong"
                >
                  {selectedCustomer ? (
                    <span className="flex items-center gap-2 text-text-primary">
                      <CompanyEmblemDot emblem={selectedCustomer.emblem} />
                      <span>{selectedCustomer.name}</span>
                    </span>
                  ) : (
                    <span className="text-text-muted">Choose a customer</span>
                  )}
                  <ChevronDown className="h-4 w-4 text-text-muted" />
                </button>

                {customerDropdownOpen ? (
                  <div className="no-scrollbar absolute top-[62px] right-0 left-0 z-30 max-h-48 overflow-y-auto rounded-md border border-border-default bg-white p-1 shadow-lg">
                    {CUSTOMER_DIRECTORY.map((cust) => (
                      <button
                        key={cust.id}
                        type="button"
                        onClick={() => handleSelectCustomer(cust.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[12.5px] transition-colors hover:bg-bg-subtle",
                          customerId === cust.id && "bg-bg-subtle font-medium",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <CompanyEmblemDot emblem={cust.emblem} />
                          <span>{cust.name}</span>
                        </span>
                        {customerId === cust.id ? (
                          <Check className="h-3.5 w-3.5 text-[#2563eb]" />
                        ) : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-[17px] font-semibold text-text-primary">
                  Who&apos;s joining?
                </h2>
                <p className="mt-0.5 text-[12.5px] text-text-muted">
                  Pick people from the customer and from your team.
                </p>
              </div>

              {selectedCustomer ? (
                <div>
                  <p className="mb-2 text-[12px] font-medium text-text-muted">
                    From {selectedCustomer.name}
                  </p>
                  <div className="space-y-2">
                    {selectedCustomer.contacts.map((contact) => {
                      const checked = selectedContactIds.includes(contact.id);
                      return (
                        <button
                          key={contact.id}
                          type="button"
                          onClick={() => toggleContact(contact.id)}
                          className="flex w-full items-center justify-between rounded-md border border-border-default bg-white px-3 py-2.5 text-left transition-colors hover:border-border-strong"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`h-7 w-7 shrink-0 rounded-full ${contact.swatch}`}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-text-primary">
                                {contact.name}
                              </p>
                              <p className="truncate text-[11.5px] text-text-muted">
                                {contact.subtitle}
                                {contact.email ? ` · ${contact.email}` : ""}
                              </p>
                            </div>
                          </div>
                          <span
                            className={cn(
                              "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                              checked
                                ? "border-[#2563eb] bg-[#2563eb] text-white"
                                : "border-border-strong bg-white",
                            )}
                          >
                            {checked ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <div>
                <p className="mb-2 text-[12px] font-medium text-text-muted">
                  From your team
                </p>
                <div className="flex flex-wrap gap-2">
                  {TEAM_MEMBERS.map((member) => {
                    const active = selectedTeamIds.includes(member.id);
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => toggleTeamMember(member.id)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-1.5 text-[12.5px] font-medium transition-colors",
                          active
                            ? "border-[#2563eb] bg-[#2563eb] text-white"
                            : "border-border-default bg-white text-text-primary hover:bg-bg-subtle",
                        )}
                      >
                        <span
                          className={`h-5 w-5 shrink-0 rounded-full ring-1 ring-white/40 ${member.swatch}`}
                        />
                        <span>{member.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-3">
              <div>
                <h2 className="text-[17px] font-semibold text-text-primary">When?</h2>
                <p className="mt-0.5 text-[12.5px] text-text-muted">
                  Choose a day and a time. Busy times are greyed out.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-[195px_1fr]">
                {/* Mini calendar */}
                <div className="rounded-md border border-border-default bg-bg-app/60 p-2.5">
                  <div className="mb-2 flex items-center justify-between px-0.5">
                    <span className="text-[12px] font-semibold text-text-primary">
                      {formatMonthTitle(miniMonth.year, miniMonth.month)}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setMiniMonth((p) => addMonths(p.year, p.month, -1))
                        }
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-border-default bg-white text-text-muted hover:text-text-primary"
                      >
                        <ChevronLeft className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMiniMonth((p) => addMonths(p.year, p.month, 1))
                        }
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-border-default bg-white text-text-muted hover:text-text-primary"
                      >
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="mb-1 grid grid-cols-7 border-b border-border-subtle pb-1 text-center">
                    {MINI_WEEKDAYS.map((d, i) => (
                      <span
                        key={`${d}-${i}`}
                        className="text-[10px] font-medium text-text-muted"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-y-0.5">
                    {miniCells.map((cell) => {
                      const isSelected = cell.dateStr === dateStr;
                      const isToday = cell.dateStr === DEFAULT_TODAY_STR;
                      return (
                        <button
                          key={cell.dateStr}
                          type="button"
                          onClick={() => setDateStr(cell.dateStr)}
                          className="flex h-[25px] items-center justify-center tabular-nums"
                        >
                          <span
                            className={cn(
                              "inline-flex h-[23px] w-[24px] items-center justify-center rounded-md text-[11px]",
                              isSelected
                                ? "bg-[#2563eb] font-semibold text-white"
                                : isToday
                                  ? "bg-rose-50 font-semibold text-[#ef4444] ring-1 ring-[#ef4444]/30 hover:bg-rose-100/80"
                                  : cell.inCurrentMonth
                                    ? "font-medium text-text-primary hover:bg-white"
                                    : "text-text-placeholder hover:bg-white/70",
                            )}
                          >
                            {cell.dayNumber}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Length + Start time */}
                <div className="space-y-3">
                  <div>
                    <span className="mb-1.5 block text-[12px] font-medium text-text-muted">
                      Length
                    </span>
                    <div className="grid grid-cols-4 rounded-md border border-border-default bg-bg-app p-0.5">
                      {LENGTH_OPTIONS.map((len) => (
                        <button
                          key={len}
                          type="button"
                          onClick={() => setDuration(len)}
                          className={cn(
                            "h-7 rounded-[4px] text-[12px] font-medium transition-colors",
                            duration === len
                              ? "bg-white text-text-primary shadow-xs"
                              : "text-text-secondary hover:text-text-primary",
                          )}
                        >
                          {len}m
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-[12px] font-medium text-text-muted">
                      Start time
                    </span>
                    <div className="no-scrollbar grid max-h-[210px] grid-cols-2 gap-1.5 overflow-y-auto pr-0.5">
                      {START_TIME_SLOTS.map((mins) => {
                        const busy = isSlotBusy(mins);
                        const selected = startMinutes === mins;
                        return (
                          <button
                            key={mins}
                            type="button"
                            disabled={busy}
                            onClick={() => setStartMinutes(mins)}
                            className={cn(
                              "h-8 rounded-md border text-[12px] font-medium transition-colors",
                              busy
                                ? "border-border-subtle bg-bg-subtle text-text-placeholder line-through"
                                : selected
                                  ? "border-[#2563eb] bg-[#2563eb] text-white"
                                  : "border-border-default bg-white text-text-primary hover:border-border-strong hover:bg-bg-app",
                            )}
                          >
                            {formatMinutesToTime(mins)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-[17px] font-semibold text-text-primary">
                  Video and meeting details
                </h2>
                <p className="mt-0.5 text-[12.5px] text-text-muted">
                  Where the call happens, category label, and agenda.
                </p>
              </div>

              <div>
                <span className="mb-2 block text-[12px] font-medium text-text-muted">
                  Video
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {VIDEO_PROVIDERS.map((provider) => {
                    const active = videoProvider === provider;
                    return (
                      <button
                        key={provider}
                        type="button"
                        onClick={() => setVideoProvider(provider)}
                        className={cn(
                          "flex flex-col items-start gap-2 rounded-md border p-3 text-left transition-colors",
                          active
                            ? "border-text-primary bg-white ring-1 ring-text-primary/15"
                            : "border-border-default bg-white hover:border-border-strong",
                        )}
                      >
                        <VideoProviderIcon provider={provider} className="h-6 w-6" />
                        <div>
                          <p className="text-[12.5px] font-medium text-text-primary">
                            {VIDEO_PROVIDER_META[provider].label}
                          </p>
                          <p className="text-[11px] text-text-muted">Connected</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-2 block text-[12px] font-medium text-text-muted">
                  Calendar color
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {COLOR_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setColor(opt.value)}
                      className={cn(
                        "flex h-8 items-center justify-center gap-2 rounded-md border text-[12.5px] font-medium transition-colors",
                        color === opt.value
                          ? "border-text-primary bg-bg-subtle text-text-primary"
                          : "border-border-default bg-white text-text-secondary hover:bg-bg-app",
                      )}
                    >
                      <span className={cn("h-2 w-2 rounded-full", opt.dotClass)} />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wizard-agenda"
                  className="mb-1.5 block text-[12px] font-medium text-text-muted"
                >
                  Agenda
                </label>
                <textarea
                  id="wizard-agenda"
                  rows={3}
                  value={agenda}
                  onChange={(e) => setAgenda(e.target.value)}
                  placeholder="Usage trends, goals for next quarter, and open support tickets."
                  className="w-full rounded-md border border-border-default bg-white px-3 py-2 text-[12.5px] text-text-primary placeholder:text-text-placeholder focus:border-[#2563eb] focus:outline-none"
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* Bottom CTA */}
        <div className="shrink-0 px-7 pt-2 pb-5">
          {step < 4 ? (
            <button
              type="button"
              disabled={
                (step === 1 && !canContinueStep1) ||
                (step === 2 && !canContinueStep2) ||
                (step === 3 && !canContinueStep3)
              }
              onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4)}
              className="flex h-9 w-full items-center justify-center rounded-md bg-[#2563eb] text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8] disabled:bg-[#a5c0f8] disabled:text-white"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="flex h-9 w-full items-center justify-center rounded-md bg-[#2563eb] text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Schedule meeting
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function NewMeetingModal({
  open,
  initialDate,
  initialStartMinutes,
  existingMeetings,
  onClose,
  onSave,
}: NewMeetingModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Schedule a meeting"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[840px]"
        onClick={(event) => event.stopPropagation()}
      >
        <WizardBody
          key={`${initialDate}-${initialStartMinutes}`}
          initialDate={initialDate}
          initialStartMinutes={initialStartMinutes}
          existingMeetings={existingMeetings}
          onClose={onClose}
          onSave={onSave}
        />
      </div>
    </div>
  );
}
