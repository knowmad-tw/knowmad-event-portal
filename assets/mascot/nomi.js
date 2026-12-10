// 知識遊牧吉祥物（暫名 Nomi）— 圓滾滾的小飛行員
// 2026-12-10 v2：身體改成圓的；飛機的意象放在配件上：飛行帽＋護目鏡、胸前的飛行員胸章（中間是紙飛機）、
// 背上一對紙飛機摺的小翅膀、往後飄的圍巾。學習感在手上的書。（v1 紙飛機版備份在 scratchpad nomi-v1.js）
// 風格照 knowmad-character（小簡家族 v4）：粗線稿 #2A3C48、白身、腮紅是唯一暖色、
// 藍 #4A9CBF 給配件、成長綠 #30BA9A 只給星光這類正向元素。
//
// 用法：import { nomi } from '/assets/mascot/nomi.js'
//   el.innerHTML = nomi({ face: 'smile', prop: 'book', view: 'front' })
//   動畫 CSS 在同資料夾的 nomi.css（SVG 要內嵌，<img> 吃不到 CSS）。
//
// 可動的分層（給小動做動畫、做 Lottie 直接用）：
//   .nm-plane   整隻（漂浮、hover 跳一下）
//   .nm-wing-l / .nm-wing-r  翅膀（拍）
//   .nm-scarf   圍巾尾巴（飄）
//   .xjm-eyes   眼睛（眨眼）
//   .xjm-star / .xjm-star--2 星光（閃）
//   .nm-prop    手＋道具（同一組，一起動）
//   .nm-caret   終端機游標（閃）
//
// 擴充：要加新配件，在 PROPS 加一筆 { label, use, arm, hand, draw }，其他不用改。

const INK = '#2A3C48', BLUE = '#4A9CBF', GREEN = '#30BA9A', LENS = '#EAF3F7', BLUSH = '#F6AF9E', CREAM = '#F7F3E8';
const SHADOW = '<ellipse cx="132" cy="203" rx="66" ry="7" fill="#2A3C48" opacity="0.08"/>';
const S = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const star = (cx, cy, s, fill, cls) =>
  `<path class="${cls}" d="M${cx} ${cy - s}Q${cx} ${cy} ${cx + s} ${cy}Q${cx} ${cy} ${cx} ${cy + s}Q${cx} ${cy} ${cx - s} ${cy}Q${cx} ${cy} ${cx} ${cy - s}Z" fill="${fill}"/>`;
const BODY = `<ellipse cx="130" cy="126" rx="70" ry="67" fill="#fff" ${S(6)}/>`;
const feet = (a, b) => `<ellipse cx="${a}" cy="193" rx="15" ry="8" fill="#fff" ${S(5)}/><ellipse cx="${b}" cy="194" rx="15" ry="8" fill="#fff" ${S(5)}/>`;

// ── 表情：只動眉、眼、嘴
export const FACES = {
  calm: { label: '平靜', use: '說明、規則、預設狀態' },
  smile: { label: '微笑', use: '導覽列、歡迎、一般插圖' },
  happy: { label: '開心', use: '報名成功、完成、恭喜' },
  surprised: { label: '驚訝', use: '提醒、注意、新功能' },
};
const eye = (x, y, big) => `<ellipse cx="${x}" cy="${y}" rx="${big ? 6.2 : 5.6}" ry="${big ? 7.4 : 6.6}" fill="${INK}"/><circle cx="${x + 2}" cy="${y - 2.4}" r="2.2" fill="#fff"/><circle cx="${x - 1.8}" cy="${y + 2.3}" r="1" fill="#fff"/>`;
const happyEye = (x, y) => `<path d="M${x - 7} ${y + 2}Q${x} ${y - 6} ${x + 7} ${y + 2}" fill="none" ${S(3.8)}/>`;
function mouth(face, x, y, w = 9) {
  if (face === 'surprised') return `<ellipse cx="${x}" cy="${y + 3}" rx="4.5" ry="5.5" fill="#fff" ${S(3.5)}/>`;
  if (face === 'calm') return `<path d="M${x - w + 2} ${y + 2}Q${x} ${y + 3.5} ${x + w - 2} ${y + 2}" fill="none" ${S(3.5)}/>`;
  if (face === 'happy') return `<path d="M${x - w - 4} ${y - 2}Q${x} ${y + 14} ${x + w + 4} ${y - 2}" fill="#fff" ${S(3.5)}/><path d="M${x - 6} ${y + 5}Q${x} ${y + 8.5} ${x + 6} ${y + 5.3}" fill="none" stroke="${BLUSH}" stroke-width="3" stroke-linecap="round"/>`;
  return `<path d="M${x - w} ${y}Q${x} ${y + 8} ${x + w} ${y}" fill="none" ${S(3.5)}/>`;
}

