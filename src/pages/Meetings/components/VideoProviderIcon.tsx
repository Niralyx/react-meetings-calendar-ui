import type { VideoProvider } from "../../../types/meetings.types";

export function VideoProviderIcon({
  provider,
  className = "h-5 w-5",
}: {
  provider: VideoProvider;
  className?: string;
}) {
  if (provider === "zoom") {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#2d8cff] text-white ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
          <rect x="3" y="6" width="9" height="8" rx="2" />
          <path d="M13 8.4l3.5-2.1A.7.7 0 0117.5 7v6a.7.7 0 01-1 .6L13 11.6V8.4z" />
        </svg>
      </span>
    );
  }

  if (provider === "teams") {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#eef0ff] text-[#4f52b2] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
          <circle cx="13.5" cy="6.2" r="2" opacity="0.75" />
          <path d="M11.5 9.2h4.2c.7 0 1.3.6 1.3 1.3v3a2.2 2.2 0 01-2.2 2.2h-.3" opacity="0.75" />
          <rect x="3" y="6.5" width="8.5" height="8.5" rx="1.5" />
          <path d="M5.4 9.1h3.7v1H7.8v3.3H6.7v-3.3H5.4v-1z" fill="#fff" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#f4f7f5] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
        <path fill="#00832d" d="M3 7.5A1.5 1.5 0 014.5 6H11v4H3V7.5z" />
        <path fill="#0066da" d="M3 10h8v4H4.5A1.5 1.5 0 013 12.5V10z" />
        <path fill="#ffba00" d="M11 6h2v4h-2z" />
        <path fill="#00ac47" d="M13 8.2l3.3-2.1A.8.8 0 0117.5 6.8v6.4a.8.8 0 01-1.2.7L13 11.8V8.2z" />
      </svg>
    </span>
  );
}
