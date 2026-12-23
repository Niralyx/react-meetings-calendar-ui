import type { CompanyEmblem, MeetingAttendee } from "../../../types/meetings.types";

export interface CustomerDirectoryItem {
  id: string;
  name: string;
  emblem: CompanyEmblem;
  contacts: MeetingAttendee[];
}

export const TEAM_MEMBERS: MeetingAttendee[] = [
  {
    id: "team-jane",
    name: "Jane Moore",
    subtitle: "Your team",
    email: "jane@locally.inc",
    isTeam: true,
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#fde68a,#f59e0b_65%,#fb7185)]",
  },
  {
    id: "team-veronica",
    name: "Veronica Han",
    subtitle: "Your team",
    email: "veronica@locally.inc",
    isTeam: true,
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#fecdd3,#fb7185_65%,#f59e0b)]",
  },
  {
    id: "team-john",
    name: "John Harry",
    subtitle: "Your team",
    email: "john@locally.inc",
    isTeam: true,
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#bae6fd,#60a5fa_65%,#c4b5fd)]",
  },
  {
    id: "team-lily",
    name: "Lily Sinh Katty",
    subtitle: "Your team",
    email: "lily@locally.inc",
    isTeam: true,
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#a7f3d0,#38bdf8_65%,#a78bfa)]",
  },
];

export const CUSTOMER_DIRECTORY: CustomerDirectoryItem[] = [
  {
    id: "cust-quantum",
    name: "Quantum Innovations",
    emblem: "quantum",
    contacts: [
      {
        id: "c-quantum-1",
        name: "Lily Sinh Katty",
        subtitle: "Founder & CEO · Quantum Innovations",
        email: "lily@quantuminnovations.io",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#a7f3d0,#38bdf8_65%,#a78bfa)]",
      },
      {
        id: "c-quantum-2",
        name: "Claire Bennett",
        subtitle: "VP of Operations · Quantum Innovations",
        email: "claire@quantuminnovations.io",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#ddd6fe,#8b5cf6_65%,#ec4899)]",
      },
    ],
  },
  {
    id: "cust-global-dynamics",
    name: "Global Dynamics Corp",
    emblem: "global-dynamics",
    contacts: [
      {
        id: "c-gd-1",
        name: "James Karen Baker",
        subtitle: "Founder & CEO · Global Dynamics Corp",
        email: "james.baker@dynamicscorp.com",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#38bdf8,#8b5cf6_55%,#f43f5e)]",
      },
    ],
  },
  {
    id: "cust-pinnacle",
    name: "Pinnacle Software",
    emblem: "pinnacle",
    contacts: [
      {
        id: "c-pinnacle-1",
        name: "Noah Brooks",
        subtitle: "Head of Procurement · Pinnacle Software",
        email: "noah@pinnaclesoft.com",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#a7f3d0,#10b981_65%,#0ea5e9)]",
      },
    ],
  },
  {
    id: "cust-dynamo",
    name: "Dynamo Systems",
    emblem: "dynamo",
    contacts: [
      {
        id: "c-dynamo-1",
        name: "Owen Reed",
        subtitle: "Platform Lead · Dynamo Systems",
        email: "owen@dynamosys.io",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#fde68a,#f59e0b_65%,#ef4444)]",
      },
    ],
  },
  {
    id: "cust-vistula",
    name: "Vistula Software",
    emblem: "vistula",
    contacts: [
      {
        id: "c-vistula-1",
        name: "Marek Kowalski",
        subtitle: "CISO · Vistula Software",
        email: "marek@vistula.dev",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#fbcfe8,#ec4899_65%,#8b5cf6)]",
      },
    ],
  },
  {
    id: "cust-acme",
    name: "Acme Corp",
    emblem: "acme",
    contacts: [
      {
        id: "c-acme-1",
        name: "David Park",
        subtitle: "Director of IT · Acme Corp",
        email: "david.park@acmecorp.com",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#bae6fd,#0284c7_65%,#6366f1)]",
      },
    ],
  },
  {
    id: "cust-northwind",
    name: "Northwind Labs",
    emblem: "northwind",
    contacts: [
      {
        id: "c-northwind-1",
        name: "Priya Nair",
        subtitle: "Engineering Manager · Northwind Labs",
        email: "priya@northwindlabs.ai",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#c7d2fe,#4f46e5_65%,#06b6d4)]",
      },
    ],
  },
  {
    id: "cust-vertex",
    name: "Vertex Digital",
    emblem: "vertex",
    contacts: [
      {
        id: "c-vertex-1",
        name: "Sophia Martinez",
        subtitle: "Growth Lead · Vertex Digital",
        email: "sophia@vertexdigital.co",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#fecdd3,#f43f5e_65%,#fb923c)]",
      },
    ],
  },
  {
    id: "cust-horizon",
    name: "Horizon Media",
    emblem: "horizon",
    contacts: [
      {
        id: "c-horizon-1",
        name: "Rachel Diaz",
        subtitle: "VP Finance · Horizon Media",
        email: "rachel@horizonmedia.com",
        swatch: "bg-[radial-gradient(circle_at_35%_30%,#fed7aa,#ea580c_65%,#eab308)]",
      },
    ],
  },
];

export const TITLE_PRESETS = [
  "Contract extension meeting",
  "Quarterly business review",
  "Renewal check-in",
  "Product demo",
  "Onboarding kickoff",
];
