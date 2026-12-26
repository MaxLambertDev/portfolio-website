import { Explorer, Scan } from "./CaseTools";

function Icon({ type }: { type: string }) {
  switch (type) {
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

export function MapView() {
  return (
    <Explorer kind="product">
      <svg
        viewBox="0 0 400 96"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="white"
        aria-hidden="true"
      >
        <path d="M50 48H350" stroke="var(--orange)" />
        {["app", "web", "lock", "card"].map((type, i) => (
          <g
            key={type}
            className={"part" + i}
            transform={"translate(" + (50 + i * 100) + " 48)"}
          >
            <Icon type={type} />
          </g>
        ))}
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
        <use href="#building" stroke="#242421" fill="white" />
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
