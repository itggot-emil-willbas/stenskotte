/* =========================================================================
   Stenskotte – egenritad grafik (SVG). Allt är original, inga bilder från
   tv-serien, så appen kan ligga publikt på GitHub Pages utan problem.
   ========================================================================= */

const ART = {};

/* ---------- Skotska landskap ---------- */
ART.scene = function (variant = 0, align = "xMidYMid") {
  const v = [
    { sky: ["#f7c59f", "#e98a6b", "#6b4c7a"], sun: "#ffe6a8", m1: "#5b4a73", m2: "#3e3858", m3: "#2b3a3a", loch: "#7d89a8", heather: "#8b5a8c" }, // solnedgång
    { sky: ["#cfe3ec", "#9fc1d3", "#6f93ad"], sun: "#ffffff", m1: "#7a93a0", m2: "#55707e", m3: "#2f4a3e", loch: "#a9c4d1", heather: "#7b4f8c" }, // dimmig morgon
    { sky: ["#1b2346", "#2c3566", "#4b4f86"], sun: "#f3f0d8", m1: "#2f3762", m2: "#232a4c", m3: "#16202c", loch: "#3a4677", heather: "#4b3557" }  // månnatt
  ][variant % 3];
  const stars = variant % 3 === 2
    ? Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 47) % 400}" cy="${(i * 29) % 90 + 5}" r="${i % 3 ? 0.8 : 1.4}" fill="#fff" opacity="${0.4 + (i % 5) / 8}"/>`).join("")
    : "";
  return `
<svg viewBox="0 0 400 220" preserveAspectRatio="${align} slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sky${variant}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${v.sky[2]}"/><stop offset=".55" stop-color="${v.sky[1]}"/><stop offset="1" stop-color="${v.sky[0]}"/>
    </linearGradient>
    <linearGradient id="loch${variant}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${v.loch}"/><stop offset="1" stop-color="${v.m2}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="220" fill="url(#sky${variant})"/>
  ${stars}
  <circle cx="300" cy="78" r="22" fill="${v.sun}" opacity=".9"/>
  <g class="clouds" opacity=".55" fill="#fff">
    <ellipse cx="80" cy="50" rx="34" ry="8"/><ellipse cx="100" cy="44" rx="20" ry="7"/>
    <ellipse cx="250" cy="35" rx="28" ry="6"/>
  </g>
  <path d="M0 130 L40 92 L70 110 L110 70 L150 105 L190 82 L235 118 L280 88 L330 112 L370 84 L400 100 L400 160 L0 160Z" fill="${v.m1}"/>
  <path d="M0 145 L50 115 L95 135 L140 105 L200 140 L250 112 L310 140 L360 118 L400 132 L400 170 L0 170Z" fill="${v.m2}"/>
  <rect y="150" width="400" height="30" fill="url(#loch${variant})"/>
  <path d="M30 160 h60 M140 166 h80 M260 158 h50" stroke="#fff" stroke-width="1" opacity=".35"/>
  <path d="M0 178 Q60 160 130 172 T260 168 T400 172 L400 220 L0 220Z" fill="${v.m3}"/>
  <!-- stenkrets -->
  <g fill="#8d8a80" stroke="#5d5a52" stroke-width="1">
    <path d="M250 182 l4 -26 q5 -3 9 1 l3 26z"/>
    <path d="M275 184 l2 -34 q6 -4 11 0 l2 34z"/>
    <path d="M303 183 l3 -24 q5 -2 8 1 l2 23z"/>
    <path d="M326 186 l2 -18 q4 -2 7 0 l1 18z"/>
  </g>
  <!-- ljung -->
  <g fill="${v.heather}">
    ${Array.from({ length: 34 }, (_, i) => `<circle cx="${i * 12 + 4}" cy="${206 + (i % 3) * 4}" r="${4 + (i % 2)}"/>`).join("")}
  </g>
</svg>`;
};

