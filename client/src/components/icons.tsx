import type { ReactNode } from "react";

const fill = (d: string) => <path className="jl-fill" d={d} />;
const line = (d: string) => <path className="jl-line" d={d} />;
const move = (kind: string, children: ReactNode) => <g className={`jl-m jl-m-${kind}`}>{children}</g>;

const ICONS = {
  copy: (
    <>
      {fill("M8 8h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z")}
      {line("M16 8V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1")}
      {move("pop", line("M8 8h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z"))}
    </>
  ),
  download: (
    <>
      {fill("M5 15h14v2a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z")}
      {line("M5 15v2a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-2")}
      {move("down", line("M12 4v10M8 10.5l4 4 4-4"))}
    </>
  ),
  mail: (
    <>
      {fill("M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z")}
      {line("M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z")}
      {move("up", line("M4 8l8 5.5L20 8"))}
    </>
  ),
  sun: (
    <>
      <circle className="jl-fill" cx="12" cy="12" r="4.5" />
      <circle className="jl-line" cx="12" cy="12" r="4.5" />
      {move("spin", line("M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"))}
    </>
  ),
  moon: move(
    "tilt",
    <>
      {fill("M20 14.2A8 8 0 1 1 9.8 4a6.5 6.5 0 0 0 10.2 10.2z")}
      {line("M20 14.2A8 8 0 1 1 9.8 4a6.5 6.5 0 0 0 10.2 10.2z")}
    </>,
  ),
  "arrow-up-right": move("nudge", line("M7 17L17 7M8.5 7H17v8.5")),
  code: (
    <>
      {fill("M7 4h10a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z")}
      {move("pop", line("M9 9l-3 3 3 3M15 9l3 3-3 3M13 7.5l-2 9"))}
    </>
  ),
  play: move(
    "right",
    <>
      {fill("M8 5.8v12.4a1 1 0 0 0 1.5.85l10-6.2a1 1 0 0 0 0-1.7l-10-6.2A1 1 0 0 0 8 5.8z")}
      {line("M8 5.8v12.4a1 1 0 0 0 1.5.85l10-6.2a1 1 0 0 0 0-1.7l-10-6.2A1 1 0 0 0 8 5.8z")}
    </>,
  ),
  send: (
    <>
      {fill("M20.5 3.5l-6.7 17-3.3-7z")}
      {move("nudge", line("M20.5 3.5l-17 6.8 7 3.2zM10.5 13.5l10-10"))}
    </>
  ),
  "git-branch": (
    <>
      <circle className="jl-fill" cx="6" cy="5.5" r="2.5" />
      <circle className="jl-fill" cx="6" cy="18.5" r="2.5" />
      <circle className="jl-fill" cx="18" cy="8.5" r="2.5" />
      <circle className="jl-line" cx="6" cy="5.5" r="2.5" />
      <circle className="jl-line" cx="6" cy="18.5" r="2.5" />
      <circle className="jl-line" cx="18" cy="8.5" r="2.5" />
      {move("up", line("M6 8v8M18 11c0 3.5-2.5 5-6 5.2-2.3.1-4 .5-5.4 1.6"))}
    </>
  ),
  user: (
    <>
      <circle className="jl-fill" cx="12" cy="8" r="4" />
      {fill("M4.5 20c0-4 3.3-6.5 7.5-6.5s7.5 2.5 7.5 6.5z")}
      <circle className="jl-line" cx="12" cy="8" r="4" />
      {move("up", line("M4.5 20c0-4 3.3-6.5 7.5-6.5s7.5 2.5 7.5 6.5"))}
    </>
  ),
  check: (
    <>
      <circle className="jl-fill" cx="12" cy="12" r="9" />
      {move("pop", line("M7.5 12.5l3 3 6-6.5"))}
    </>
  ),
  "chevron-down": move("down", line("M6 9.5l6 6 6-6")),
  file: (
    <>
      {fill("M7 3h7l5 5v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z")}
      {line("M7 3h7l5 5v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z")}
      {move("up", line("M14 3v5h5M8.5 13h7M8.5 17h4"))}
    </>
  ),
  bolt: move(
    "tilt",
    <>
      {fill("M13.5 3L5 13.5h6l-1 7.5 8.5-10.5h-6z")}
      {line("M13.5 3L5 13.5h6l-1 7.5 8.5-10.5h-6z")}
    </>,
  ),
  close: move("spin", line("M6 6l12 12M18 6L6 18")),
  "arrow-left": move("left", line("M19 12H5M11 6l-6 6 6 6")),
  "arrow-right": move("right", line("M5 12h14M13 6l6 6-6 6")),
} as const;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={["jl-icon", className].filter(Boolean).join(" ")}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}
