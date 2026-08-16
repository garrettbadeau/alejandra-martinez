import type { ReactNode } from "react";

export type IconName = "scholar" | "linkedin" | "orcid" | "email";

function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

function EmailIcon() {
  return (
    <IconSvg>
      <path d="M3.75 5.5h16.5v13H3.75z" />
      <path d="m4.5 6.25 7.5 6.25 7.5-6.25" />
    </IconSvg>
  );
}

function OrcidIcon() {
  return (
    <IconSvg>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9 9v6" />
      <path d="M13 9h1.25a3 3 0 0 1 0 6H13z" />
    </IconSvg>
  );
}

function LinkedinIcon() {
  return (
    <IconSvg>
      <path d="M6.25 10v8" />
      <path d="M6.25 6.5v.1" />
      <path d="M11 18v-8" />
      <path d="M11 13.35c0-2.05 1.25-3.35 3.05-3.35 1.65 0 2.7 1.05 2.7 3.15V18" />
    </IconSvg>
  );
}

function ScholarIcon() {
  return (
    <IconSvg>
      <path d="m3 9 9-4 9 4-9 4z" />
      <path d="M7 11v4.5c1.35 1 3.05 1.5 5 1.5s3.65-.5 5-1.5V11" />
      <path d="M20 9v5" />
    </IconSvg>
  );
}

export function Icon({ name }: { name: IconName }) {
  switch (name) {
    case "email":
      return <EmailIcon />;
    case "orcid":
      return <OrcidIcon />;
    case "linkedin":
      return <LinkedinIcon />;
    case "scholar":
    default:
      return <ScholarIcon />;
  }
}
