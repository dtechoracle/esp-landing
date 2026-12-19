export default function SvgDefs() {
  return (
    <>
      {/* Inline icon sprite (keeps HTTP requests down) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path
              d="M20 6 9 17l-5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="i-grid" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </g>
          </symbol>
          <symbol id="i-spark" viewBox="0 0 24 24">
            <path
              d="M12 3l1.9 5.6L19.5 10.5 13.9 12.4 12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"
              fill="currentColor"
            />
          </symbol>
          <symbol id="i-cube" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <path d="M3.3 7 12 12l8.7-5M12 22V12" />
            </g>
          </symbol>
          <symbol id="i-chat" viewBox="0 0 24 24">
            <path
              d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="i-move" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
            </g>
          </symbol>
          <symbol id="i-box" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </g>
          </symbol>
          <symbol id="i-team" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </g>
          </symbol>
          <symbol id="i-layers" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 2 10 5-10 5L2 7z" />
              <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
            </g>
          </symbol>
          <symbol id="i-pin" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
              <circle cx="12" cy="10" r="3" />
            </g>
          </symbol>
          <symbol id="i-hash" viewBox="0 0 24 24">
            <path
              d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </symbol>
          <symbol id="i-link" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </g>
          </symbol>
          <symbol id="i-search" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </g>
          </symbol>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </symbol>
          <symbol id="i-arrow" viewBox="0 0 24 24">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="i-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </symbol>
        </defs>
      </svg>

      {/* 10-seater round table symbol matching the editor's small-scale rendering */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="a-round10" viewBox="0 0 100 100">
            <circle vectorEffect="non-scaling-stroke" cx="50" cy="50" r="27" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(0 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(36 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(72 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(108 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(144 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(180 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(216 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(252 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(288 50 50)" />
            <rect vectorEffect="non-scaling-stroke" x="43" y="7" width="14" height="10" rx="2.6" transform="rotate(324 50 50)" />
          </symbol>
          <pattern id="p-grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M12 0H0V12" fill="none" stroke="#0056a91c" strokeWidth="1" />
          </pattern>
          <pattern id="p-grid-lg" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="url(#p-grid)" />
            <path d="M60 0H0V60" fill="none" stroke="#0056a930" strokeWidth="1" />
          </pattern>
          <pattern id="p-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M0 0V8" stroke="#02193826" strokeWidth="2" />
          </pattern>
        </defs>
      </svg>
    </>
  );
}
