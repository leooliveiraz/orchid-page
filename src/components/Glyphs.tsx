import type { ReactNode } from "react";

type GlyphProps = { className?: string };

function Glyph({
  className = "h-4 w-4",
  children,
}: GlyphProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Glyph>
  );
}

export function ArrowDown(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </Glyph>
  );
}

export function ArrowUp(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </Glyph>
  );
}

export function Check(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M5 13l4 4L19 7" />
    </Glyph>
  );
}

export function Copy(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </Glyph>
  );
}

export function External(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </Glyph>
  );
}

export function Menu(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Glyph>
  );
}

export function Close(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Glyph>
  );
}

export function ChevronLeft(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M15 6l-6 6 6 6" />
    </Glyph>
  );
}

export function ChevronRight(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M9 6l6 6-6 6" />
    </Glyph>
  );
}

export function Mail(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Glyph>
  );
}

export function GraphGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="5" cy="6" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="8" r="2.5" />
      <path d="M5 8.5v7M19 10.5c0 4-4 3-7.5 5.5" />
    </Glyph>
  );
}

export function RebaseGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M8 5h12M8 12h12M8 19h8" />
      <circle cx="4" cy="5" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="19" r="1" />
      <path d="M19 15l3 3-3 3" />
    </Glyph>
  );
}

export function CherryGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <path d="M6 8.5v7M15.5 12H11M13 9l-3 3 3 3" />
    </Glyph>
  );
}

export function ConflictGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="3" y="4" width="7" height="16" rx="1" />
      <rect x="14" y="4" width="7" height="16" rx="1" />
      <path d="M12 3v18" />
    </Glyph>
  );
}

export function DiffGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M7 4v16M4 17l3 3 3-3" />
      <path d="M17 20V4M14 7l3-3 3 3" />
    </Glyph>
  );
}

export function RepoGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="M3 11h18" />
    </Glyph>
  );
}

export function ServerGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="3" y="4" width="18" height="7" rx="1.5" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </Glyph>
  );
}

export function CodeGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
    </Glyph>
  );
}

export function HeartGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 20s-7-4.4-9.1-8.5A5 5 0 0 1 12 6.2 5 5 0 0 1 21.1 11.5C19 15.6 12 20 12 20z" />
    </Glyph>
  );
}

export function XSocialGlyph({ className = "h-4 w-4" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h7l4.8 6.4L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z" />
    </svg>
  );
}

export function LinuxGlyph({ className = "h-6 w-6" }: GlyphProps) {
  return (
    <Glyph className={className}>
      <path d="M12 3c-2 0-3 1.6-3 4v2.2c-1.5 1.4-3.5 4.6-3.5 7.3 0 2.6 2.4 4.5 6.5 4.5s6.5-1.9 6.5-4.5c0-2.7-2-5.9-3.5-7.3V7c0-2.4-1-4-3-4z" />
      <path d="M10 8.5h.01M14 8.5h.01M10.5 11.5c.9.7 2.1.7 3 0" />
    </Glyph>
  );
}
