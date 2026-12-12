/** Стилизованная схема расположения: реальная карта в демо-версии не подключена. */
export function MapSketch() {
  return (
    <svg
      viewBox="0 0 560 420"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="560" height="420" fill="#EFE3D3" />
      <g fill="#E4D2BC">
        <rect x="34" y="36" width="132" height="96" rx="8" />
        <rect x="188" y="36" width="104" height="96" rx="8" />
        <rect x="316" y="36" width="96" height="60" rx="8" />
        <rect x="436" y="36" width="92" height="132" rx="8" />
        <rect x="34" y="168" width="92" height="118" rx="8" />
        <rect x="150" y="168" width="142" height="88" rx="8" />
        <rect x="316" y="132" width="96" height="124" rx="8" />
        <rect x="34" y="320" width="142" height="64" rx="8" />
        <rect x="200" y="292" width="92" height="92" rx="8" />
        <rect x="436" y="204" width="92" height="90" rx="8" />
        <rect x="316" y="292" width="96" height="92" rx="8" />
      </g>
      <g fill="#D9C3A9">
        <rect x="60" y="60" width="80" height="12" rx="6" />
        <rect x="60" y="84" width="52" height="10" rx="5" />
        <rect x="212" y="60" width="56" height="10" rx="5" />
        <rect x="462" y="60" width="44" height="12" rx="6" />
        <rect x="176" y="196" width="86" height="10" rx="5" />
        <rect x="340" y="160" width="46" height="10" rx="5" />
      </g>
      <g fill="#DDC9B0" opacity="0.65">
        <circle cx="404" cy="248" r="26" />
        <circle cx="430" cy="230" r="18" />
        <circle cx="86" cy="368" r="22" />
        <circle cx="258" cy="368" r="16" />
      </g>
      <g stroke="#F8F1E7" strokeWidth="16" strokeLinecap="round">
        <path d="M0 152h560" />
        <path d="M176 0v420" />
        <path d="M416 0v420" />
        <path d="M0 292h560" />
      </g>
      <g stroke="#FBF6EE" strokeWidth="4" strokeDasharray="10 12" strokeLinecap="round">
        <path d="M176 152h240v140" />
      </g>
      <circle cx="296" cy="222" r="46" fill="#B87550" opacity="0.14" />
      <circle cx="296" cy="222" r="30" fill="#B87550" opacity="0.2" />
      <path
        d="M296 196c-9.6 0-17.4 7.6-17.4 17 0 12.2 17.4 27 17.4 27s17.4-14.8 17.4-27c0-9.4-7.8-17-17.4-17Z"
        fill="#56382A"
      />
      <circle cx="296" cy="213" r="6" fill="#F6F0E7" />
    </svg>
  )
}
