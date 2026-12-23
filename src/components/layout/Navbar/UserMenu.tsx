import { HelpCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const COLLABORATORS = [
  {
    name: "Elena Rostova",
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#fde68a,#f59e0b)]",
  },
  {
    name: "Marcus Vance",
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#fecdd3,#fb7185)]",
  },
  {
    name: "Hannah Kim",
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#bae6fd,#38bdf8)]",
  },
  {
    name: "Liam Patel",
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#ddd6fe,#a78bfa)]",
  },
  {
    name: "Sofia Chen",
    swatch: "bg-[radial-gradient(circle_at_35%_30%,#a7f3d0,#34d399)]",
  },
];

export function UserMenu() {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="relative flex items-center gap-2.5">
      <div
        className="hidden items-center -space-x-1.5 sm:flex"
        aria-label="Active workspace members"
      >
        {COLLABORATORS.map((member) => (
          <span
            key={member.name}
            title={member.name}
            aria-label={member.name}
            className={`inline-block h-[18px] w-[18px] rounded-full ring-2 ring-white ${member.swatch}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setHelpOpen((prev) => !prev)}
        aria-label="Help and documentation"
        className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
      >
        <HelpCircle className="h-4 w-4" />
      </button>

      {helpOpen ? (
        <div className="absolute top-9 right-0 z-30 w-56 rounded-md border border-border-default bg-white p-2 shadow-md">
          <p className="px-2 py-1 text-[12px] font-semibold text-text-primary">
            Workspace Support
          </p>
          <p className="px-2 pb-2 text-[12px] text-text-muted">
            Press <kbd className="rounded bg-bg-subtle px-1">⌘ K</kbd> to jump between sections.
          </p>
          <Link
            to="/meetings"
            onClick={() => setHelpOpen(false)}
            className="block rounded-md px-2 py-1.5 text-[12.5px] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
          >
            Meetings Schedule
          </Link>
          <Link
            to="/settings"
            onClick={() => setHelpOpen(false)}
            className="block rounded-md px-2 py-1.5 text-[12.5px] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
          >
            Workspace Settings
          </Link>
        </div>
      ) : null}
    </div>
  );
}
