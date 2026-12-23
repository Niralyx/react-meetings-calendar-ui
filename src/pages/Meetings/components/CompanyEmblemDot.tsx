import type { CompanyEmblem } from "../../../types/meetings.types";
import { COMPANY_EMBLEM_CLASSES } from "./meetingStyles";

export function CompanyEmblemDot({
  emblem = "quantum",
}: {
  emblem?: CompanyEmblem;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-black/10 ${COMPANY_EMBLEM_CLASSES[emblem]}`}
    />
  );
}
