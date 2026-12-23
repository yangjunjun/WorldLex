<template>
  <svg viewBox="0 0 800 450" aria-hidden="true">
    <rect width="800" height="450" fill="#a9dbff" />
    <path
      d="M0 80h58V44h41v28h26v43h84V58h60v38h36V22h67v59h45V54h52v39h88V52h33v15h67V6h48v87h95v170H0"
      fill="#89bada"
    />
    <path d="M0 95h800v204H0" fill="#474669" />
    <rect x="-10" y="101" width="820" height="188" rx="18" fill="#fff8e5" />
    <rect x="0" y="215" width="800" height="42" fill="#4484d5" />
    <path d="M0 225h800" stroke="#ffc655" stroke-width="9" />
    <g v-for="x in [-26, 150, 501, 677]" :key="x" :transform="'translate(' + x + ' 125)'">
      <rect width="147" height="74" rx="12" fill="#345677" stroke="#233d5e" stroke-width="6" />
      <path d="M17 69 65 5H91L43 69M53 69 101 5h9L62 69" fill="#76a3c7" opacity=".55" />
    </g>
    <rect
      x="330"
      y="108"
      width="140"
      height="169"
      rx="7"
      fill="#9fbbca"
      stroke="#485276"
      stroke-width="4"
    />
    <path d="M400 109v170" stroke="#485276" stroke-width="5" />
    <rect
      v-for="x in [342, 411]"
      :key="x"
      :x="x"
      y="123"
      width="47"
      height="84"
      rx="6"
      fill="#345677"
    />
    <path d="M0 275H800V450H0" fill="#d4d2e5" />
    <path d="M0 296H800" stroke="#f8b247" stroke-width="25" stroke-dasharray="19 4" />
    <path
      d="M0 355H800M0 413H800M112 308 9 450M308 308l-32 142M498 308l35 142M680 308l98 142"
      stroke="#b2b0cd"
      fill="none"
      stroke-width="3"
    />
    <g fill="#35395a">
      <path d="M0 0H800V26H0ZM40 0H65V315H40ZM735 0H760V315H735Z" />
      <path d="M36 116 128 21h-26l-66 63M760 116 668 21h26l66 63" />
      <rect x="108" y="10" width="97" height="74" rx="6" />
    </g>
    <text
      x="157"
      y="64"
      text-anchor="middle"
      font-size="46"
      fill="#fff"
      font-family="sans-serif"
      font-weight="bold"
    >
      02
    </text>
    <path d="M567 26H685V73H567Z" fill="#35395a" />
    <path d="M581 46h71m-20-13 20 13-20 13" fill="none" stroke="#ffbf49" stroke-width="7" />
    <ellipse cx="352" cy="395" rx="252" ry="19" fill="#9896b8" opacity=".46" />
    <path
      d="M195 255V391m295-136v136M173 391h44m252 0h45"
      stroke="#353956"
      stroke-width="17"
      stroke-linecap="round"
    />
    <rect x="164" y="247" width="362" height="33" rx="6" fill="#3a405d" />
    <rect
      x="145"
      y="230"
      width="400"
      height="29"
      rx="8"
      fill="#d86b36"
      stroke="#773e34"
      stroke-width="4"
    />
    <rect x="147" y="232" width="396" height="11" rx="4" fill="#ffa64c" />
  </svg>
</template>
