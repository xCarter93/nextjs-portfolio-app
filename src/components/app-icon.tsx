import type { ReactNode } from "react";
import type { AppId } from "./apps";

const INK = "var(--icon-ink)";
const MARK = "#f6b91a";
const BLUE = "#2f6bff";
const PAPER = "var(--icon-paper)";
const STEEL = "#b9c2cf";

const drawings: Record<AppId | "home", ReactNode> = {
  home: (
    <>
      <path d="M17 38h14l2 5H15z" fill={STEEL} />
      <rect x="4" y="7" width="40" height="31" rx="3" fill={INK} />
      <rect x="8" y="11" width="32" height="21" fill={MARK} />
      <path d="M8 28c6-14 10 4 16-6s9-8 16-4v14H8z" fill="#d99a00" />
    </>
  ),
  about: (
    <>
      <rect x="5" y="6" width="38" height="36" rx="3" fill={INK} />
      <path d="M5 14h11v28H8a3 3 0 01-3-3z" fill="#3c4250" />
      <path
        d="M27 21l-6 6 6 6M32 21l6 6-6 6"
        fill="none"
        stroke={MARK}
        strokeWidth="3.5"
        strokeLinecap="square"
      />
    </>
  ),
  work: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="3" fill={PAPER} />
      <path d="M4 11a3 3 0 013-3h34a3 3 0 013 3v4H4z" fill={INK} />
      <rect x="8" y="20" width="17" height="6" fill={BLUE} />
      <rect x="22" y="29" width="18" height="6" fill={MARK} />
      <path d="M29 15v25" stroke="#d3382b" strokeWidth="2" />
    </>
  ),
  projects: (
    <>
      <path d="M4 12a3 3 0 013-3h11l4 5h19a3 3 0 013 3v4H4z" fill="#1d4fd0" />
      <rect x="9" y="14" width="30" height="16" fill={PAPER} />
      <path d="M4 20h40v17a3 3 0 01-3 3H7a3 3 0 01-3-3z" fill={BLUE} />
    </>
  ),
  stats: (
    <>
      <rect x="5" y="6" width="38" height="36" rx="3" fill={PAPER} />
      <path d="M11 36V25h5v11zM19 36V17h5v19zM27 36V22h5v14z" fill={BLUE} />
      <path d="M35 36V12h4v24z" fill={MARK} />
    </>
  ),
  git: (
    <>
      <rect x="4" y="7" width="40" height="34" rx="3" fill={INK} />
      <path
        d="M11 17l7 6-7 6"
        fill="none"
        stroke={PAPER}
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      <path d="M22 30h13" stroke={MARK} strokeWidth="3.5" />
    </>
  ),
  guestbook: (
    <>
      <path d="M9 5h28a3 3 0 013 3v32a3 3 0 01-3 3H9z" fill="#d3382b" />
      <path d="M9 5h5v38H9z" fill="#96211a" />
      <path d="M19 14h16v9H19z" fill={PAPER} />
      <path d="M22 18.5h10" stroke={INK} strokeWidth="2" />
    </>
  ),
  contact: (
    <>
      <rect x="4" y="10" width="40" height="29" rx="3" fill={PAPER} />
      <path d="M5 11l19 16 19-16" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M5 38l13-14M43 38L30 24" stroke={STEEL} strokeWidth="2.5" />
    </>
  ),
};

export function AppIcon({ id }: { id: AppId | "home" }) {
  return (
    <svg viewBox="0 0 48 48" className="app-icon" aria-hidden="true">
      {drawings[id]}
    </svg>
  );
}