/* ---------- Tartan-mönster (återanvänds) ---------- */
function tartanDefs(id, base = "#1f4d3a", line1 = "#b8312f", line2 = "#e8c66a") {
  return `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse">
    <rect width="12" height="12" fill="${base}"/>
    <rect x="4" width="4" height="12" fill="#1b2a4a" opacity=".55"/>
    <rect y="4" width="12" height="4" fill="#1b2a4a" opacity=".55"/>
    <rect x="9" width="1" height="12" fill="${line1}"/><rect y="9" width="12" height="1" fill="${line1}"/>
    <rect x="2" width=".6" height="12" fill="${line2}"/><rect y="2" width="12" height=".6" fill="${line2}"/>
  </pattern>`;
}

/* ---------- Angus – den lilla medhjälparen i kilt ---------- */
ART.angus = function () {
  return `
<svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" class="angus-svg" aria-label="Angus, din lilla skotska medhjälpare">
  <defs>${tartanDefs("tA")}</defs>
  <g class="angus-body">
    <!-- ben & strumpor -->
    <rect x="44" y="118" width="11" height="26" rx="4" fill="#f1d3b6"/>
    <rect x="65" y="118" width="11" height="26" rx="4" fill="#f1d3b6"/>
    <rect x="43" y="128" width="13" height="14" rx="3" fill="#efe7d2"/>
    <rect x="64" y="128" width="13" height="14" rx="3" fill="#efe7d2"/>
    <ellipse cx="49" cy="148" rx="10" ry="5" fill="#2b2118"/>
    <ellipse cx="71" cy="148" rx="10" ry="5" fill="#2b2118"/>
    <!-- kilt -->
    <path d="M36 92 L84 92 L90 124 L30 124Z" fill="url(#tA)" stroke="#123326" stroke-width="1.5"/>
    <path d="M42 96 L40 124 M52 96 L51 124 M62 96 L62 124 M72 96 L73 124" stroke="#0f2b20" stroke-width=".8" opacity=".5"/>
    <!-- skjorta -->
    <path d="M38 64 Q60 56 82 64 L84 94 L36 94Z" fill="#f6efe0" stroke="#d8ccb2"/>
    <!-- pläd över axeln -->
    <path d="M40 62 L56 62 L84 92 L72 94Z" fill="url(#tA)" opacity=".95"/>
    <!-- bälte & sporran -->
    <rect x="35" y="90" width="50" height="6" fill="#3a2a1c"/>
    <rect x="56" y="89" width="8" height="8" rx="1" fill="#d4a24c"/>
    <path d="M52 98 h16 l-2 16 q-6 5 -12 0z" fill="#f3ead8" stroke="#8a6b3e"/>
    <circle cx="57" cy="105" r="1.5" fill="#2b2118"/><circle cx="63" cy="105" r="1.5" fill="#2b2118"/>
    <!-- armar -->
    <g class="angus-arm-l"><path d="M38 66 Q24 78 28 94" stroke="#f6efe0" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="28" cy="96" r="5.5" fill="#f1d3b6"/></g>
    <g class="angus-arm-r"><path d="M82 66 Q96 78 92 94" stroke="#f6efe0" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="92" cy="96" r="5.5" fill="#f1d3b6"/></g>
    <!-- huvud -->
    <g class="angus-head">
      <circle cx="60" cy="40" r="22" fill="#f1d3b6"/>
      <circle cx="40" cy="42" r="4" fill="#ecc3a1"/><circle cx="80" cy="42" r="4" fill="#ecc3a1"/>
      <!-- skägg -->
      <path d="M40 44 Q42 70 60 72 Q78 70 80 44 Q74 56 60 56 Q46 56 40 44Z" fill="#c4572a"/>
      <path d="M50 54 Q60 50 70 54 Q66 58 60 57 Q54 58 50 54Z" fill="#a8441e"/>
      <!-- ögon -->
      <g class="angus-eyes">
        <ellipse cx="52" cy="38" rx="3" ry="3.6" fill="#2b2118"/><ellipse cx="68" cy="38" rx="3" ry="3.6" fill="#2b2118"/>
        <circle cx="53" cy="37" r="1" fill="#fff"/><circle cx="69" cy="37" r="1" fill="#fff"/>
      </g>
      <path d="M47 31 q5 -3 9 0 M64 31 q5 -3 9 0" stroke="#a8441e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="46" cy="46" r="3" fill="#f2a08f" opacity=".6"/><circle cx="74" cy="46" r="3" fill="#f2a08f" opacity=".6"/>
      <path class="angus-mouth" d="M54 58 Q60 63 66 58" stroke="#5a2414" stroke-width="2" fill="none" stroke-linecap="round"/>
      <!-- basker (tam o' shanter) -->
      <ellipse cx="60" cy="22" rx="26" ry="9" fill="#24365e"/>
      <path d="M36 23 q24 8 48 0" stroke="#b8312f" stroke-width="3" fill="none"/>
      <circle cx="60" cy="12" r="5" fill="#b8312f"/>
      <path d="M78 20 l8 -10 M80 22 l10 -6" stroke="#5f7d4a" stroke-width="2" stroke-linecap="round"/>
    </g>
  </g>
</svg>`;
};

