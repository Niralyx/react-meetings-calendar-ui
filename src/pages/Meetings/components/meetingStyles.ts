import type {
  CompanyEmblem,
  MeetingColor,
  VideoProvider,
} from "../../../types/meetings.types";

export const VIDEO_PROVIDER_META: Record<
  VideoProvider,
  { label: string; domainPrefix: string }
> = {
  "google-meet": {
    label: "Google Meet",
    domainPrefix: "meet.google.com/",
  },
  zoom: {
    label: "Zoom",
    domainPrefix: "zoom.us/j/",
  },
  teams: {
    label: "Microsoft Teams",
    domainPrefix: "teams.microsoft.com/l/meetup-join/",
  },
};

export const MEETING_COLOR_STYLES: Record<
  MeetingColor,
  {
    eventBg: string;
    eventHoverBg: string;
    borderLeft: string;
    barBg: string;
    dotBg: string;
    pillText: string;
  }
> = {
  emerald: {
    eventBg: "bg-[#eaf8f0]",
    eventHoverBg: "hover:bg-[#ddf3e7]",
    borderLeft: "border-l-[#10b981]",
    barBg: "bg-[#10b981]",
    dotBg: "bg-[#10b981]",
    pillText: "text-[#065f46]",
  },
  blue: {
    eventBg: "bg-[#ebf3ff]",
    eventHoverBg: "hover:bg-[#deebff]",
    borderLeft: "border-l-[#2563eb]",
    barBg: "bg-[#2563eb]",
    dotBg: "bg-[#2563eb]",
    pillText: "text-[#1e40af]",
  },
  purple: {
    eventBg: "bg-[#f3effe]",
    eventHoverBg: "hover:bg-[#eae2fd]",
    borderLeft: "border-l-[#8b5cf6]",
    barBg: "bg-[#8b5cf6]",
    dotBg: "bg-[#8b5cf6]",
    pillText: "text-[#5b21b6]",
  },
};

export const COMPANY_EMBLEM_CLASSES: Record<CompanyEmblem, string> = {
  quantum: "bg-[radial-gradient(circle_at_35%_30%,#ddd6fe,#6366f1_65%,#ec4899)]",
  pinnacle: "bg-[radial-gradient(circle_at_35%_30%,#a7f3d0,#10b981_65%,#0ea5e9)]",
  dynamo: "bg-[radial-gradient(circle_at_35%_30%,#fde68a,#f59e0b_65%,#ef4444)]",
  vistula: "bg-[radial-gradient(circle_at_35%_30%,#fbcfe8,#ec4899_65%,#8b5cf6)]",
  acme: "bg-[radial-gradient(circle_at_35%_30%,#bae6fd,#0284c7_65%,#6366f1)]",
  northwind: "bg-[radial-gradient(circle_at_35%_30%,#c7d2fe,#4f46e5_65%,#06b6d4)]",
  vertex: "bg-[radial-gradient(circle_at_35%_30%,#fecdd3,#f43f5e_65%,#fb923c)]",
  horizon: "bg-[radial-gradient(circle_at_35%_30%,#fed7aa,#ea580c_65%,#eab308)]",
  "global-dynamics": "bg-[radial-gradient(circle_at_35%_30%,#38bdf8,#8b5cf6_60%,#f43f5e)]",
};
