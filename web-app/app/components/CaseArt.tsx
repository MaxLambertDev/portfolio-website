import { Explorer, Scan } from "./CaseTools";

function Icon({ type }: { type: string }) {
  switch (type) {
    case "server":
      return (
        <g transform="scale(.24)">
          {[46, -1, -48].map((y) => (
            <use key={y} y={y} href="#unit" />
          ))}
        </g>
      );
    case "ai":
      return (
        <>
          <rect x="-34" y="-19" width="68" height="38" rx="4" />
          <path d="M-29 20v5h40v-5M-37 -21v48" />
          {[-15, 15].map((x) => (
            <g key={x} transform={"translate(" + x + " 0)"}>
              <circle r="12" />
              <path d="M-10 0h20M0 -10v20M-7 -7 7 7M7 -7 -7 7" />
            </g>
          ))}
        </>
      );
    case "chip":
      return (
        <>
          <path
            strokeWidth="7"
            strokeDasharray="2 5"
            d="M-21 -25h42M-21 25h42M-25 -21v42M25 -21v42"
          />
          <rect x="-21" y="-21" width="42" height="42" rx="3" />
          <rect x="-13" y="-13" width="26" height="26" fill="url(#lid)" />
        </>
      );
    case "switch":
      return (
        <>
          <path d="M-37 -4 -23 -18H23L37 -4V15H-37Z M-37 -4H37" />
          <path d="M-31 6h62" strokeWidth="8" strokeDasharray="6 3" />
        </>
      );
    case "app":
      return (
        <>
          <rect x="-17" y="-28" width="34" height="56" rx="6" />
          <path d="M-6 -23H6M-6 22H6M-10 8V-8H10V8Z" />
          <circle r="4" />
        </>
      );
    case "web":
      return (
        <>
          <rect x="-33" y="-22" width="66" height="44" rx="4" />
          <path d="M-33 -12H33M-28 -17h3m3 0h3m3 0h3M-8 0l-6 5 6 5m16 0 6-5-6-5M3 -4 -3 13" />
        </>
      );
    case "lock":
      return (
        <>
          <path d="M-13 0V-12A13 13 0 0 1 13 -12V0" />
          <rect x="-20" y="-6" width="40" height="30" rx="4" />
          <circle r="3" cy="7" />
          <path d="M0 10v6" />
        </>
      );
    default:
      return (
        <>
          <rect x="-32" y="-20" width="64" height="40" rx="4" />
          <path d="M-32 -10H32" strokeWidth="6" />
          <path d="M-23 10h16m6 0h6" />
        </>
      );
  }
}
export function MapView({ product = false }: { product?: boolean }) {
  const icons = product
    ? ["app", "web", "lock", "card"]
    : ["server", "ai", "chip", "switch"];
  return (
    <Explorer kind={product ? "product" : "enterprise"}>
      <svg
        viewBox="0 0 300 246"
        aria-hidden="true"
        fill="white"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        {icons.map((icon, i) => {
          const x = i % 2 ? 235 : 65,
            y = i < 2 ? 51 : 195;
          return (
            <g key={icon} className={"endpoint part" + i}>
              <path className="wire" d={`M150 123 H${x}V${y}`} fill="none" />
              <g transform={`translate(${x} ${y})`}>
                <rect
                  x="-54"
                  y="-43"
                  width="108"
                  height="86"
                  rx="6"
                  className="plate"
                />
                <Icon type={icon} />
                <text stroke="none" x="30" y="37" fontSize="13" fill="#4b4b4b">
                  0{i + 1}
                </text>
              </g>
            </g>
          );
        })}
        <path
          fill="url(#glass)"
          d="M150 100 180 116V130L150 146 120 130V116Z"
        />
        <path
          fill="#ff853e"
          stroke="white"
          d="M150 100 180 116 150 132 120 116Z"
        />
      </svg>
    </Explorer>
  );
}

export function ImageStudy() {
  return (
    <Scan>
      <svg aria-hidden="true" viewBox="0 0 480 208" strokeLinejoin="round">
        <defs>
          <pattern
            id="mesh"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 16 16 0H0V16H16"
              fill="none"
              stroke="#ff9954"
              strokeWidth=".7"
            />
          </pattern>
          <g id="building" strokeWidth="1.6">
            <path d="M46 156V90L113 36 180 90V156Z" />
            <path d="M113 36H255L324 90H180Z" />
            <path d="M180 90H324V156H180Z" />
            <path d="M75 156V98H151V156Z M75 110H151M75 122H151M75 134H151M75 146H151" />
            <path d="M272 168V82L329 26 386 82V168Z" />
            <path d="M329 26H377L434 82H386Z M386 82H434V168H386Z" />
            <path d="M309 168V101H348V168Z M204 108H250V138H204Z M227 108V138M204 123H250" />
            <circle cx="329" cy="71" r="12" />
          </g>
        </defs>
        <path d="M16 168H462M30 177H445" stroke="#cecac5" />
        <use href="#building" stroke="#797e83" fill="url(#lid)" />
        <g className="scanned">
          <use href="#building" stroke="#cb4900" fill="white" />
          <use href="#building" stroke="#cb4900" fill="url(#mesh)" />
          {[
            [46, 90],
            [113, 36],
            [180, 90],
            [272, 168],
            [329, 26],
            [386, 82],
            [434, 168],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#ff5c00" />
          ))}
        </g>
      </svg>
    </Scan>
  );
}