/* ---------- Laird Lachlan – Kung av Körbanan ---------- */
ART.lachlan = function () {
  return `
<svg viewBox="0 0 160 260" xmlns="http://www.w3.org/2000/svg" aria-label="Laird Lachlan, Kung av Körbanan">
  <defs>${tartanDefs("tL", "#7a1f24", "#1b2a4a", "#e8c66a")}</defs>
  <!-- ben & stövlar -->
  <rect x="58" y="190" width="16" height="44" rx="5" fill="#e6c09d"/>
  <rect x="86" y="190" width="16" height="44" rx="5" fill="#e6c09d"/>
  <path d="M54 222 h24 v24 h-30 q0 -8 6 -10z" fill="#3a2a1c"/>
  <path d="M82 222 h24 v14 q6 2 6 10 h-30z" fill="#3a2a1c"/>
  <!-- kilt -->
  <path d="M46 150 L114 150 L122 200 L38 200Z" fill="url(#tL)" stroke="#4a1013" stroke-width="2"/>
  <!-- linneskjorta -->
  <path d="M44 86 Q80 74 116 86 L116 152 L44 152Z" fill="#f2ead7" stroke="#d4c7a8"/>
  <path d="M72 84 L80 104 L88 84" stroke="#c9b993" fill="none" stroke-width="2"/>
  <!-- pläd -->
  <path d="M48 84 L74 84 L116 150 L96 152Z" fill="url(#tL)"/>
  <circle cx="60" cy="90" r="6" fill="#d4a24c" stroke="#8a6b3e" stroke-width="2"/>
  <!-- bälte & sporran -->
  <rect x="44" y="146" width="72" height="8" fill="#2b1d12"/>
  <rect x="75" y="145" width="10" height="10" rx="2" fill="#d4a24c"/>
  <path d="M70 158 h20 l-3 22 q-7 6 -14 0z" fill="#3a2a1c" stroke="#d4a24c"/>
  <!-- armar (korslagda) -->
  <path d="M46 92 Q30 116 50 134 L100 128" stroke="#f2ead7" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M114 92 Q130 116 110 134 L62 128" stroke="#ebe1c9" stroke-width="16" fill="none" stroke-linecap="round"/>
  <circle cx="102" cy="128" r="8" fill="#e6c09d"/><circle cx="58" cy="128" r="8" fill="#e6c09d"/>
  <!-- hals & huvud -->
  <rect x="72" y="62" width="16" height="18" fill="#e6c09d"/>
  <!-- hår bakom -->
  <path d="M50 40 Q48 86 62 92 L98 92 Q112 86 110 40Z" fill="#9c3e1e"/>
  <ellipse cx="80" cy="44" rx="24" ry="28" fill="#e6c09d"/>
  <!-- skäggstubb -->
  <path d="M58 52 Q60 74 80 76 Q100 74 102 52 Q96 64 80 64 Q64 64 58 52Z" fill="#a9532c" opacity=".55"/>
  <!-- ögon -->
  <ellipse cx="70" cy="42" rx="3" ry="3.4" fill="#2a4f6b"/><ellipse cx="90" cy="42" rx="3" ry="3.4" fill="#2a4f6b"/>
  <circle cx="71" cy="41" r="1" fill="#fff"/><circle cx="91" cy="41" r="1" fill="#fff"/>
  <path d="M64 35 q6 -3 11 0 M85 35 q6 -3 11 0" stroke="#7c2f17" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M79 44 q-2 8 2 10" stroke="#c99f7c" stroke-width="2" fill="none"/>
  <path d="M71 62 Q80 68 90 62" stroke="#7a3a24" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <!-- hår fram (vågigt) -->
  <path d="M54 44 Q52 14 80 14 Q108 14 106 44 Q100 26 88 24 Q80 34 66 28 Q58 32 54 44Z" fill="#b14a22"/>
  <path d="M56 50 q-6 18 -2 34 M104 50 q6 18 2 34" stroke="#8a3518" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- krona (för att han är kung av körbanan) -->
  <g class="crown">
    <path d="M62 14 L66 0 L74 9 L80 -2 L86 9 L94 0 L98 14Z" fill="#e2b33f" stroke="#a37a1d" stroke-width="1.5" transform="translate(0 2)"/>
    <circle cx="80" cy="6" r="2" fill="#b8312f"/>
  </g>
</svg>`;
};

