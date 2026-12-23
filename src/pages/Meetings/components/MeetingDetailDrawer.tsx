import {
  Check,
  Clock,
  Copy,
  PanelRight,
  Pencil,
  Plus,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import type {
  MeetingColor,
  MeetingItem,
  MeetingNote,
  VideoProvider,
} from "../../../types/meetings.types";
import { cn } from "../../../utils/helpers";
import { TEAM_MEMBERS } from "../data/meetingDirectory";
import { formatFullDate, formatMinutesToTime, formatTimeRange } from "../dateUtils";
import { CompanyEmblemDot } from "./CompanyEmblemDot";
import { MEETING_COLOR_STYLES, VIDEO_PROVIDER_META } from "./meetingStyles";
import { VideoProviderIcon } from "./VideoProviderIcon";

interface MeetingDetailDrawerProps {
  meeting: MeetingItem | null;
  existingMeetings: MeetingItem[];
  onClose: () => void;
  onUpdate: (updated: MeetingItem) => void;
  onDelete: (meetingId: string) => void;
}

const TIME_SLOTS = Array.from({ length: 21 }, (_, idx) => 8 * 60 + idx * 30);
const DURATION_OPTIONS = [15, 30, 45, 60, 90];
const PROVIDERS: VideoProvider[] = ["google-meet", "zoom", "teams"];
const COLORS: MeetingColor[] = ["blue", "emerald", "purple"];

function DrawerBody({
  meeting,
  existingMeetings,
  onClose,
  onUpdate,
  onDelete,
}: {
  meeting: MeetingItem;
  existingMeetings: MeetingItem[];
  onClose: () => void;
  onUpdate: (updated: MeetingItem) => void;
  onDelete: (meetingId: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [joinedNotice, setJoinedNotice] = useState(false);
  const [isEditingSchedule, setIsEditingSchedule] = useState(false);
  const [editTitle, setEditTitle] = useState(meeting.title);
  const [editDate, setEditDate] = useState(meeting.date);
  const [editStart, setEditStart] = useState(meeting.startMinutes);
  const [editDuration, setEditDuration] = useState(
    Math.max(15, meeting.endMinutes - meeting.startMinutes),
  );
  const [editColor, setEditColor] = useState<MeetingColor>(meeting.color);
  const [editProvider, setEditProvider] = useState<VideoProvider>(meeting.videoProvider);

  const [addingNote, setAddingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [editingAgenda, setEditingAgenda] = useState(false);
  const [agendaDraft, setAgendaDraft] = useState(meeting.agenda ?? "");
  const [addingAttendee, setAddingAttendee] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const colorStyle = MEETING_COLOR_STYLES[meeting.color];
  const providerMeta = VIDEO_PROVIDER_META[meeting.videoProvider];
  const notes = meeting.notesList ?? [];
  const conflictingMeeting = existingMeetings.find(
    (other) =>
      other.id !== meeting.id &&
      other.date === editDate &&
      editStart < other.endMinutes &&
      editStart + editDuration > other.startMinutes,
  );

  const handleCopyLink = () => {
    void navigator.clipboard?.writeText(`https://${meeting.meetingLink}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleJoin = () => {
    setJoinedNotice(true);
    window.setTimeout(() => setJoinedNotice(false), 2400);
  };

  const handleSaveSchedule = () => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onUpdate({
      ...meeting,
      title: trimmed,
      date: editDate,
      startMinutes: editStart,
      endMinutes: editStart + editDuration,
      color: editColor,
      videoProvider: editProvider,
    });
    setIsEditingSchedule(false);
  };

  const handleAddNote = () => {
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    const newNote: MeetingNote = {
      id: `note-${Date.now()}`,
      text: trimmed,
      createdAt: "Just now",
    };
    onUpdate({
      ...meeting,
      notesList: [...notes, newNote],
    });
    setNoteDraft("");
    setAddingNote(false);
  };

  const handleDeleteNote = (noteId: string) => {
    onUpdate({
      ...meeting,
      notesList: notes.filter((n) => n.id !== noteId),
    });
  };

  const handleSaveAgenda = () => {
    onUpdate({
      ...meeting,
      agenda: agendaDraft.trim() || undefined,
    });
    setEditingAgenda(false);
  };

  const toggleTeamAttendee = (member: (typeof TEAM_MEMBERS)[number]) => {
    const exists = meeting.attendees.some((a) => a.id === member.id);
    const nextAttendees = exists
      ? meeting.attendees.filter((a) => a.id !== member.id)
      : [...meeting.attendees, member];
    if (nextAttendees.length === 0) return;
    onUpdate({
      ...meeting,
      attendees: nextAttendees,
    });
  };

  return (
    <>
      {/* Top drawer bar */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-subtle px-5">
        <div className="flex items-center gap-2 text-[13px] font-medium text-text-primary">
          <Video className="h-4 w-4 text-text-muted stroke-[1.6]" />
          <span>Meeting</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsEditingSchedule((prev) => !prev)}
            title="Edit meeting details"
            aria-label="Edit meeting details"
            className={cn(
              "rounded-md p-1.5 text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary",
              isEditingSchedule && "bg-bg-subtle text-text-primary",
            )}
          >
            <PanelRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close meeting drawer"
            className="rounded-md p-1.5 text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-5">
        {/* Title & schedule */}
        <div>
          {!isEditingSchedule ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={cn("h-2.5 w-2.5 shrink-0 rounded-full", colorStyle.dotBg)}
                  />
                  <h2 className="text-[17px] font-semibold leading-snug text-text-primary">
                    {meeting.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingSchedule(true)}
                  aria-label="Edit meeting title and time"
                  className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-[13px] text-text-secondary">
                <Clock className="h-3.5 w-3.5 shrink-0 text-text-muted" />
                <span>
                  {formatFullDate(meeting.date).replace(/, \d{4}$/, "")} ·{" "}
                  {formatTimeRange(meeting.startMinutes, meeting.endMinutes)}
                </span>
              </div>
            </>
          ) : (
            <div className="space-y-3 rounded-md border border-border-default bg-bg-app p-3">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="h-8 w-full rounded-md border border-border-default bg-white px-2.5 text-[13px] font-medium text-text-primary focus:border-[#2563eb] focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="h-8 rounded-md border border-border-default bg-white px-2 text-[12px] text-text-primary focus:border-[#2563eb] focus:outline-none"
                />
                <select
                  value={editStart}
                  onChange={(e) => setEditStart(Number(e.target.value))}
                  className="h-8 rounded-md border border-border-default bg-white px-2 text-[12px] text-text-primary focus:border-[#2563eb] focus:outline-none"
                >
                  {TIME_SLOTS.map((mins) => (
                    <option key={mins} value={mins}>
                      {formatMinutesToTime(mins)}
                    </option>
                  ))}
                </select>
                <select
                  value={editDuration}
                  onChange={(e) => setEditDuration(Number(e.target.value))}
                  className="h-8 rounded-md border border-border-default bg-white px-2 text-[12px] text-text-primary focus:border-[#2563eb] focus:outline-none"
                >
                  {DURATION_OPTIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}m
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setEditColor(c)}
                      aria-label={`Set ${c} color`}
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border",
                        editColor === c
                          ? "border-text-primary bg-white"
                          : "border-transparent",
                      )}
                    >
                      <span
                        className={cn(
                          "h-3 w-3 rounded-full",
                          MEETING_COLOR_STYLES[c].dotBg,
                        )}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  {PROVIDERS.map((prov) => (
                    <button
                      key={prov}
                      type="button"
                      onClick={() => setEditProvider(prov)}
                      title={VIDEO_PROVIDER_META[prov].label}
                      className={cn(
                        "rounded-md border p-1",
                        editProvider === prov
                          ? "border-text-primary bg-white"
                          : "border-transparent hover:bg-white/60",
                      )}
                    >
                      <VideoProviderIcon provider={prov} className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
              {conflictingMeeting ? (
                <p className="rounded bg-amber-50 px-2.5 py-1.5 text-[11.5px] font-medium text-amber-800">
                  Overlaps with &ldquo;{conflictingMeeting.title}&rdquo; (
                  {formatTimeRange(
                    conflictingMeeting.startMinutes,
                    conflictingMeeting.endMinutes,
                  )}
                  )
                </p>
              ) : null}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingSchedule(false)}
                  className="h-7 rounded-md border border-border-default bg-white px-2.5 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveSchedule}
                  className="h-7 rounded-md bg-[#1a63eb] px-2.5 text-[12px] font-medium text-white hover:bg-[#1552c8]"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Video Join Card */}
        <div className="rounded-md border border-border-default bg-white p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <VideoProviderIcon provider={meeting.videoProvider} className="h-8 w-8" />
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-text-primary">
                  {providerMeta.label}
                </p>
                <p className="truncate text-[12px] text-text-muted">
                  {meeting.meetingLink}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyLink}
                title="Copy meeting link"
                aria-label="Copy meeting link"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handleJoin}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#1a63eb] px-3 text-[13px] font-medium text-white transition-colors hover:bg-[#1552c8]"
              >
                <Video className="h-3.5 w-3.5" />
                <span>Join</span>
              </button>
            </div>
          </div>

          {joinedNotice ? (
            <p className="mt-2 rounded bg-[#ebf3ff] px-2.5 py-1.5 text-[11.5px] font-medium text-[#1e40af]">
              Opening {providerMeta.label} room ({meeting.meetingLink})...
            </p>
          ) : null}
        </div>

        {/* Customer */}
        {meeting.company ? (
          <div>
            <p className="mb-2 text-[12px] font-medium text-text-muted">Customer</p>
            <div className="flex items-center gap-2.5">
              <CompanyEmblemDot emblem={meeting.companyEmblem} />
              <span className="text-[13.5px] font-medium text-text-primary">
                {meeting.company}
              </span>
            </div>
          </div>
        ) : null}

        {/* People */}
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-[12px] font-medium text-text-muted">
              {meeting.attendees.length}{" "}
              {meeting.attendees.length === 1 ? "person" : "people"}
            </p>
            <button
              type="button"
              onClick={() => setAddingAttendee((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{addingAttendee ? "Done" : "Manage"}</span>
            </button>
          </div>

          {addingAttendee ? (
            <div className="mb-3 flex flex-wrap gap-1.5 rounded-md border border-border-subtle bg-bg-app p-2.5">
              {TEAM_MEMBERS.map((member) => {
                const active = meeting.attendees.some((a) => a.id === member.id);
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => toggleTeamAttendee(member)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border py-0.5 pr-2.5 pl-1 text-[11.5px] font-medium transition-colors",
                      active
                        ? "border-[#2563eb] bg-[#2563eb] text-white"
                        : "border-border-default bg-white text-text-primary hover:bg-bg-subtle",
                    )}
                  >
                    <span className={`h-4 w-4 rounded-full ${member.swatch}`} />
                    <span>{member.name}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="space-y-3">
            {meeting.attendees.map((person) => (
              <div key={person.id} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-8 w-8 shrink-0 rounded-full ring-1 ring-black/5 ${person.swatch}`}
                />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-text-primary">
                    {person.name}
                  </p>
                  <p className="truncate text-[12px] text-text-muted">
                    {person.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[12px] font-medium text-text-muted">Notes</p>
            <button
              type="button"
              onClick={() => setAddingNote(true)}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12px] font-medium text-text-primary hover:bg-bg-subtle"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add note</span>
            </button>
          </div>

          {addingNote ? (
            <div className="mb-2.5 space-y-2 rounded-md border border-border-default bg-bg-app p-2.5">
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Write meeting notes or action items..."
                autoFocus
                className="w-full rounded-md border border-border-default bg-white px-2.5 py-2 text-[12.5px] text-text-primary placeholder:text-text-placeholder focus:border-[#2563eb] focus:outline-none"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAddingNote(false);
                    setNoteDraft("");
                  }}
                  className="h-7 rounded-md border border-border-default bg-white px-2.5 text-[12px] text-text-secondary hover:bg-bg-subtle"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddNote}
                  className="h-7 rounded-md bg-[#1a63eb] px-2.5 text-[12px] font-medium text-white hover:bg-[#1552c8]"
                >
                  Save note
                </button>
              </div>
            </div>
          ) : null}

          {notes.length === 0 && !addingNote ? (
            <p className="text-[12.5px] text-text-muted">
              No notes yet. Add notes during or after the meeting.
            </p>
          ) : (
            <div className="space-y-2">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="group flex items-start justify-between gap-2 rounded-md border border-border-subtle bg-bg-app px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-[12.5px] leading-relaxed text-text-primary">
                      {note.text}
                    </p>
                    <p className="mt-0.5 text-[11px] text-text-muted">
                      {note.createdAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(note.id)}
                    aria-label="Delete note"
                    className="rounded p-1 text-text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Agenda */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[12px] font-medium text-text-muted">Agenda</p>
            {!editingAgenda ? (
              <button
                type="button"
                onClick={() => {
                  setAgendaDraft(meeting.agenda ?? "");
                  setEditingAgenda(true);
                }}
                className="text-[12px] font-medium text-text-secondary hover:text-text-primary"
              >
                Edit
              </button>
            ) : null}
          </div>

          {editingAgenda ? (
            <div className="space-y-2">
              <textarea
                rows={3}
                value={agendaDraft}
                onChange={(e) => setAgendaDraft(e.target.value)}
                placeholder="Add agenda topics..."
                autoFocus
                className="w-full rounded-md border border-border-default bg-white px-3 py-2 text-[13px] text-text-primary focus:border-[#2563eb] focus:outline-none"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditingAgenda(false)}
                  className="h-7 rounded-md border border-border-default bg-white px-2.5 text-[12px] text-text-secondary hover:bg-bg-subtle"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAgenda}
                  className="h-7 rounded-md bg-[#1a63eb] px-2.5 text-[12px] font-medium text-white hover:bg-[#1552c8]"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => {
                setAgendaDraft(meeting.agenda ?? "");
                setEditingAgenda(true);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setAgendaDraft(meeting.agenda ?? "");
                  setEditingAgenda(true);
                }
              }}
              className="rounded-md border border-border-default bg-white p-3 text-[13px] leading-relaxed text-text-primary transition-colors hover:border-border-strong"
            >
              {meeting.agenda || (
                <span className="text-text-placeholder">
                  Click to add an agenda for this meeting...
                </span>
              )}
            </div>
          )}
        </div>

        {/* Cancel meeting */}
        <div className="pt-1">
          {!confirmCancel ? (
            <button
              type="button"
              onClick={() => setConfirmCancel(true)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[13px] font-medium text-[#ef4444] transition-colors hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Cancel meeting</span>
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-md border border-rose-200 bg-rose-50 px-3 py-2">
              <span className="text-[12.5px] font-medium text-rose-700">
                Cancel this meeting?
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfirmCancel(false)}
                  className="h-7 rounded-md border border-border-default bg-white px-2.5 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle"
                >
                  Keep
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDelete(meeting.id);
                    onClose();
                  }}
                  className="h-7 rounded-md bg-[#ef4444] px-2.5 text-[12px] font-medium text-white hover:bg-rose-600"
                >
                  Confirm
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export function MeetingDetailDrawer({
  meeting,
  existingMeetings,
  onClose,
  onUpdate,
  onDelete,
}: MeetingDetailDrawerProps) {
  useEffect(() => {
    if (!meeting) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [meeting, onClose]);

  if (!meeting) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/15"
      role="dialog"
      aria-modal="true"
      aria-label={`Meeting details: ${meeting.title}`}
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col border-l border-border-default bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <DrawerBody
          key={meeting.id}
          meeting={meeting}
          existingMeetings={existingMeetings}
          onClose={onClose}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
