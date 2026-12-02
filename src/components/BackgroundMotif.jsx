export default function BackgroundMotif() {
  return (
    <svg
      className="bg-motif"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="bg-motif__art">
        <path
          className="bg-motif__route"
          d="M-40 210 C 120 210, 130 120, 260 150 S 330 300, 470 280 S 560 160, 690 200 S 800 330, 960 290 S 1120 190, 1260 240"
        />
        <path
          className="bg-motif__route bg-motif__route--thin"
          d="M-40 330 C 90 330, 150 420, 300 400 S 430 300, 560 350 S 700 470, 860 430 S 1010 350, 1260 400"
        />

        <g className="float float--a">
          <g className="bg-motif__bus" transform="translate(88 96)">
            <rect x="0" y="0" width="72" height="46" rx="10" />
            <rect
              x="8"
              y="8"
              width="20"
              height="14"
              rx="3"
              className="bg-motif__window"
            />
            <rect
              x="34"
              y="8"
              width="20"
              height="14"
              rx="3"
              className="bg-motif__window"
            />
            <circle cx="18" cy="48" r="7" />
            <circle cx="54" cy="48" r="7" />
          </g>
        </g>

        <g className="float float--b">
          <g className="bg-motif__sign" transform="translate(880 150)">
            <rect x="0" y="0" width="132" height="44" rx="6" />
            <text x="66" y="28" textAnchor="middle">KL Sentral</text>
            <rect x="62" y="44" width="8" height="52" className="bg-motif__post" />
          </g>
        </g>

        <g className="float float--c">
          <g className="bg-motif__sign" transform="translate(120 600)">
            <rect x="0" y="0" width="108" height="44" rx="6" />
            <text x="54" y="28" textAnchor="middle">Kajang</text>
            <rect x="50" y="44" width="8" height="46" className="bg-motif__post" />
          </g>
        </g>

        <g className="float float--d">
          <g className="bg-motif__sign" transform="translate(820 640)">
            <rect x="0" y="0" width="120" height="44" rx="6" />
            <text x="60" y="28" textAnchor="middle">Ampang</text>
            <rect x="56" y="44" width="8" height="50" className="bg-motif__post" />
          </g>
        </g>

        <g className="float float--e">
          <g className="bg-motif__pin" transform="translate(330 620)">
            <path d="M22 0 C 34 0, 44 10, 44 22 C 44 38, 22 62, 22 62 C 22 62, 0 38, 0 22 C 0 10, 10 0, 22 0 Z" />
            <circle cx="22" cy="22" r="8" className="bg-motif__window" />
          </g>
        </g>

        <g className="float float--f">
          <g className="bg-motif__pin" transform="translate(1020 430) scale(0.7)">
            <path d="M22 0 C 34 0, 44 10, 44 22 C 44 38, 22 62, 22 62 C 22 62, 0 38, 0 22 C 0 10, 10 0, 22 0 Z" />
            <circle cx="22" cy="22" r="8" className="bg-motif__window" />
          </g>
        </g>

        <g className="float float--g">
          <g className="bg-motif__logo" transform="translate(250 60)">
            <circle cx="24" cy="24" r="22" />
            <rect x="12" y="12" width="24" height="16" rx="4" className="bg-motif__window" />
            <circle cx="17" cy="32" r="3.5" className="bg-motif__window" />
            <circle cx="31" cy="32" r="3.5" className="bg-motif__window" />
          </g>
        </g>

        <g className="float float--h">
          <g className="bg-motif__logo" transform="translate(700 80) scale(0.8)">
            <circle cx="24" cy="24" r="22" />
            <path d="M24 12 L24 24 L33 28" className="bg-motif__window-stroke" />
          </g>
        </g>

        <g className="float float--i">
          <g className="bg-motif__logo" transform="translate(60 430) scale(0.9)">
            <circle cx="24" cy="24" r="22" />
            <path d="M10 30 C 16 18, 32 18, 38 30" className="bg-motif__window-stroke" />
            <circle cx="24" cy="16" r="4" className="bg-motif__window" />
          </g>
        </g>

        <g className="float float--j">
          <g className="bg-motif__logo" transform="translate(1080 700)">
            <circle cx="24" cy="24" r="22" />
            <rect x="13" y="13" width="22" height="22" rx="4" className="bg-motif__window-stroke is-stroke" />
            <rect x="19" y="19" width="10" height="10" rx="2" className="bg-motif__window" />
          </g>
        </g>

        <g className="float float--k">
          <g className="bg-motif__logo" transform="translate(500 760) scale(0.75)">
            <rect x="2" y="2" width="44" height="44" rx="12" />
            <path d="M14 30 L21 22 L27 27 L35 16" className="bg-motif__window-stroke" />
          </g>
        </g>

        <g className="float float--l">
          <g className="bg-motif__logo" transform="translate(620 420) scale(0.65)">
            <circle cx="24" cy="24" r="22" />
            <path d="M10 24 L38 24" className="bg-motif__window-stroke" />
            <path d="M24 10 L24 38" className="bg-motif__window-stroke" />
            <circle cx="24" cy="24" r="5" className="bg-motif__window" />
          </g>
        </g>
      </g>
    </svg>
  )
}

