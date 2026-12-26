const paths = {
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z M9 12l2 2 4-4',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6 6-6-6 6-6',
  play: 'm9 5 11 7-11 7V5Z',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  list: 'M9 6h11M9 12h11M9 18h11M3 6h1M3 12h1M3 18h1',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h6',
  calendar: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 11h2m4 0h2',
  building: 'M3 9h18L12 3 3 9Zm0 12h18M5 18h14M7 12v6m5-6v6m5-6v6',
  factory: 'M3 21V11l6-4v5l6-4v4h3l1-9h2l1 18H3Zm4-5h2m3 0h2m3 0h2',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  tools: 'M14 6l4-4 4 4-4 4-3-1-9 12-3-3L15 9l-1-3ZM3 3l5 5m8 8 5 5',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  check: 'm5 12 4 4L19 6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  circle: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  send: 'M22 2 9 15m13-13-7 20-6-7-7-6 20-7Z',
  external: 'M13 3h8v8m0-8L10 14m9-1v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6',
  close: 'm6 6 12 12M18 6 6 18',
  spark: 'M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z',
  chevron: 'm9 18 6-6-6-6',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
}
export type IconName = keyof typeof paths
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

export function HeroArt() {
  return (
    <svg viewBox="0 0 620 470" role="img" aria-label="Anil holds his approval checklist outside a small factory, with a government office and a calendar along his route." className="block w-full">
      <defs>
        <pattern id="grid-paper" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#b8d5bf" strokeOpacity=".11" /></pattern>
        <pattern id="sun-grain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#774920" opacity=".22" /></pattern>
      </defs>
      <rect width="620" height="470" fill="#103e32" />
      <rect width="620" height="470" fill="url(#grid-paper)" />
      <path d="M30 61V29h32m496 0h32v32M30 408v32h32m496 0h32v-32" stroke="#a0c2ad" strokeOpacity=".48" fill="none"/>
      <circle cx="314" cy="208" r="154" fill="none" stroke="#a0c2ad" strokeOpacity=".25" strokeDasharray="3 7"/>
      <circle cx="314" cy="208" r="135" fill="#eab15d"/>
      <circle cx="314" cy="208" r="135" fill="url(#sun-grain)"/>
      <path d="M0 337C87 317 133 331 184 308c52-24 88-35 143-18 42 13 99 42 153 13 41-22 96-24 140-9v149H0Z" fill="#19543f"/>
      <path d="M0 386c83-19 131-11 182-31 67-26 133-19 190-2 53 16 117 18 248-17v107H0Z" fill="#216348"/>
      <path d="M41 371c75 0 85-26 148-26 50 0 64 20 111 20 83 0 125-37 194-37 42 0 61 9 88 8" fill="none" stroke="#b4d4ac" strokeWidth="2" strokeDasharray="5 8" opacity=".75"/>
      <g transform="translate(96 199)">
        <path d="M5 53 75 13l70 40v88H5Z" fill="#d9e4be" stroke="#183f33" strokeWidth="3"/>
        <path d="m0 53 75-44 75 44H0Z" fill="#f7e8c8" stroke="#183f33" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M17 66h116m-116 74V66m116 74V66M8 141h135v8H8Z" fill="#f7e8c8" stroke="#183f33" strokeWidth="3"/>
        <path d="M27 67v66m19-66v66m58-66v66m19-66v66" stroke="#f8efd8" strokeWidth="9"/>
        <path d="M62 140v-36a13 13 0 0 1 26 0v36Z" fill="#38755b"/>
        <circle cx="75" cy="42" r="7" fill="#d3a55a"/>
        <path d="M75 10v-19m0 0h27l-8 6 8 6H75" fill="#e9ae55" stroke="#183f33" strokeWidth="2" strokeLinejoin="round"/>
      </g>
      <g transform="translate(360 177)">
        <path d="M126 126 130 6h22l5 120Z" fill="#cb8251" stroke="#183f33" strokeWidth="3"/>
        <path d="M129 34h24M129 48h25" stroke="#f2c584" strokeWidth="5"/>
        <path d="M4 74 49 48v26l46-26v26l46-26v105H4Z" fill="#edc382" stroke="#183f33" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M141 48l32 23v82h-32Z" fill="#bb764a" stroke="#183f33" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M16 93h23v20H16Zm44 0h23v20H60Zm45 0h23v20h-23Z" fill="#31705a" stroke="#183f33" strokeWidth="2"/>
        <path d="M27 94v18m45-18v18m44-18v18" stroke="#d5e4ba" strokeWidth="2"/>
        <path d="M54 153v-24h39v24" fill="#a66943" stroke="#183f33" strokeWidth="3"/>
        <path d="M4 153h169" stroke="#183f33" strokeWidth="4"/>
      </g>
      <g fill="#b4cf9b" stroke="#143f31" strokeWidth="2">
        <path d="M78 350c-25-2-29-27-29-27 22 0 31 13 29 27Zm0 0c-1-17 4-32 19-41 6 19-1 32-19 41Zm0 0v17"/>
        <path d="M550 330c-26-10-23-31-23-31 21 3 26 17 23 31Zm0 0c0-16 10-26 25-30 0 18-10 27-25 30Zm0 0v19"/>
      </g>
      <ellipse cx="310" cy="399" rx="108" ry="13" fill="#103e32" opacity=".57"/>
      <g stroke="#183b30" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M277 308h68l4 50 6 29-23 4-14-52-10 2-10 47-25-2Z" fill="#183e37"/>
        <path d="m274 381 23 3 2 13h-37c-4-7 4-11 12-16Zm58 3 22-4 8 9c12 1 13 9 8 11h-36Z" fill="#272e27"/>
        <path d="M275 232c9-15 26-22 44-21 20 1 35 9 42 31l-15 15-3 60c-23 7-51 6-71-3l5-61-17-9Z" fill="#f4d9a3"/>
        <path d="m282 219 16-7 11 19-15 12Zm52-5-14-2-11 19 15 10Z" fill="#ffedc6"/>
        <path d="M297 206v12l12 13 13-14v-22" fill="#b9704d"/>
        <path d="M285 166c3-20 46-23 53 1l-2 24c-3 16-13 25-25 24-13-1-23-11-24-26-9-4-9-15-2-15Z" fill="#c78358"/>
        <path d="M286 178c-12-10-7-38 10-42 15-5 25 1 32 1 14 0 19 13 14 28l-6 10-3-17c-14 8-28 5-39 4l-3 15Z" fill="#272e27"/>
        <path d="M301 178h1m22 0h1m-11 2 2 8-4 1m-7 8c5 3 11 3 15-1" fill="none" strokeWidth="2"/>
        <path d="M260 244c-11 12-13 32-7 41 7 10 25 12 44 6l6-13-36-4 8-20Z" fill="#c78358"/>
        <path d="m351 254 11-12c14 22 12 40-3 45l-25 2-5-12 26-8Z" fill="#c78358"/>
        <g transform="rotate(9 322 268)">
          <rect x="293" y="237" width="61" height="73" rx="5" fill="#367a60"/>
          <rect x="300" y="244" width="47" height="58" rx="2" fill="#f9efda" stroke="none"/>
          <rect x="311" y="233" width="25" height="12" rx="3" fill="#e8b15c" strokeWidth="2"/>
          <path d="m308 260 3 3 5-6m-8 17 3 3 5-6m-8 17 3 3 5-6m6-25h15m-15 14h15m-15 14h15" stroke="#31705a" fill="none" strokeWidth="2"/>
        </g>
        <path d="M287 278c8-5 16-5 20-1l-1 7c-2 7-8 7-14 7m60-15c-6-2-10 0-9 5l2 6c2 4 7 4 11 1" fill="#c78358" strokeWidth="2"/>
      </g>
      <g transform="translate(51 76) rotate(-8 60 29)">
        <rect x="3" y="5" width="128" height="60" rx="10" fill="#0d2f26" opacity=".5"/>
        <rect width="128" height="60" rx="10" fill="#f6eed9"/>
        <circle cx="26" cy="30" r="14" fill="#d8e8c9"/>
        <path d="m19 30 5 5 9-10" fill="none" stroke="#28694e" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M49 23h56m-56 9h42m-42 9h29" stroke="#779987" strokeWidth="2" strokeLinecap="round"/>
      </g>
      <g transform="translate(484 71) rotate(9 32 34)">
        <rect x="3" y="4" width="66" height="70" rx="10" fill="#0d2f26" opacity=".5"/>
        <rect width="66" height="70" rx="10" fill="#f6eed9"/>
        <path d="M0 23h66V10A10 10 0 0 0 56 0H10A10 10 0 0 0 0 10Z" fill="#eab15d"/>
        <path d="M17 4v10m32-10v10" stroke="#284939" strokeWidth="3" strokeLinecap="round"/>
        <path d="M15 34h7m8 0h7m8 0h7m-37 11h7m8 0h7m-22 11h7m8 0h7" stroke="#7a9a87" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="49" cy="50" r="10" fill="#327456"/><path d="m44 50 3 3 6-7" fill="none" stroke="#fff4db" strokeWidth="2" strokeLinecap="round"/>
      </g>
      <path d="M219 114h14m-7-7v14m205 25h13m-6-6v12M69 182h10m-5-5v10" stroke="#eab15d" strokeWidth="2" strokeLinecap="round"/>
      <path d="M42 422h536" stroke="#a0c2ad" strokeOpacity=".36"/>
      <text x="43" y="446" fill="#e5ebd4" fontSize="12" fontWeight="600" letterSpacing="2" fontFamily="Inter, sans-serif">THE SMALL BUSINESS JOURNEY</text>
      <text x="579" y="446" fill="#eab15d" fontSize="12" textAnchor="end" fontWeight="600" letterSpacing="2" fontFamily="Inter, sans-serif">01 / KA</text>
    </svg>
  )
}

export function EmptyArt() {
  return <svg aria-hidden="true" viewBox="0 0 130 90" className="mx-auto mb-4 w-28"><rect x="17" y="14" width="96" height="64" rx="26" fill="#eaf3ed"/><g stroke="#0f6b4f" strokeWidth="2" strokeLinejoin="round"><path d="m43 36 14-8h24l12 13v33H43Z" fill="#fff9ec"/><path d="M81 28v14h12M54 49h23m-23 8h26m-26 8h14" fill="none"/><path d="m34 35 3-8 3 8 8 3-8 3-3 8-3-8-8-3Z" fill="#f3bb62"/></g></svg>
}
