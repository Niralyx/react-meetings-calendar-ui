export type MeetingColor = "emerald" | "blue" | "purple";

export type CalendarViewMode = "day" | "week" | "month";

export type VideoProvider = "google-meet" | "zoom" | "teams";

export type CompanyEmblem =
  | "quantum"
  | "pinnacle"
  | "dynamo"
  | "vistula"
  | "acme"
  | "northwind"
  | "vertex"
  | "horizon"
  | "global-dynamics";

export interface MeetingAttendee {
  id: string;
  name: string;
  subtitle: string;
  email?: string;
  isTeam?: boolean;
  swatch: string;
}

export interface MeetingNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface MeetingItem {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startMinutes: number; // minutes from 00:00
  endMinutes: number;
  color: MeetingColor;
  company?: string;
  companyEmblem?: CompanyEmblem;
  videoProvider: VideoProvider;
  meetingLink: string;
  attendees: MeetingAttendee[];
  agenda?: string;
  notesList?: MeetingNote[];
}