/* ---------- Morag – den kloka kvinnan vid stenarna (frågeställaren) ---------- */
ART.morag = function () {
  return `
<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-label="Morag">
  <defs>${tartanDefs("tM", "#3f5f45", "#7b4f8c", "#e8c66a")}</defs>
  <circle cx="40" cy="40" r="38" fill="#efe4cc"/>
  <path d="M10 78 Q12 52 40 50 Q68 52 70 78Z" fill="url(#tM)"/>
  <path d="M18 40 Q16 12 40 12 Q64 12 62 40 Q62 56 56 60 L24 60 Q18 56 18 40Z" fill="#6b4a3a"/>
  <ellipse cx="40" cy="38" rx="15" ry="17" fill="#f0d2b5"/>
  <path d="M25 32 Q30 18 40 20 Q50 18 55 32 Q48 24 40 26 Q32 24 25 32Z" fill="#7d5845"/>
  <ellipse cx="34" cy="38" rx="2" ry="2.4" fill="#3d5a3a"/><ellipse cx="46" cy="38" rx="2" ry="2.4" fill="#3d5a3a"/>
  <path d="M35 46 Q40 50 45 46" stroke="#8a3e2c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <circle cx="30" cy="43" r="2.4" fill="#f2a08f" opacity=".6"/><circle cx="50" cy="43" r="2.4" fill="#f2a08f" opacity=".6"/>
  <g transform="translate(56 54) rotate(20)"><path d="M0 0 v16" stroke="#5f7d4a" stroke-width="2"/><circle cx="-3" cy="1" r="3" fill="#8b5a8c"/><circle cx="3" cy="-1" r="3" fill="#a46aa6"/><circle cx="0" cy="-4" r="3" fill="#8b5a8c"/></g>
</svg>`;
};

