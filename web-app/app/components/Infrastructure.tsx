export const mark =
  "M0 32 10 2H18L21 17 30 2H38L42 32H33L31 16 22 32H16L13 16 9 32Z";
export function Mark() {
  return (
    <svg width="40" height="34" viewBox="0 0 42 34" aria-hidden="true">
      <path fill="#ff5c00" d={mark} />
    </svg>
  );
}

import { Explorer } from "./CaseTools";
export default function Infrastructure() {
  return (
    <Explorer kind="enterprise">
      <svg
        viewBox="0 0 540 372"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      >
        <defs>
          <pattern
            id="vents"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="currentColor" stroke="none" />
          </pattern>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} className={"part" + i}>
            <g transform={"translate(265 " + (276 - i * 82) + ")"}>
              <g className={"tray tray" + i}>
                <path className="cable" d="M-252 50H-212L-152 17" />
                <path
                  fill="white"
                  d="M-152 0L-28 -29 152 16V46L28 76 -152 31Z"
                />
                <path fill="white" d="M-152 0L28 46 152 16M28 46V76" />
                <g transform="translate(-152 0) skewY(14.35)">
                  <rect
                    x="6"
                    y="5"
                    width="168"
                    height="20"
                    fill="url(#vents)"
                  />
                  {Array.from(
                    { length: i === 3 ? 12 : i === 1 ? 2 : 5 },
                    (_, j) => (
                      <g
                        key={j}
                        transform={
                          "translate(" +
                          (12 + j * (i === 3 ? 12 : i === 1 ? 75 : 30)) +
                          " 8)"
                        }
                      >
                        <rect
                          width={i === 3 ? 9 : i === 1 ? 68 : 23}
                          height="13"
                          fill="white"
                        />
                        <path d="M3 4h3M3 8h3" />
                      </g>
                    ),
                  )}
                </g>
                <g transform="translate(28 46) skewY(-13.6)">
                  <rect
                    x="6"
                    y="5"
                    width="110"
                    height="20"
                    fill="url(#vents)"
                  />
                </g>
                <path d="M-127 0L-28 -23 126 16 28 40Z" strokeWidth=".65" />
                <path className="cable" d="M152 33L196 22V-14L258 -30" />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </Explorer>
  );
}