// 胸章：飛行員徽章，兩片羽翼＋中間一架紙飛機
const BADGE = `
  <g class="nm-badge" transform="translate(130 173) scale(1.3) translate(-130 -176)">
    <path d="M121 176Q108 166 94 168Q101 172 103 175Q97 177 95 182Q108 183 121 180Z" fill="#fff" ${S(3.5)}/>
    <path d="M139 176Q152 166 166 168Q159 172 157 175Q163 177 165 182Q152 183 139 180Z" fill="#fff" ${S(3.5)}/>
    <g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity="0.45"><path d="M104 172.5L117 175"/><path d="M156 172.5L143 175"/></g>
    <circle cx="130" cy="177" r="9" fill="${BLUE}" ${S(3.5)}/>
    <path d="M124.5 179.5L136 172.5L131.5 182L129.5 178.5Z" fill="#fff"/>
  </g>`;

// 飛行帽＋護目鏡（正面）
const CAP_FRONT = `
  <path d="M63 110Q58 54 130 52Q202 54 197 110Q166 92 130 92Q94 92 63 110Z" fill="${INK}" ${S(5)}/>
  <path d="M64 100Q56 126 66 146Q80 147 84 132Q84 112 76 104Z" fill="${INK}" ${S(4)}/>
  <path d="M196 100Q204 126 194 146Q180 147 176 132Q176 112 184 104Z" fill="${INK}" ${S(4)}/>
  <circle cx="73" cy="135" r="3" fill="${BLUE}"/><circle cx="187" cy="135" r="3" fill="${BLUE}"/>
  <path d="M86 66Q102 57 122 56" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
  <path d="M64 86Q130 68 196 86" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="110" cy="78" r="15" fill="${LENS}" ${S(5)}/><circle cx="150" cy="78" r="15" fill="${LENS}" ${S(5)}/>
  <path d="M125 77Q130 73 135 77" fill="none" ${S(4)}/>
  <g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M112 69Q118 70 120 75"/><path d="M152 69Q158 70 160 75"/></g>`;