/* ---------- Svenska vägmärken ---------- */
ART.signs = {
  stop: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><polygon points="35,4 85,4 116,35 116,85 85,116 35,116 4,85 4,35" fill="#fff"/><polygon points="37,9 83,9 111,37 111,83 83,111 37,111 9,83 9,37" fill="#c8102e"/><text x="60" y="72" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="32" fill="#fff">STOP</text></svg>`,
  yield: `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><polygon points="4,6 116,6 60,104" fill="#c8102e" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><polygon points="24,18 96,18 60,80" fill="#fdd200"/></svg>`,
  mainroad: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><polygon points="60,2 118,60 60,118 2,60" fill="#fff" stroke="#222" stroke-width="2"/><polygon points="60,20 100,60 60,100 20,60" fill="#fdd200"/></svg>`,
  mainroadEnd: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><defs><clipPath id="dm"><polygon points="60,2 118,60 60,118 2,60"/></clipPath></defs><polygon points="60,2 118,60 60,118 2,60" fill="#fff" stroke="#222" stroke-width="2"/><polygon points="60,20 100,60 60,100 20,60" fill="#fdd200"/><g clip-path="url(#dm)"><path d="M18 102 L102 18" stroke="#222" stroke-width="10"/></g></svg>`,
  speed30: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><circle cx="60" cy="60" r="56" fill="#c8102e"/><circle cx="60" cy="60" r="44" fill="#fdd200"/><text x="60" y="76" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">30</text></svg>`,
  parking: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><rect x="4" y="4" width="112" height="112" rx="12" fill="#fff"/><rect x="9" y="9" width="102" height="102" rx="9" fill="#0b5aa6"/><text x="60" y="88" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="76" fill="#fff">P</text></svg>`,
  mandatoryRight: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><circle cx="60" cy="60" r="56" fill="#fff"/><circle cx="60" cy="60" r="52" fill="#0b5aa6"/><path d="M28 54 h40 v-16 l26 22 l-26 22 v-16 h-40z" fill="#fff"/></svg>`,
  danger: `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><polygon points="60,4 116,104 4,104" fill="#c8102e" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><polygon points="60,28 96,92 24,92" fill="#fdd200"/><rect x="56" y="48" width="8" height="26" rx="3" fill="#111"/><circle cx="60" cy="83" r="4.5" fill="#111"/></svg>`
};

