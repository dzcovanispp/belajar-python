/**
 * Ilustrasi hero: layar kode Python + buku belajar, gaya flat.
 * Warna dari palet biru–kuning–putih (biru utama, kuning sebagai aksen).
 */
export default function HeroIllustrationSVG() {
  return (
    <svg
      viewBox="0 0 420 320"
      role="img"
      aria-label="Ilustrasi layar kode Python dan buku belajar"
      className="h-auto w-full max-w-[420px]"
    >
      <defs>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="10"
            floodColor="#1E293B"
            floodOpacity="0.18"
          />
        </filter>
      </defs>

      {/* Latar lembut */}
      <circle cx="210" cy="150" r="128" fill="#FFFFFF" opacity="0.12" />
      <circle cx="348" cy="252" r="34" fill="#FFFFFF" opacity="0.1" />

      {/* Layar kode */}
      <g filter="url(#softShadow)">
        <rect x="66" y="34" width="288" height="200" rx="18" fill="#FFFFFF" />
      </g>
      <line x1="66" y1="76" x2="354" y2="76" stroke="#E2E8F0" strokeWidth="2" />
      <circle cx="90" cy="55" r="6" fill="#3E82CC" />
      <circle cx="108" cy="55" r="6" fill="#3E82CC" />
      <circle cx="126" cy="55" r="6" fill="#2667B0" opacity="0.45" />
      <rect x="150" y="48" width="112" height="14" rx="7" fill="#EAF2FF" />

      {/* Prompt Python >>> */}
      <text
        x="88"
        y="106"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="18"
        fontWeight="700"
        fill="#2667B0"
      >
        {'>>>'}
      </text>
      <rect x="134" y="94" width="88" height="11" rx="5.5" fill="#E2E8F0" />

      {/* Baris kode: print("Halo") */}
      <rect x="88" y="122" width="42" height="11" rx="5.5" fill="#2667B0" />
      <rect x="136" y="122" width="120" height="11" rx="5.5" fill="#3E82CC" />

      {/* Baris kode berindentasi */}
      <rect x="108" y="146" width="70" height="11" rx="5.5" fill="#3E82CC" />
      <rect x="184" y="146" width="104" height="11" rx="5.5" fill="#E2E8F0" />

      <rect x="108" y="170" width="58" height="11" rx="5.5" fill="#F5C24B" />
      <rect x="172" y="170" width="92" height="11" rx="5.5" fill="#EAF2FF" />

      <rect x="88" y="194" width="40" height="11" rx="5.5" fill="#3E82CC" />
      <rect x="134" y="194" width="132" height="11" rx="5.5" fill="#E2E8F0" />

      {/* Badge prompt kuning */}
      <circle
        cx="346"
        cy="44"
        r="26"
        fill="#FFD966"
        stroke="#FFFFFF"
        strokeWidth="5"
      />
      <text
        x="346"
        y="51"
        textAnchor="middle"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="17"
        fontWeight="700"
        fill="#1E293B"
      >
        {'>>>'}
      </text>

      {/* Buku terbuka */}
      <ellipse cx="112" cy="298" rx="82" ry="10" fill="#1E293B" opacity="0.12" />
      <g filter="url(#softShadow)">
        <path
          d="M34 250 C58 238 92 238 112 247 L112 300 C92 291 58 291 34 302 Z"
          fill="#FFFFFF"
        />
        <path
          d="M112 247 C132 238 166 238 190 250 L190 302 C166 291 132 291 112 300 Z"
          fill="#EAF2FF"
        />
      </g>
      <line
        x1="112"
        y1="247"
        x2="112"
        y2="300"
        stroke="#2667B0"
        strokeWidth="4"
      />

      <rect x="46" y="258" width="50" height="6" rx="3" fill="#E2E8F0" />
      <rect x="46" y="270" width="42" height="6" rx="3" fill="#E2E8F0" />
      <rect x="46" y="282" width="34" height="6" rx="3" fill="#E2E8F0" />

      <rect x="124" y="258" width="50" height="6" rx="3" fill="#FFE08A" />
      <rect x="124" y="270" width="40" height="6" rx="3" fill="#FFE08A" />
      <rect x="124" y="282" width="26" height="6" rx="3" fill="#3E82CC" />

      {/* Ular kecil sederhana (nuansa Python, bentuk abstrak) */}
      <path
        d="M270 248 C286 248 286 264 270 264 L256 264 C240 264 240 282 256 282 L292 282"
        fill="none"
        stroke="#2667B0"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="291" cy="282" r="4" fill="#F5C24B" />

      {/* Aksen kecil */}
      <circle cx="330" cy="252" r="7" fill="#FFFFFF" opacity="0.55" />
    </svg>
  )
}
