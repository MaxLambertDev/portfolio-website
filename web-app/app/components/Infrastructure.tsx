import { Machine } from "./Motion";
export const mark =
  "M0 32 10 2H18L21 17 30 2H38L42 32H33L31 16 22 32H16L13 16 9 32Z";
export function Mark() {
  return (
    <svg width="40" height="34" viewBox="0 0 42 34" aria-hidden="true">
      <path fill="#ff5c00" d={mark} />
    </svg>
  );
}
const routes = [
  "102 219 102 176 13 131",
  "558 219 558 181 648 136",
  "127 435 53 398 3 423",
  "533 435 608 398 663 426",
  "330 463 251 503 251 557",
  "330 463 411 503 411 557",
  "53 194 3 219",
  "609 194 662 221",
];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export default function Infrastructure() {
  return (
    <Machine>
      <svg viewBox="0 0 660 550" aria-hidden="true" className="network">
        <defs>
          <pattern
            id="grid"
            width="76"
            height="38"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0 76 38 M0 38 76 0"
              stroke="#d6dadf"
              fill="none"
              strokeWidth=".8"
            />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".45" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="edges">
            <ellipse cx="330" cy="289" rx="365" ry="279" fill="url(#fade)" />
          </mask>
          <linearGradient id="lid" x2=".9" y2=".45">
            <stop stopColor="#e5e8eb" />
            <stop offset=".58" stopColor="white" />
            <stop offset="1" stopColor="#f3f4f5" />
          </linearGradient>
          {Object.entries({
            metal: [
              "#afb5bd",
              "#fafafa",
              "#d9dde1",
              "white",
              "#b9bec4",
              "#e2e5e8",
              "#aab0b8",
            ],
            glass: [
              "#ff5100",
              "#ff8e34",
              "#ff6000",
              "#ffc27b",
              "#ff7a00",
              "#ff4800",
              "#ffac4c",
            ],
          }).map(([id, colors]) => (
            <linearGradient id={id} key={id}>
              {colors.map((c, i) => (
                <stop
                  key={i}
                  offset={[0, 0.05, 0.47, 0.5, 0.54, 0.95, 1][i]}
                  stopColor={c}
                />
              ))}
            </linearGradient>
          ))}
          <filter id="blur" x="-60%" y="-100%" width="220%" height="300%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <path
            id="top"
            d="M-152 -5 -11 -76Q0 -81 11 -76L152 -5Q162 0 152 5L11 76Q0 81 -11 76L-152 5Q-162 0 -152 -5"
          />
          <path
            id="face"
            d="M-157 0V32Q-157 36 -151 39L-10 110Q0 115 10 110L151 39Q157 36 157 32V0Z"
          />
          <g id="unit" stroke="#a4abb3" strokeWidth=".85">
            <use href="#face" fill="url(#metal)" />
            <use href="#top" fill="url(#lid)" />
            <use
              href="#top"
              transform="scale(.92)"
              fill="none"
              stroke="#d2d6da"
            />
            <g transform="translate(-143 17) skewY(26.6)" stroke="none">
              <path
                d="M1 7H82"
                stroke="#626971"
                strokeWidth="14"
                strokeDasharray="2 2.4"
              />
              {range(4).map((i) => (
                <circle
                  key={i}
                  cx={100 + i * 7}
                  cy="7"
                  r="2.4"
                  fill={i === 3 ? "#737981" : "#ff5c00"}
                />
              ))}
            </g>
            <g transform="translate(16 80) skewY(-26.6)">
              {range(8).map((i) => (
                <g key={i} transform={`translate(${i * 16} 0)`}>
                  <rect width="13" height="13" rx="1" fill="#737980" />
                  <rect
                    x="2"
                    y="2"
                    width="9"
                    height="7"
                    fill="#292c32"
                    stroke="none"
                  />
                  <path d="M3 11h4" stroke={i % 3 ? "#ddd" : "#ff7a29"} />
                </g>
              ))}
            </g>
          </g>
          <g id="node">
            <use
              href="#top"
              transform="translate(0 35)"
              fill="#727882"
              opacity=".32"
              filter="url(#blur)"
            />
            <use href="#face" fill="url(#metal)" stroke="#9da4aa" />
            <use href="#top" fill="url(#lid)" stroke="#bbc0c7" />
            <use
              href="#top"
              transform="scale(.59)"
              fill="#ffede0"
              stroke="#ff894c"
            />
            <use href="#top" transform="scale(.27)" fill="#ff5c00" />
          </g>
        </defs>
        <g mask="url(#edges)">
          <rect width="660" height="550" fill="url(#grid)" />
          {routes.map((end, i) => {
            const d = "M330 333 " + end;
            return (
              <g key={d} fill="none">
                <path d={d} stroke="#ff6409" strokeWidth="2" />
                <path
                  d={d}
                  stroke="white"
                  strokeDasharray="10 390"
                  strokeWidth="3"
                  className="flow"
                  style={{ animationDelay: -i * 0.31 + "s" }}
                />
                <path
                  d={d}
                  transform="translate(0 7)"
                  stroke="#ff965e"
                  strokeWidth=".85"
                />
              </g>
            );
          })}
        </g>
        {[
          [102, 219],
          [558, 219],
          [127, 435],
          [533, 435],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 0V-108" stroke="#ff792e" strokeDasharray="3 4" />
            <circle cy="-108" r="4" fill="#ff5c00" />
            <use href="#node" transform="translate(0 -18) scale(.26 .48)" />
          </g>
        ))}
        {[
          [191, 95],
          [469, 95],
          [54, 317],
          [606, 317],
          [330, 505],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            stroke="#8e9298"
            d="M-5 0H5M0 -5V5"
          />
        ))}
        <g transform="translate(330 0)">
          <use
            href="#top"
            y="369"
            fill="#505761"
            opacity=".34"
            filter="url(#blur)"
          />
          <path
            stroke="#adb0b7"
            strokeDasharray="4 5"
            d="M-153 112V351M153 112V351M0 25V449"
          />
          {[318, 253, 189, 121].map((y, i) => (
            <g key={i} transform={`translate(0 ${y})`}>
              <g className={"layer l" + i}>
                {i === 2 ? (
                  <g>
                    <use href="#top" y="32" fill="orange" filter="url(#blur)" />
                    <use href="#face" fill="url(#glass)" />
                    <use href="#top" fill="#ff933c" stroke="#ff5c00" />
                    <use
                      href="#top"
                      y="28"
                      stroke="#ffdc93"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d={range(49)
                        .map(
                          (j) =>
                            "M" +
                            (j - 24) * 6 +
                            " " +
                            (77 - Math.abs(j - 24) * 3) +
                            "v32",
                        )
                        .join("")}
                      stroke="#ffedbe"
                      opacity=".48"
                    />
                  </g>
                ) : (
                  <use href="#unit" />
                )}
                {i === 3 && (
                  <path
                    transform="matrix(1.32 .66 -1.32 .66 -5 -25)"
                    d={mark}
                    fill="#ff5c00"
                  />
                )}
              </g>
            </g>
          ))}
        </g>
      </svg>
    </Machine>
  );
}