/* ---------- Fler svenska vägmärken ---------- */
(() => {
  const K = "#111", Y = "#fdd200", R = "#c8102e", B = "#0b5aa6", G = "#00704a", W = "#fff";
  const warn = (inner) => `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><polygon points="60,4 116,104 4,104" fill="${R}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><polygon points="60,26 97,93 23,93" fill="${Y}"/>${inner}</svg>`;
  const prohib = (inner, fill = Y) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><circle cx="60" cy="60" r="57" fill="#fff"/><circle cx="60" cy="60" r="54" fill="${R}"/><circle cx="60" cy="60" r="42" fill="${fill}"/>${inner}</svg>`;
  const mand = (inner) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><circle cx="60" cy="60" r="56" fill="#fff"/><circle cx="60" cy="60" r="52" fill="${B}"/>${inner}</svg>`;
  const info = (inner, bg = B) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Vägmärke"><rect x="4" y="4" width="112" height="112" rx="12" fill="#fff"/><rect x="9" y="9" width="102" height="102" rx="9" fill="${bg}"/>${inner}</svg>`;
  const walker = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="2" cy="-25" r="5.5"/><path d="M-3 -18 h8 l5 13 l-3 2 l-4 -7 l-1 9 l7 21 h-6 l-5 -15 l-6 15 h-6 l8 -21 l0 -10 l-4 7 l-3 -2z"/></g>`;
  const bike = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" fill="none" stroke-width="3.5" stroke-linejoin="round"><circle cx="-16" cy="8" r="10"/><circle cx="16" cy="8" r="10"/><path d="M-16 8 L-5 -8 L11 -8 L16 8 M-5 -8 L1 8 L11 -8 M-9 -13 h8 M11 -8 L9 -15 h6"/></g>`;
  const carSide = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-24 5 v-9 l9 -2 l7 -9 h17 l9 9 l8 2 v9z"/><circle cx="-13" cy="6" r="5.5"/><circle cx="13" cy="6" r="5.5"/></g>`;
  const carRear = (x, y, c) => `<g transform="translate(${x} ${y})" fill="${c}"><rect x="-11" y="-17" width="22" height="11" rx="4"/><rect x="-14" y="-8" width="28" height="15" rx="4"/><rect x="-13" y="6" width="7" height="7" rx="2"/><rect x="6" y="6" width="7" height="7" rx="2"/></g>`;
  const ccwArrows = (c, r = 22, cx = 60, cy = 60) => [0, 120, 240].map((a) =>
    `<g transform="rotate(${a} ${cx} ${cy})"><path d="M${cx + r * Math.cos(-0.2)} ${cy + r * Math.sin(-0.2)} A${r} ${r} 0 0 0 ${cx + r * Math.cos(-1.75)} ${cy + r * Math.sin(-1.75)}" stroke="${c}" stroke-width="7" fill="none"/><polygon points="${cx + r * Math.cos(-1.75) - 9},${cy + r * Math.sin(-1.75) - 3} ${cx + r * Math.cos(-1.75) + 4},${cy + r * Math.sin(-1.75) - 11} ${cx + r * Math.cos(-1.75) + 4},${cy + r * Math.sin(-1.75) + 7}" fill="${c}"/></g>`).join("");
  const slash = `<path d="M30 30 L90 90" stroke="${R}" stroke-width="9"/>`;

  Object.assign(ART.signs, {
    curveRight: warn(`<path d="M50 90 V66 Q50 50 66 46 V38 L82 52 L66 66 V58 Q60 60 60 68 V90Z" fill="${K}"/>`),
    narrowRoad: warn(`<path d="M44 90 L52 64 V44 M76 90 L68 64 V44" stroke="${K}" stroke-width="6" fill="none"/>`),
    unevenRoad: warn(`<path d="M28 84 H44 Q50 84 52 76 Q55 66 60 66 Q65 66 68 76 Q70 84 76 84 H92" stroke="${K}" stroke-width="6" fill="none"/>`),
    slippery: warn(`${carSide(60, 62, 0.85, K)}<path d="M40 84 q6 -6 12 0 t12 0 M58 88 q6 -6 12 0 t12 0" stroke="${K}" stroke-width="3" fill="none"/>`),
    pedCrossingWarn: warn(`<path d="M34 88 h52" stroke="${K}" stroke-width="2"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${36 + i * 10}" y="81" width="6" height="7" fill="${K}"/>`).join("")}${walker(60, 72, 0.72, K)}`),
    children: warn(`${walker(52, 74, 0.8, K)}${walker(70, 80, 0.58, K)}`),
    cyclists: warn(bike(60, 72, 0.9, K)),
    moose: warn(`<g fill="${K}"><ellipse cx="56" cy="70" rx="17" ry="8"/><rect x="42" y="72" width="3.5" height="16"/><rect x="48" y="73" width="3.5" height="15"/><rect x="62" y="73" width="3.5" height="15"/><rect x="68" y="72" width="3.5" height="16"/><path d="M69 66 L76 56 L84 58 L86 64 L80 64 L74 72z"/><path d="M76 56 l-4 -10 l3 0 l3 6 l2 -7 l3 1 l-2 9 l5 -5 l2 2 z"/></g>`),
    roadworks: warn(`<g fill="${K}"><circle cx="56" cy="52" r="5"/><path d="M52 58 h8 l6 14 l-3 2 l-4 -6 v8 l6 14 h-5 l-5 -11 l-5 11 h-5 l6 -15 v-8 l-5 5 l-2 -3z"/><path d="M66 72 L82 88" stroke="${K}" stroke-width="3"/><path d="M78 90 q6 -8 14 0z"/></g>`),
    trafficLights: warn(`<rect x="51" y="44" width="18" height="46" rx="4" fill="${K}"/><circle cx="60" cy="53" r="5" fill="${R}"/><circle cx="60" cy="67" r="5" fill="#f2b300"/><circle cx="60" cy="81" r="5" fill="#1f9d55"/>`),
    roundaboutWarn: warn(`<g transform="translate(0 6) scale(.62) translate(36 52)">${ccwArrows(K, 24)}</g>`),
    twoWay: warn(`<path d="M50 46 V82 M43 74 L50 86 L57 74" stroke="${K}" stroke-width="5" fill="none"/><path d="M70 88 V52 M63 60 L70 48 L77 60" stroke="${K}" stroke-width="5" fill="none"/>`),
    railGate: warn(`<g fill="${K}"><rect x="38" y="66" width="44" height="6"/><rect x="38" y="78" width="44" height="6"/><rect x="42" y="60" width="5" height="30"/><rect x="73" y="60" width="5" height="30"/></g>`),
    steepDown: warn(`<path d="M34 60 L86 88 H34z" fill="${K}"/><text x="58" y="56" font-family="Arial" font-weight="700" font-size="15" fill="${K}">10%</text>`),

    noVehicles: prohib(""),
    noOvertaking: prohib(`${carRear(46, 62, R)}${carRear(74, 62, K)}`),
    noLeftTurn: prohib(`<path d="M68 88 V60 Q68 48 56 48 H46 V38 L30 54 L46 70 V60 H56 V88Z" fill="${K}"/>${slash}`),
    noUturn: prohib(`<path d="M74 88 V54 Q74 38 60 38 Q46 38 46 54 V66 H36 L50 84 L64 66 H54 V54 Q54 46 60 46 Q66 46 66 54 V88Z" fill="${K}"/>${slash}`),
    speed50: prohib(`<text x="60" y="76" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">50</text>`),
    speed70: prohib(`<text x="60" y="76" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" fill="#111">70</text>`),
    noParking: prohib(`<path d="M30 30 L90 90" stroke="${R}" stroke-width="10"/>`, B),
    noStopping: prohib(`<path d="M30 30 L90 90 M90 30 L30 90" stroke="${R}" stroke-width="10"/>`, B),

    keepRight: mand(`<path d="M38 36 L70 68 L74 56 L82 82 L56 74 L68 70 L36 38z" fill="${W}"/>`),
    roundaboutMand: mand(ccwArrows(W, 24)),
    cycleway: mand(bike(60, 60, 1.25, W)),
    footway: mand(walker(60, 66, 1.1, W)),
    straightOnly: mand(`<path d="M52 92 V52 H40 L60 28 L80 52 H68 V92z" fill="${W}"/>`),

    motorway: info(`<path d="M18 50 H102 V58 H18z M28 58 V64 M92 58 V64" fill="${W}" stroke="${W}" stroke-width="3"/><path d="M40 100 L56 62 H64 L80 100z" fill="${W}"/><path d="M60 68 V96" stroke="${G}" stroke-width="3" stroke-dasharray="6 5"/>`, G),
    expressway: info(carSide(60, 64, 1.5, W), G),
    oneWay: info(`<path d="M52 98 V50 H38 L60 22 L82 50 H68 V98z" fill="${W}"/>`),
    deadEnd: info(`<rect x="52" y="44" width="16" height="58" fill="${W}"/><rect x="30" y="24" width="60" height="18" fill="${R}"/>`),
    pedCrossingInfo: info(`<polygon points="60,18 104,100 16,100" fill="${W}"/>${[0, 1, 2, 3].map((i) => `<rect x="${38 + i * 12}" y="88" width="7" height="8" fill="${K}"/>`).join("")}${walker(60, 76, 0.85, K)}`),
    meetingPlace: info(`<text x="60" y="88" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="72" fill="${W}">M</text>`),
    pedestrianStreet: info(`${walker(48, 66, 1, W)}${walker(74, 74, 0.7, W)}<rect x="20" y="92" width="80" height="4" fill="${W}"/>`)
  });
})();