// ── 配件：手＋道具。手心離臉中心（130,116）65px 以上
const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="9.5" fill="#fff" ${S(4.5)}/><path d="M${x - 4.5} ${y - 2.5}Q${x - 1} ${y - 7} ${x + 3.5} ${y - 5.5}" fill="none" ${S(3)}/>`;
const ARM = 'M182 138Q198 150 210 150';
const at = (svg) => `<g transform="translate(14 -2)">${svg}</g>`;  // 道具原本畫在手心 (196,152)，搬到 (210,150)
export const PROPS = {
  book: {
    label: '書', use: '學習、課綱、讀書會（預設）', arm: ARM, hand: [210, 150],
    draw: at(`<g transform="translate(8 -6)"><path d="M186 140Q198 134 210 140V160Q198 154 186 160Z" fill="#fff" ${S(4)}/>
      <path d="M210 140Q222 134 234 140V160Q222 154 210 160Z" fill="#fff" ${S(4)}/>
      <path d="M210 141V159" ${S(3)}/>
      <g fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round"><path d="M193 146L204 143.5"/><path d="M193 151L204 148.5"/><path d="M216 143.5L227 146"/><path d="M216 148.5L223 150"/></g>
      <path d="M212 158Q222 153 232 158V161Q222 156 212 161Z" fill="${INK}" opacity="0.08"/></g>`),
  },
  pencil: {
    label: '鉛筆', use: '寫作業、筆記、練習題', arm: ARM, hand: [210, 150],
    draw: at(`<g transform="rotate(42 212 146)"><rect x="206" y="122" width="12" height="44" rx="3" fill="${BLUE}" ${S(4)}/>
      <path d="M206 122L212 106L218 122Z" fill="#fff" ${S(4)}/><path d="M210.4 110.5L212 106L213.6 110.5Z" fill="${INK}"/>
      <path d="M206 158H218" ${S(3)}/></g>`),
  },
  mic: {
    label: '麥克風', use: '講座、上課、直播', arm: ARM, hand: [210, 150],
    draw: at(`<g transform="rotate(28 206 146)"><rect x="201" y="140" width="10" height="28" rx="4" fill="${INK}"/>
      <circle cx="206" cy="130" r="11" fill="${BLUE}" ${S(4)}/>
      <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.8"><path d="M199 127H213"/><path d="M200 133H212"/></g></g>`),
  },
  terminal: {
    label: '終端機', use: 'AI Agent、Claude Code、程式課', arm: ARM, hand: [208, 150],
    draw: at(`<rect x="186" y="128" width="50" height="34" rx="6" fill="#1F2E38" ${S(4)}/>
      <g fill="#fff" opacity="0.5"><circle cx="194" cy="135" r="1.8"/><circle cx="200" cy="135" r="1.8"/><circle cx="206" cy="135" r="1.8"/></g>
      <path d="M195 143L201 147L195 151" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="nm-caret" d="M205 152H214" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  },
  suitcase: {
    label: '行李箱', use: '遊牧、出差、到府內訓', arm: 'M184 126Q204 118 220 122', hand: [220, 122],
    draw: at(`<path d="M201 133V127H219V133" fill="none" ${S(4)}/>
      <rect x="190" y="133" width="40" height="28" rx="5" fill="${BLUE}" ${S(4)}/>
      <g stroke="#fff" stroke-width="3" opacity="0.75"><path d="M200 136V158"/><path d="M220 136V158"/></g>
      <path d="M226 136V158" stroke="${INK}" stroke-width="3" opacity="0.1"/>`),
  },
  none: { label: '空手', use: '導覽列、小尺寸、icon', arm: null, hand: null, draw: '' },
};
const armOf = (p) => p.arm ? `<path d="${p.arm}" fill="none" stroke="${INK}" stroke-width="23" stroke-linecap="round"/><path d="${p.arm}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>` : '';
const propOf = (p) => p.draw ? `<g class="nm-prop">${p.draw}${hand(...p.hand)}</g>` : '';

// 背上的紙飛機翅膀：上片白、下片淡藍，看起來是摺的
const wing = (cls, up, low) => `<g class="${cls}"><path d="${low}" fill="${LENS}" ${S(5)}/><path d="${up}" fill="#fff" ${S(5.5)}/></g>`;
const SCARF_BAND = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="21" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${BLUE}" stroke-width="12.5" stroke-linecap="round"/>`;

// 正面（主視角）
function front({ face, prop }) {
  const p = PROPS[prop] || PROPS.none;
  const lift = face === 'surprised' ? -3 : 0;
  return `
  <g class="nm-plane">
    ${wing('nm-wing-l', 'M72 110L10 92L64 132Z', 'M64 132L10 92L46 150Z')}
    ${wing('nm-wing-r', 'M188 110L250 94L196 132Z', 'M196 132L250 94L214 150Z')}
    ${feet(108, 154)}
    ${armOf(p)}
    ${BODY}
    <path d="M168 74Q206 110 190 160Q174 186 140 192Q184 160 168 74Z" fill="${INK}" opacity="0.07"/>
    <g class="nm-scarf"><path d="M88 152Q62 150 40 166Q52 171 45 182Q72 173 96 162Z" fill="${BLUE}" ${S(4.5)}/></g>
    ${SCARF_BAND('M80 150Q130 167 180 150')}
    ${BADGE}
    ${CAP_FRONT}
    <g transform="translate(0 ${lift})" fill="none" ${S(3)}><path d="M103 101Q109.5 98 116 100"/><path d="M143 100.5Q149.5 98 156 101.5"/></g>
    ${face === 'happy' ? happyEye(111, 115) + happyEye(149, 116) : `<g class="xjm-eyes">${eye(111, 114, face === 'surprised')}${eye(149, 115, face === 'surprised')}</g>`}
    <circle cx="95" cy="129" r="7.5" fill="${BLUSH}" opacity="0.78"/><circle cx="165" cy="130" r="7.5" fill="${BLUSH}" opacity="0.78"/>
    ${mouth(face, 130, 129)}
    ${propOf(p)}
    ${star(232, 58, 8, GREEN, 'xjm-star')}
    ${star(30, 58, 5, BLUE, 'xjm-star xjm-star--2')}
  </g>`;
}

// 側面：面向右，往前飛的樣子
function side({ face, prop }) {
  const p = PROPS[prop] || PROPS.none;
  const lift = face === 'surprised' ? -3 : 0;
  return `
  <g class="nm-plane">
    ${wing('nm-wing-l', 'M74 112L8 82L66 138Z', 'M66 138L8 82L38 154Z')}
    ${feet(116, 150)}
    ${armOf(p)}
    ${BODY}
    <path d="M92 70Q56 106 70 156Q84 184 116 192Q76 160 92 70Z" fill="${INK}" opacity="0.07"/>
    <g class="nm-scarf"><path d="M104 158Q72 152 42 170Q56 176 48 188Q78 178 108 168Z" fill="${BLUE}" ${S(4.5)}/></g>
    ${SCARF_BAND('M100 158Q152 166 192 146')}
    <path d="M63 112Q58 54 130 52Q196 54 199 104Q176 90 150 90Q100 92 63 112Z" fill="${INK}" ${S(5)}/>
    <path d="M80 100Q74 122 83 140Q96 142 99 128Q99 109 93 102Z" fill="${INK}" ${S(4)}/>
    <circle cx="89" cy="130" r="3" fill="${BLUE}"/>
    <path d="M84 66Q100 57 120 56" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
    <path d="M64 88Q120 74 156 80" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="168" cy="79" r="14" fill="${LENS}" ${S(5)}/>
    <path d="M170 70.5Q176 71.5 178 76.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
    <path transform="translate(0 ${lift})" d="M157 101Q163.5 98 171 100.5" fill="none" ${S(3)}/>
    ${face === 'happy' ? happyEye(165, 116) : `<g class="xjm-eyes">${eye(165, 115, face === 'surprised')}</g>`}
    <circle cx="164" cy="132" r="6.5" fill="${BLUSH}" opacity="0.78"/>
    ${mouth(face, 182, 130, 5.5)}
    ${propOf(p)}
    ${star(232, 52, 8, GREEN, 'xjm-star')}
  </g>`;
}

// 背面：看得到兩片翅膀、帽子後面、圍巾打的結
function back() {
  return `
  <g class="nm-plane">
    ${feet(106, 156)}
    ${BODY}
    <path d="M63 112Q58 54 130 52Q202 54 197 112Q130 126 63 112Z" fill="${INK}" ${S(5)}/>
    <path d="M64 102Q56 126 66 146Q80 147 84 132Q84 114 76 106Z" fill="${INK}" ${S(4)}/>
    <path d="M196 102Q204 126 194 146Q180 147 176 132Q176 114 184 106Z" fill="${INK}" ${S(4)}/>
    <path d="M130 56V116" stroke="${CREAM}" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
    <path d="M64 90Q130 108 196 90" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>
    <rect x="122" y="94" width="16" height="11" rx="3" fill="${LENS}" ${S(3.5)}/>
    ${SCARF_BAND('M80 152Q130 166 180 152')}
    <g class="nm-scarf"><path d="M124 162Q116 176 106 188L120 189Q128 176 131 164Z" fill="${BLUE}" ${S(4)}/><path d="M136 162Q144 176 154 188L140 189Q132 176 129 164Z" fill="${BLUE}" ${S(4)}/></g>
    <circle cx="130" cy="160" r="8" fill="${BLUE}" ${S(4)}/>
    ${wing('nm-wing-l', 'M114 120L34 92L98 148Z', 'M98 148L34 92L64 162Z')}
    ${wing('nm-wing-r', 'M146 120L226 94L162 148Z', 'M162 148L226 94L196 162Z')}
    ${star(232, 50, 8, GREEN, 'xjm-star')}
  </g>`;
}

export const VIEWS = { front: '正面（主視角）', side: '側面', back: '背面' };

export function nomi({ face = 'smile', prop = 'book', view = 'front', crop = false, label = '知識遊牧吉祥物：圓滾滾的小飛行員', cls = '' } = {}) {
  const body = view === 'side' ? side({ face, prop }) : view === 'back' ? back() : front({ face, prop });
  const vb = crop ? '4 40 252 166' : '0 0 260 212';
  return `<svg class="nomi ${cls}" viewBox="${vb}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${crop ? '' : SHADOW}${body}</svg>`;
}
