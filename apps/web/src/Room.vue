<template>
  <svg viewBox="0 0 800 450" aria-hidden="true">
    <defs>
      <linearGradient id="wall" x2="0.25" y2="1">
        <stop stop-color="#fdf0d3" />
        <stop offset="1" stop-color="#ffe1c3" />
      </linearGradient>
      <linearGradient id="sun" x2="0" y2="1">
        <stop stop-color="#91cff7" />
        <stop offset="1" stop-color="#e1f5fb" />
      </linearGradient>
      <clipPath id="window"><path d="M272 237V123a128 113 0 1 1 256 0v114Z" /></clipPath>
      <g id="leaf">
        <path d="M0 0Q-63-36-29-95Q19-66 0 0" fill="#38856e" />
        <path d="M0 0-23-67" stroke="#235e54" stroke-width="4" />
      </g>
    </defs>
    <rect width="800" height="450" fill="url(#wall)" />
    <path d="M0 361H800V450H0" fill="#ecae7d" />
    <path
      d="M0 379H800M0 408H800M87 379l-24 29m264 0-7 42m256-42 18 42m61-89 13 18"
      stroke="#d99060"
      stroke-width="3"
    />
    <rect y="340" width="800" height="19" fill="#fff2df" />
    <path d="M534 88 197 359H0V308L320 52" fill="#fff7dc" opacity=".55" />
    <path
      d="M265 235V123a135 120 0 1 1 270 0v112"
      fill="#fffdf1"
      stroke="#dcaa80"
      stroke-width="4"
    />
    <g clip-path="url(#window)">
      <rect x="270" width="265" height="240" fill="url(#sun)" />
      <circle cx="459" cy="73" r="31" fill="#fff3aa" />
      <path
        d="M273 86q11-25 39-12a29 29 0 0 1 55 6q23-3 26 15H273M428 128q3-13 23-13a24 24 0 0 1 45 3q18-4 25 10"
        fill="#fff"
      />
      <path d="M260 166 318 122 391 176 466 149 518 182 550 172V240H260" fill="#98b9ce" />
      <path d="M262 226v-54q47-20 97 20t103-14q39-38 85-17v73" fill="#65aa98" />
      <path d="M400 0V228M264 143H540" stroke="#fffdf1" stroke-width="10" />
    </g>
    <rect x="248" y="216" width="304" height="15" rx="6" fill="#c18358" />
    <rect x="246" y="210" width="308" height="12" rx="5" fill="#fffaf0" />
    <g transform="translate(88 71) rotate(-4 46 56)">
      <rect x="4" y="7" width="105" height="117" rx="3" fill="#d7996e" />
      <rect width="105" height="117" rx="4" fill="#71463d" />
      <rect x="5" y="5" width="95" height="107" fill="#fffaf1" />
      <rect x="14" y="14" width="77" height="89" fill="#ffe1a9" />
      <circle cx="64" cy="42" r="16" fill="#f6783c" />
      <path d="M14 76Q42 50 91 84V103H14" fill="#a396de" />
      <path d="M14 98Q59 60 91 62V103H14" fill="#4867a5" />
    </g>
    <g transform="translate(660 107)">
      <circle cy="5" r="51" fill="#d39b74" />
      <circle r="50" fill="#424262" />
      <circle r="43" fill="#fffdf2" />
      <path
        d="M0-34v4M34 0h-4M0 34v-4M-34 0h4M-17-11 0 0l12-24"
        fill="none"
        stroke="#353450"
        stroke-linecap="round"
        stroke-width="5"
      />
      <circle r="5" fill="#ff8850" />
    </g>
    <g transform="translate(74 307)">
      <ellipse cy="66" rx="67" ry="10" fill="#9b523d" opacity=".25" />
      <use href="#leaf" transform="rotate(-39)" />
      <use href="#leaf" transform="rotate(6) scale(1.08)" />
      <use href="#leaf" transform="rotate(41) scale(.95)" />
      <use href="#leaf" transform="rotate(70) scale(.81)" />
      <path d="M-40-2H40L30 62Q0 71-30 62" fill="#b55538" />
      <path d="M-40-2H29L19 65H-29" fill="#ed774e" />
      <rect x="-45" y="-8" width="90" height="19" rx="6" fill="#ff935f" />
    </g>
    <path d="M195 349H605L680 433H120Z" fill="#9f87ce" />
    <path d="M204 356H595L651 423H149Z" fill="#c2ace8" stroke="#f4dadc" stroke-width="4" />
    <ellipse cx="416" cy="382" rx="209" ry="17" fill="#473364" opacity=".18" />
    <g fill="#80503a" stroke="#573840" stroke-width="4" stroke-linejoin="round">
      <path d="M257 255H284L272 382H243Z M516 255H543L557 382H528Z" />
      <rect x="236" y="245" width="328" height="44" rx="5" fill="#b56741" />
      <rect x="216" y="231" width="368" height="23" rx="7" fill="#eb9450" />
    </g>
    <rect x="218" y="232" width="364" height="9" rx="4" fill="#ffbf69" />
    <rect x="456" y="259" width="100" height="23" rx="4" fill="#e18a49" />
    <circle cx="506" cy="270" r="5" fill="#734939" />
    <path d="M280 227 249 164 306 135" fill="none" stroke="#333b64" stroke-width="10" />
    <circle cx="249" cy="164" r="10" fill="#504e7d" />
    <circle cx="326" cy="164" r="13" fill="#fff7b6" />
    <path d="M285 151q-6-35 27-34l37 30-64 29Z" fill="#5454a2" />
    <path d="M249 231q0-22 31-22t31 22" fill="#3b3b6d" />
    <rect x="475" y="212" width="75" height="18" rx="3" fill="#22796e" />
    <rect x="487" y="195" width="71" height="17" rx="3" fill="#f57343" />
    <path d="M492 203h63M478 221h66" stroke="#fff5dc" stroke-width="8" />
  </svg>
</template>
