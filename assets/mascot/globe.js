// 知識遊牧吉祥物「地球小旅人」— 戴圓框眼鏡的小地球（2026-12-10 定稿方向：線稿版，台灣在左下、不加框線）
// 25 種造型的唯一來源：mascot/globe.html（造型總覽）與活動頁都從這裡拿。
//
// 用法：import { globe, globeFace, GLOBE_LIST } from '../assets/mascot/globe.js'
//   el.innerHTML = globe(11)                    // 第 11 號「上課中」
//   el.innerHTML = globe('搭紙飛機', { solid: true })
//   el.innerHTML = globeFace({ face: 'happy' })  // 只有地球＋腳，導覽列、小圖示用
// 動畫 CSS 在同資料夾 globe.css（SVG 要內嵌，<img> 吃不到 CSS）。class 一律 gm- 開頭，避免跟頁面撞名。

const INK = '#2A3C48', BLUE = '#4A9CBF', GREEN = '#30BA9A', LENS = '#EAF3F7', BLUSH = '#F6AF9E', CREAM = '#F7F3E8', NAVY = '#1F2E38';
const SHADOW = '<ellipse cx="132" cy="203" rx="66" ry="7" fill="#2A3C48" opacity="0.08"/>';
const S = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const star = (cx, cy, s, fill = GREEN) => `<path class="gm-tw" d="M${cx} ${cy - s}Q${cx} ${cy} ${cx + s} ${cy}Q${cx} ${cy} ${cx} ${cy + s}Q${cx} ${cy} ${cx - s} ${cy}Q${cx} ${cy} ${cx} ${cy - s}Z" fill="${fill}"/>`;
const eye = (x, y, k = 1) => `<ellipse cx="${x}" cy="${y}" rx="${5.6 * k}" ry="${6.6 * k}" fill="${INK}"/><circle cx="${x + 2 * k}" cy="${y - 2.4 * k}" r="${2.2 * k}" fill="#fff"/><circle cx="${x - 1.8 * k}" cy="${y + 2.3 * k}" r="${k}" fill="#fff"/>`;
const eyes = (a, b, y, k = 1, y2 = y) => `<g class="gm-blink">${eye(a, y, k)}${eye(b, y2, k)}</g>`;
const blush = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BLUSH}" opacity="0.78"/>`;
const smile = (x, y, w = 9) => `<path d="M${x - w} ${y}Q${x} ${y + w * .9} ${x + w} ${y}" fill="none" ${S(3.5)}/>`;
const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="9.5" fill="#fff" ${S(4.5)}/><path d="M${x - 4.5} ${y - 2.5}Q${x - 1} ${y - 7} ${x + 3.5} ${y - 5.5}" fill="none" ${S(3)}/>`;
const book = (x, y) => `<g transform="translate(${x - 24} ${y - 14})"><path d="M0 6Q12 0 24 6V26Q12 20 0 26Z" fill="#fff" ${S(4)}/><path d="M24 6Q36 0 48 6V26Q36 20 24 26Z" fill="#fff" ${S(4)}/><g stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round"><path d="M6 12L18 9.5"/><path d="M6 17L18 14.5"/><path d="M30 9.5L42 12"/><path d="M30 14.5L38 16"/></g></g>`;
const paperPlane = (x, y, k = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M-18 4L18 -10L2 14L-2 6Z" fill="#fff" ${S(3.5 / k)}/><path d="M-2 6L18 -10" ${S(2.5 / k)}/></g>`;
const prop = (x, y, w = 17) => `<path d="M${x} ${y + 16}V${y}" ${S(4)}/><g class="gm-spin"><ellipse cx="${x - w}" cy="${y}" rx="${w}" ry="5" fill="#fff" ${S(4)}/><ellipse cx="${x + w}" cy="${y}" rx="${w}" ry="5" fill="${LENS}" ${S(4)}/></g><circle cx="${x}" cy="${y}" r="4.5" fill="${INK}"/>`;
const badge = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9 0Q-22 -10 -36 -8Q-29 -4 -27 -1Q-33 1 -35 6Q-22 7 -9 4Z" fill="#fff" ${S(3.5 / k)}/><path d="M9 0Q22 -10 36 -8Q29 -4 27 -1Q33 1 35 6Q22 7 9 4Z" fill="#fff" ${S(3.5 / k)}/><circle r="9" fill="${BLUE}" ${S(3.5 / k)}/><path d="M-5.5 2.5L6 -4.5L1.5 5L-0.5 1.5Z" fill="#fff"/></g>`;
const goggles = (a, b, y, r = 14, band = 'M66 0') => `<circle cx="${a}" cy="${y}" r="${r}" fill="${LENS}" ${S(5)}/><circle cx="${b}" cy="${y}" r="${r}" fill="${LENS}" ${S(5)}/><path d="M${a + r} ${y}Q${(a + b) / 2} ${y - 4} ${b - r} ${y}" fill="none" ${S(4)}/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M${a + 2} ${y - r + 5}Q${a + 8} ${y - r + 6} ${a + 10} ${y - 3}"/><path d="M${b + 2} ${y - r + 5}Q${b + 8} ${y - r + 6} ${b + 10} ${y - 3}"/></g>`;
const glasses = (a, b, y, r = 13) => `<circle cx="${a}" cy="${y}" r="${r}" fill="${LENS}" ${S(4.5)}/><circle cx="${b}" cy="${y}" r="${r}" fill="${LENS}" ${S(4.5)}/><path d="M${a + r} ${y}Q${(a + b) / 2} ${y - 3.5} ${b - r} ${y}" fill="none" ${S(3.5)}/><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M${a + 2} ${y - r + 4}Q${a + 7} ${y - r + 5} ${a + 9} ${y - 3}"/><path d="M${b + 2} ${y - r + 4}Q${b + 7} ${y - r + 5} ${b + 9} ${y - 3}"/></g>`;
const svg = (inner) => `<svg viewBox="0 0 260 212" fill="none" xmlns="http://www.w3.org/2000/svg" role="img">${SHADOW}<g class="gm-bob">${inner}</g></svg>`;

// 台灣：32×60 的輪廓（照經緯度描，北端在上），tw(x, y, 縮放, 樣式)
const TW_D = 'M24.7 0.0C25.6 0.1 27.0 1.8 28.2 2.6C29.5 3.5 32.0 4.1 32.3 5.3C32.5 6.5 30.3 8.4 29.9 9.7C29.5 11.0 30.5 11.0 29.9 13.2C29.2 15.4 27.1 19.8 26.1 22.9C25.2 26.0 24.6 29.0 23.9 31.7C23.2 34.3 22.7 36.5 21.8 38.7C20.9 40.9 19.7 42.8 18.6 44.9C17.4 47.0 15.7 49.0 14.8 51.4C14.0 53.8 14.3 58.2 13.7 59.5C13.2 60.7 12.2 60.2 11.6 59.0C11.0 57.7 11.1 53.8 10.0 51.9C8.9 50.1 6.2 49.8 4.8 47.9C3.5 46.0 2.3 43.0 1.9 40.5C1.5 37.9 1.9 35.6 2.4 32.6C3.0 29.5 4.2 24.6 5.3 22.0C6.4 19.4 7.3 19.0 8.9 16.7C10.4 14.5 13.2 10.5 14.5 8.4C15.9 6.4 15.6 5.5 16.9 4.4C18.3 3.3 21.3 2.5 22.6 1.8C23.9 1.0 23.8 -0.1 24.7 0.0Z';
const tw = (x, y, k, { fill = BLUE, op = 1, line = 0, lc = INK, ridge = false, dot = false } = {}) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="${TW_D}" fill="${fill}" opacity="${op}"${line ? ` stroke="${lc}" stroke-width="${line / k}" stroke-linejoin="round"` : ''}/>${ridge ? `<path d="M25.8 9.7Q20.4 20.4 19.4 26.4T13.7 52.8" fill="none" stroke="#fff" stroke-width="${1.6 / k}" stroke-linecap="round" opacity="0.7"/>` : ''}${dot ? `<circle cx="24.2" cy="4.4" r="${2.2 / k}" fill="#fff"/><circle cx="24.2" cy="4.4" r="${1.2 / k}" fill="${BLUE}"/>` : ''}</g>`;
// ── 地球小旅人的共用身體：先畫在 (130,122) r66，再用 at() 縮放搬位置
// 實心版：海是藍、陸地是綠、台灣綠色白邊（網址加 ?solid=1 或按上方切換）
let SOLID = false;
const OCEAN = '#7DBBD8', LAND = '#5CC7A8';
const GLOBE = (face = 'smile') => `
  <circle cx="130" cy="122" r="66" fill="${SOLID ? OCEAN : '#fff'}" ${S(6)}/>
  <g fill="${SOLID ? LAND : BLUE}" opacity="${SOLID ? 1 : 0.22}"><path d="M80 92Q96 74 118 82Q124 98 106 106Q88 112 80 100Z"/><path d="M150 152Q172 140 186 154Q180 174 160 172Z"/><path d="M112 64Q126 58 136 64Q128 72 114 70Z"/></g>
  ${SOLID ? tw(92, 142, 0.62, { fill: LAND, dot: true }) : tw(92, 142, 0.62, { fill: BLUE, op: 0.42, ridge: true, dot: true })}
  <g fill="none" stroke="${SOLID ? '#fff' : INK}" stroke-width="2" opacity="${SOLID ? 0.3 : 0.13}"><ellipse cx="130" cy="122" rx="66" ry="18"/><ellipse cx="130" cy="122" rx="28" ry="66"/></g>
  <path d="M156 66Q186 84 192 118Q188 156 156 180Q184 150 180 118Q176 86 156 66Z" fill="${INK}" opacity="${SOLID ? 0.12 : 0.06}"/>
  <path d="M72 106L76 134M118 184L150 172L176 150L189 112M118 184L176 150" fill="none" stroke="${SOLID ? '#fff' : BLUE}" stroke-width="2" stroke-linecap="round" opacity="${SOLID ? 0.7 : 0.45}"/>
  <g fill="${SOLID ? '#fff' : BLUE}" stroke="${SOLID ? INK : '#fff'}" stroke-width="1.6">${[[72, 106], [76, 134], [118, 184], [150, 172], [176, 150], [189, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>
  ${glasses(112, 150, 112, 14)}
  ${face === 'happy'
    ? `<path d="M105 115Q112 107 119 115" fill="none" ${S(3.8)}/><path d="M143 115Q150 107 157 115" fill="none" ${S(3.8)}/>`
    : eyes(112, 150, 113, 0.9)}
  ${blush(94, 134, 7)}${blush(168, 134, 7)}
  ${face === 'happy'
    ? `<path d="M119 131Q131 147 143 131" fill="#fff" ${S(3.5)}/><path d="M125 138Q131 141 137 138.5" fill="none" stroke="${BLUSH}" stroke-width="3" stroke-linecap="round"/>`
    : face === 'o' ? `<ellipse cx="131" cy="137" rx="4.5" ry="5.5" fill="#fff" ${S(3.5)}/>` : smile(131, 134, 9)}`;
const at = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-130 -122)">${inner}</g>`;
// 腳：參考公仔的粗短圓柱腿，從身體底下長出來（先畫，讓身體蓋住接縫）
const leg = (x, y, fill) => `<path d="M${x - 13} ${y - 34}V${y - 4}Q${x - 13} ${y + 5} ${x - 3} ${y + 5}H${x + 3}Q${x + 13} ${y + 5} ${x + 13} ${y - 4}V${y - 34}Z" fill="${fill}" ${S(5)}/>`;
const feetAt = (a, b, y = 193, fill = '#fff') => leg(a, y, fill) + leg(b, y + 1, fill);
// 手：圓圓的連指手套形，從身體側邊長出來，沒有另外的手掌（先畫）
const mitt = (x0, y0, x1, y1, fill = '#fff', w0 = 13, w1 = 10.5) => {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  const p = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `<path d="M${p(x0 + nx * w0, y0 + ny * w0)}Q${p((x0 + x1) / 2 + nx * (w0 + 2), (y0 + y1) / 2 + ny * (w0 + 2))} ${p(x1 + nx * w1, y1 + ny * w1)}A${w1} ${w1} 0 0 0 ${p(x1 - nx * w1, y1 - ny * w1)}Q${p((x0 + x1) / 2 - nx * (w0 + 2), (y0 + y1) / 2 - ny * (w0 + 2))} ${p(x0 - nx * w0, y0 - ny * w0)}Z" fill="${fill}" ${S(5)}/>`;
};
const arm = (d, fill = '#fff') => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="13" stroke-linecap="round"/>`;
const dash = (d, c = BLUE) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 8"/>`;

// ── 16–25：第二批十種（2026-12-10 加）
const mini = (x, y, k, face = 'happy', extra = '') => `<g transform="translate(${x} ${y}) scale(${k}) translate(-130 -199)">${feetAt(112, 148)}${extra}${GLOBE(face)}</g>`;
const burst = (cx, cy, r, c) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const t = a * Math.PI / 180; return `<path d="M${(cx + Math.cos(t) * r * .45).toFixed(1)} ${(cy + Math.sin(t) * r * .45).toFixed(1)}L${(cx + Math.cos(t) * r).toFixed(1)} ${(cy + Math.sin(t) * r).toFixed(1)}"/>`; }).join('')}</g>`;
const VNEW = (V) => {

// 16 AI 夥伴
V.push({ name: 'AI 夥伴', spirit: '跟 AI 一起把事做完', desc: '旁邊跟著一台小機器人，兩個擊掌。你負責想清楚要什麼，它負責跑腿，這就是 Agent 課在教的事。', svg: svg(`
  ${feetAt(88, 124, 193)}
  ${mitt(62, 136, 44, 160)}${mitt(146, 118, 170, 96)}
  ${at(106, 128, 0.78, GLOBE('happy'))}
  <path d="M206 196V182M226 196V182" ${S(6)}/>
  <rect x="194" y="128" width="44" height="56" rx="14" fill="#fff" ${S(5)}/>
  <rect x="204" y="142" width="24" height="14" rx="4" fill="${LENS}" ${S(3)}/><path d="M210 149H222" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>
  <path d="M196 140Q180 120 176 98" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M196 140Q180 120 176 98" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  <rect x="186" y="74" width="60" height="50" rx="16" fill="#fff" ${S(5)}/>
  <rect x="194" y="82" width="44" height="34" rx="10" fill="${NAVY}"/>
  <g class="gm-blink"><rect x="203" y="92" width="7" height="12" rx="3.5" fill="${GREEN}"/><rect x="222" y="92" width="7" height="12" rx="3.5" fill="${GREEN}"/></g>
  <path d="M216 74V62" ${S(4)}/>${prop(216, 56, 12)}
  ${burst(172, 92, 18, GREEN)}
  ${star(40, 52)}`) });

// 17 線上直播課
V.push({ name: '線上開課', spirit: '隔著螢幕也教得到', desc: '戴上耳機麥克風開直播，旁邊一直冒出學生的問題和愛心。人不在教室，課一樣在。', svg: svg(`
  ${feetAt(110, 150)}
  ${mitt(86, 150, 68, 174)}${mitt(174, 150, 192, 174)}
  ${at(130, 130, 0.86, GLOBE('smile'))}
  <path d="M78 110Q78 52 130 50Q182 52 182 110" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M78 110Q78 52 130 50Q182 52 182 110" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>
  <rect x="64" y="98" width="20" height="32" rx="9" fill="${BLUE}" ${S(4.5)}/><rect x="176" y="98" width="20" height="32" rx="9" fill="${BLUE}" ${S(4.5)}/>
  <path d="M74 128Q80 160 112 160" fill="none" ${S(4)}/><circle cx="114" cy="160" r="5.5" fill="${GREEN}" ${S(3)}/>
  <path d="M200 40H244Q250 40 250 46V70Q250 76 244 76H220L210 86V76H200Q194 76 194 70V46Q194 40 200 40Z" fill="#fff" ${S(4)}/>
  <text x="222" y="66" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-size="17" font-weight="900" fill="${BLUE}">懂了！</text>
  <path d="M18 48H50Q56 48 56 54V72Q56 78 50 78H40L34 86V78H18Q12 78 12 72V54Q12 48 18 48Z" fill="${LENS}" ${S(4)}/>
  <text x="34" y="70" text-anchor="middle" font-family="DM Mono, monospace" font-size="18" font-weight="700" fill="${INK}">?</text>
  <path class="gm-tw" d="M222 108C218 100 206 102 208 112C209 118 222 126 222 126C222 126 235 118 236 112C238 102 226 100 222 108Z" fill="${BLUSH}" ${S(3)}/>
  <circle cx="20" cy="104" r="5" fill="#E0503C"/><text x="30" y="109" font-family="DM Mono, monospace" font-size="12" font-weight="700" fill="${INK}">LIVE</text>`) });

// 18 衝浪
V.push({ name: 'AI 衝浪', spirit: '浪來了就站上去', desc: '踩著衝浪板站上一道大浪。新工具一波一波來，與其被沖走，不如學會站上去。', svg: svg(`
  <path d="M150 196Q170 150 206 120Q236 96 254 110Q236 112 230 130Q246 124 250 140Q226 150 214 196Z" fill="${LENS}" ${S(5)}/>
  <path d="M210 128Q226 118 240 122" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <path d="M4 196Q30 182 56 192T108 190T160 194T214 196" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>
  ${feetAt(108, 142, 172)}
  <ellipse cx="124" cy="178" rx="78" ry="10" transform="rotate(-5 124 178)" fill="${BLUE}" ${S(5)}/><path d="M60 182L190 170" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
  ${mitt(82, 108, 46, 90)}${mitt(168, 108, 204, 86)}
  ${at(125, 108, 0.78, GLOBE('happy'))}
  <g fill="${BLUE}" opacity="0.8"><circle cx="232" cy="96" r="4"/><circle cx="244" cy="84" r="3"/><circle cx="220" cy="88" r="2.6"/></g>
  ${star(36, 50)}${star(214, 40, 5, BLUE)}`) });

// 19 畢業了
V.push({ name: '結業了', spirit: '學完，手上要拿得到東西', desc: '戴上學士帽、拿著結業證書。每門課最後都要做出一個自己的成品，帶得走才算學到。', svg: svg(`
  ${feetAt(110, 150)}
  ${mitt(86, 150, 66, 172)}${mitt(174, 140, 200, 120)}
  ${at(130, 132, 0.86, GLOBE('happy'))}
  <path d="M100 82Q130 92 160 82V68H100Z" fill="${NAVY}" ${S(4.5)}/>
  <path d="M78 64L130 44L182 64L130 84Z" fill="${NAVY}" ${S(5)}/>
  <circle cx="130" cy="64" r="4" fill="${GREEN}"/><path d="M130 64L170 72V100" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round"/><path d="M165 100H175L172 112H168Z" fill="${GREEN}"/>
  <g transform="rotate(-24 216 116)"><rect x="188" y="106" width="56" height="20" rx="10" fill="#fff" ${S(4.5)}/><ellipse cx="190" cy="116" rx="5" ry="10" fill="${LENS}" ${S(3.5)}/><path d="M212 106V126" stroke="${BLUSH}" stroke-width="6"/><path d="M212 126L206 140M212 126L218 140" stroke="${BLUSH}" stroke-width="4" stroke-linecap="round"/></g>
  ${star(42, 58)}${star(226, 46, 5, BLUE)}${star(36, 120, 4, BLUE)}`) });

// 20 站在書上
V.push({ name: '站在書上', spirit: '讀過的書讓你看得更遠', desc: '踩在一疊書上，一手遮在眉毛上往遠處看。讀過的每一本都墊在腳下，站得越高看得越遠。', svg: svg(`
  <rect x="66" y="184" width="128" height="16" rx="3" fill="${BLUE}" ${S(4.5)}/><path d="M184 186V198" stroke="#fff" stroke-width="2.5" opacity="0.7"/>
  <rect x="78" y="168" width="108" height="16" rx="3" fill="#fff" ${S(4.5)}/><path d="M90 176H128" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="70" y="152" width="116" height="16" rx="3" fill="${GREEN}" ${S(4.5)}/><path d="M176 154V166" stroke="#fff" stroke-width="2.5" opacity="0.7"/>
  ${feetAt(116, 144, 148)}
  ${mitt(98, 104, 80, 124)}${mitt(160, 92, 154, 64)}
  ${at(128, 92, 0.6, GLOBE('smile'))}
  ${dash('M190 70Q214 60 236 66')}${star(238, 64, 6)}
  ${star(40, 60, 5, BLUE)}`) });

// 21 數據放大鏡
V.push({ name: '看數據', spirit: '用數據說話', desc: '拿放大鏡湊近一張長條圖看。先看清楚數字，再下結論；這是數據課的第一件事。', svg: svg(`
  <path d="M18 44V170H128" fill="none" ${S(5)}/>
  <rect x="30" y="128" width="18" height="42" rx="3" fill="${LENS}" ${S(4)}/><rect x="56" y="108" width="18" height="62" rx="3" fill="${BLUE}" ${S(4)}/><rect x="82" y="80" width="18" height="90" rx="3" fill="${GREEN}" ${S(4)}/>
  <path d="M34 118L64 96L92 70L116 54" fill="none" stroke="${BLUSH}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 6"/>
  ${feetAt(150, 186)}
  ${mitt(206, 150, 224, 174)}
  ${at(168, 130, 0.82, GLOBE('o'))}
  ${mitt(128, 132, 104, 118)}
  <path d="M100 116L84 100" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="70" cy="86" r="22" fill="${LENS}" fill-opacity="0.55" ${S(5)}/><path d="M60 76Q66 70 74 72" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  ${star(226, 56)}`) });

// 22 營火
V.push({ name: '營火夜', spirit: '營隊一起學，晚上圍著火聊', desc: '在營火邊烤棉花糖。白天一起做專題，晚上圍著火聊今天卡在哪，營隊最好的時間常常是這段。', svg: svg(`
  <path d="M14 196L50 120L86 196Z" fill="${LENS}" ${S(4.5)}/><path d="M50 120V196" ${S(3)}/><path d="M42 196L50 164L58 196Z" fill="${NAVY}"/>
  ${feetAt(110, 146)}
  ${mitt(90, 150, 74, 172)}
  ${at(128, 130, 0.8, GLOBE('happy'))}
  ${mitt(170, 132, 190, 124)}
  <path d="M186 124L226 110" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><rect x="222" y="102" width="12" height="14" rx="4" transform="rotate(-20 228 109)" fill="#fff" ${S(3)}/>
  <g ${S(5)}><path d="M196 196L246 178" /><path d="M196 178L246 196"/></g>
  <path d="M221 186Q204 170 214 152Q218 162 222 160Q220 146 230 136Q232 156 240 164Q244 176 234 186Z" fill="#F7C46C" ${S(4)}/>
  <path d="M222 184Q214 174 222 164Q226 172 230 174Q234 180 228 184Z" fill="${BLUSH}"/>
  <path class="gm-tw" d="M196 60L198 66L204 68L198 70L196 76L194 70L188 68L194 66Z" fill="#F7C46C"/>
  <path d="M222 36A14 14 0 1 0 236 52A11 11 0 1 1 222 36Z" fill="${CREAM}" ${S(3.5)}/>
  ${star(150, 40, 4, BLUE)}`) });

// 23 101 跨年
const tower = (() => { let o = ''; for (let i = 0; i < 8; i++) { const y = 176 - i * 15, w = 30 - i * 1.2; o += `<path d="M${215 - w / 2 + 3} ${y + 15}L${215 - w / 2} ${y}H${215 + w / 2}L${215 + w / 2 - 3} ${y + 15}Z" fill="${i % 2 ? '#fff' : LENS}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`; } return o; })();
V.push({ name: '跨年 101', spirit: '每年都更新一次自己', desc: '在台北 101 前面看跨年煙火，舉手倒數。每一年換一次版本，今年比去年多會一件事。', svg: svg(`
  ${burst(186, 42, 22, GREEN)}${burst(240, 70, 16, BLUE)}${burst(160, 84, 12, BLUSH)}
  <rect x="198" y="186" width="34" height="12" rx="2" fill="#fff" ${S(4)}/>
  ${tower}
  <path d="M215 56V22" ${S(3.5)}/><path d="M208 61H222L219 56H211Z" fill="#fff" ${S(3)}/>
  ${feetAt(92, 128)}
  ${mitt(70, 138, 52, 160)}${mitt(148, 116, 166, 88)}
  ${at(110, 128, 0.82, GLOBE('happy'))}
  <text x="40" y="58" font-family="DM Mono, monospace" font-size="22" font-weight="700" fill="${INK}">2027</text>`) });

// 24 師徒
V.push({ name: '帶小的', spirit: '把會的傳下去', desc: '牽著一顆小一號的地球往前走。今天被教的人，明年就會站到講台上教別人。', svg: svg(`
  ${feetAt(84, 120, 193)}
  ${mitt(62, 134, 44, 158)}
  ${at(102, 126, 0.8, GLOBE('smile'))}
  ${mitt(146, 140, 168, 162)}
  ${mini(222, 199, 0.5, 'happy', mitt(84, 142, 48, 112))}
  <path class="gm-tw" d="M196 96C193 90 184 92 185 99C186 103 196 109 196 109C196 109 206 103 207 99C208 92 199 90 196 96Z" fill="${BLUSH}" ${S(2.5)}/>
  ${star(44, 50)}${star(228, 76, 5, BLUE)}`) });

// 25 搭紙飛機
V.push({ name: '搭紙飛機', spirit: '搭著紙飛機去下一站', desc: '騎在一架大紙飛機上，圍巾往後飄。紙飛機是公司的 logo，下一站去哪上課，它就載你去哪。', svg: svg(`
  ${dash('M8 120Q40 140 66 128')}
  <path d="M40 98Q20 92 10 104Q24 104 32 112Z" fill="${GREEN}" ${S(4)}/>
  ${at(118, 98, 0.66, GLOBE('happy'))}
  ${mitt(150, 108, 170, 124)}
  <path d="M62 104Q78 116 96 112" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M62 104Q78 116 96 112" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linecap="round"/>
  <path d="M30 150L246 106L130 178L118 158Z" fill="#fff" ${S(5)}/>
  <path d="M118 158L246 106L140 196Z" fill="${LENS}" ${S(5)}/>
  <path d="M118 158L246 106" ${S(3.5)}/>
  ${star(226, 48)}${star(40, 46, 5, BLUE)}`) });
};

function build() {
const V = [];

// 01 背包客
V.push({ name: '背包客', spirit: '知識帶著走', desc: '背著登山包、穿登山鞋、手上拿一張摺起來的地圖。家當不多，該學的都在身上。', svg: svg(`
  <rect x="150" y="54" width="62" height="104" rx="20" fill="${BLUE}" ${S(5.5)}/>
  <rect x="156" y="40" width="50" height="20" rx="10" fill="${LENS}" ${S(5)}/>
  <path d="M166 92H204V128Q204 136 196 136H174Q166 136 166 128Z" fill="${BLUE}" ${S(4)}/><path d="M166 104H204" ${S(3)}/>
  <circle cx="185" cy="76" r="11" fill="#fff" ${S(3.5)}/>${tw(177.7, 66.5, 0.33, { fill: BLUE })}
  ${feetAt(106, 144, 193, INK)}
  ${mitt(82, 136, 60, 160)}${mitt(168, 140, 186, 164)}
  ${at(124, 120, 0.86, GLOBE())}
  <g stroke="${INK}" stroke-width="12" stroke-linecap="round"><path d="M77 92Q70 118 80 148"/><path d="M170 92Q177 118 167 148"/></g>
  <g stroke="${BLUE}" stroke-width="5.5" stroke-linecap="round"><path d="M77 92Q70 118 80 148"/><path d="M170 92Q177 118 167 148"/></g>
  <g transform="translate(36 150)"><path d="M0 4L14 0L28 4L42 0V28L28 32L14 28L0 32Z" fill="#fff" ${S(4)}/><g stroke="${INK}" stroke-width="2" opacity="0.3"><path d="M14 0V28"/><path d="M28 4V32"/></g><path d="M5 24Q14 12 22 18T38 8" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 4"/></g>
  ${star(40, 56)}`) });

// 02 蒙古包
V.push({ name: '蒙古包', spirit: '走到哪，教室就到哪', desc: '頭上頂著一座遊牧民族的帳篷。帳篷搭起來就是教室，收起來就能出發。', svg: svg(`
  ${feetAt(110, 150)}
  ${mitt(86, 150, 68, 174)}${mitt(174, 124, 200, 98)}
  ${at(130, 132, 0.86, GLOBE())}
  <path d="M92 60H168V86Q130 92 92 86Z" fill="#fff" ${S(5)}/>
  <g stroke="${BLUE}" stroke-width="2.4" opacity="0.7"><path d="M98 62L116 86M110 62L128 88M122 62L140 88M134 62L152 88M146 62L164 86M98 86L116 62M110 88L128 62M122 88L140 62M134 88L152 62M146 86L162 62"/></g>
  <path d="M122 88V70Q130 64 138 70V88Z" fill="${NAVY}" ${S(3.5)}/>
  <path d="M84 62Q130 28 176 62Z" fill="${BLUE}" ${S(5)}/>
  <path d="M100 52Q130 34 160 52" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
  <path d="M130 38V14" ${S(3.5)}/><path d="M131 14L156 20L131 27Z" fill="${GREEN}" ${S(3)}/>
  ${star(214, 60)}${star(46, 90, 5, BLUE)}`) });

// 03 數位遊牧
V.push({ name: '數位遊牧', spirit: '有網路的地方就是辦公室', desc: '坐在哪裡都能開筆電上課、做專案；旁邊一杯咖啡，頭上一格 Wi-Fi。', svg: svg(`
  ${feetAt(90, 126, 190)}
  ${mitt(74, 128, 58, 154)}${mitt(138, 132, 154, 156)}
  ${at(108, 110, 0.8, GLOBE())}
  <path d="M150 112L212 102L216 150L156 158Z" fill="${NAVY}" ${S(5)}/>
  <path d="M182 120L198 114L190 136L187 128Z" fill="#fff" opacity="0.9"/>
  <g transform="rotate(-8 202 146)"><rect x="194" y="134" width="16" height="20" rx="3" fill="#fff"/>${tw(196.3, 137, 0.24, { fill: GREEN })}</g><path d="M168 140L184 138" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>
  <path d="M140 158L224 148L236 160L148 172Z" fill="${LENS}" ${S(5)}/>
  <path d="M30 156H60V182Q60 190 52 190H38Q30 190 30 182Z" fill="#fff" ${S(4.5)}/><path d="M30 166H60" stroke="${BLUE}" stroke-width="5"/>
  <path d="M60 162Q72 164 68 176Q66 180 60 180" fill="none" ${S(4)}/>
  <g fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity="0.4"><path d="M38 148Q34 140 40 134"/><path d="M50 146Q46 138 52 132"/></g>
  <g fill="none" stroke="${BLUE}" stroke-width="4.5" stroke-linecap="round"><path d="M178 58Q192 46 206 58"/><path d="M170 50Q192 30 214 50"/></g><circle cx="192" cy="68" r="4.5" fill="${BLUE}"/>
  ${star(226, 82)}`) });

// 04 書環行星
const ring = (front) => {
  const out = []; const N = 9, rx = 112, ry = 26, cx = 130, cy = 118, tilt = -12 * Math.PI / 180;
  for (let i = 0; i < N; i++) {
    const t = (i + 0.5) / N * Math.PI * 2; if ((Math.sin(t) > 0) !== front) continue;
    let x = rx * Math.cos(t), y = ry * Math.sin(t);
    const X = cx + x * Math.cos(tilt) - y * Math.sin(tilt), Y = cy + x * Math.sin(tilt) + y * Math.cos(tilt);
    const ang = Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180 / Math.PI + (-12) + 90;
    const fill = [BLUE, '#fff', LENS][i % 3];
    out.push(`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(ang - 90).toFixed(1)})"><rect x="-9" y="-12" width="18" height="24" rx="2.5" fill="${fill}" ${S(3.5)}/><path d="M-9 -12V12" stroke="${INK}" stroke-width="4"/>${fill === BLUE ? '<path d="M-2 -4H5M-2 1H4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' : `<path d="M-2 -4H5M-2 1H4" stroke="${BLUE}" stroke-width="2" stroke-linecap="round"/>`}</g>`);
  }
  return out.join('');
};
V.push({ name: '書環行星', spirit: '知識跟著你轉', desc: '一圈書像行星環一樣繞著它轉。讀過的每一本都沒離開，一直跟在身邊。', svg: svg(`
  <g transform="rotate(-12 130 118)"><path d="M18 118A112 26 0 0 1 242 118" fill="none" stroke="${BLUE}" stroke-width="3" opacity="0.5"/></g>
  ${ring(false)}
  ${feetAt(110, 150)}
  ${mitt(86, 136, 66, 158)}${mitt(174, 136, 194, 158)}
  ${at(130, 118, 0.88, GLOBE())}
  <g transform="rotate(-12 130 118)"><path d="M18 118A112 26 0 0 0 242 118" fill="none" stroke="${BLUE}" stroke-width="3" opacity="0.5"/></g>
  ${ring(true)}
  ${star(222, 50)}${star(40, 178, 5, BLUE)}`) });

// 05 熱氣球
V.push({ name: '熱氣球', spirit: '一起出發', desc: '整顆地球變成熱氣球，籃子裡裝著書，還載著一架紙飛機當旗子。學習是一趟一起出發的旅行。', svg: svg(`
  ${at(130, 86, 0.82, GLOBE('happy'))}
  <g stroke="${INK}" stroke-width="3.5" stroke-linecap="round"><path d="M96 126L112 160"/><path d="M164 126L148 160"/><path d="M122 138L124 160"/><path d="M138 138L136 160"/></g>
  <rect x="118" y="148" width="8" height="10" rx="1.5" fill="${BLUE}" ${S(3)}/><rect x="128" y="144" width="8" height="14" rx="1.5" fill="#fff" ${S(3)}/>
  <path d="M140 160V132" ${S(3)}/>${paperPlane(152, 132, 0.75, -10)}
  <path d="M104 158H156L150 190Q148 194 142 194H118Q112 194 110 190Z" fill="${LENS}" ${S(5)}/>
  <g stroke="${INK}" stroke-width="2.4" opacity="0.3"><path d="M108 170H152"/><path d="M110 181H150"/><path d="M122 160V192"/><path d="M138 160V192"/></g>
  ${star(220, 40)}${star(40, 120, 5, BLUE)}
  <path d="M200 140Q214 136 222 144Q230 136 240 142" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity="0.25"/>`) });

// 06 探險家
V.push({ name: '探險家', spirit: '保持好奇', desc: '戴探險帽、掛望遠鏡、手上拿指南針。看到沒看過的東西就停下來研究。', svg: svg(`
  ${feetAt(110, 150)}
  ${mitt(86, 146, 68, 170)}${mitt(170, 142, 200, 160)}
  ${at(130, 128, 0.86, GLOBE('o'))}
  <path d="M84 72Q86 36 130 34Q174 36 176 72Z" fill="#fff" ${S(5)}/>
  <path d="M86 64Q130 54 174 64" fill="none" stroke="${BLUE}" stroke-width="7"/>
  <ellipse cx="130" cy="74" rx="66" ry="10" fill="#fff" ${S(5)}/>
  <path d="M100 46Q114 38 128 38" stroke="${LENS}" stroke-width="4" stroke-linecap="round"/>
  <path d="M92 108Q118 170 150 160" fill="none" ${S(3)}/>
  <g transform="rotate(-8 140 166)"><rect x="124" y="156" width="14" height="22" rx="5" fill="${INK}"/><rect x="142" y="156" width="14" height="22" rx="5" fill="${INK}"/><rect x="134" y="160" width="12" height="8" fill="${INK}"/><circle cx="131" cy="178" r="4" fill="${LENS}"/><circle cx="149" cy="178" r="4" fill="${LENS}"/></g>
  <circle cx="210" cy="164" r="15" fill="${LENS}" ${S(4.5)}/><path d="M210 152L214 164L210 176L206 164Z" fill="${GREEN}"/><path d="M210 164L214 164L210 176L206 164Z" fill="${INK}" opacity="0.8"/><circle cx="210" cy="164" r="2.2" fill="#fff"/>
  ${star(40, 52)}`) });

// 07 丟紙飛機
V.push({ name: '丟紙飛機', spirit: '學到的分享出去', desc: '把學到的東西摺成紙飛機，一架一架丟出去。教別人是學得最快的方法。', svg: svg(`
  ${feetAt(104, 144)}
  ${mitt(78, 144, 60, 168)}${mitt(158, 104, 190, 76)}
  ${at(124, 126, 0.86, GLOBE('happy'))}
  ${dash('M200 62Q212 46 226 42')}${paperPlane(234, 36, 0.9, -24)}
  ${dash('M206 74Q224 72 232 86')}${paperPlane(238, 96, 0.7, 18)}
  ${dash('M190 58Q188 36 198 26')}${paperPlane(206, 20, 0.6, -40)}
  ${star(42, 60)}${star(214, 140, 5, BLUE)}`) });

// 08 長出樹苗
V.push({ name: '長出樹苗', spirit: '走過的地方會長出東西', desc: '頭上冒出一棵小樹苗，身上的大陸也冒出新芽。去過的地方、教過的人，都會留下一點東西長大。', svg: svg(`
  ${feetAt(110, 150)}
  ${mitt(86, 130, 58, 112)}${mitt(174, 130, 202, 112)}
  ${at(130, 130, 0.86, GLOBE())}
  <path d="M130 74Q126 56 132 34" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M131 50Q108 30 92 42Q110 60 131 50Z" fill="${GREEN}" ${S(4)}/>
  <path d="M132 40Q152 18 170 26Q156 46 132 40Z" fill="${GREEN}" ${S(4)}/>
  <path d="M131 50Q114 44 102 42M132 40Q148 32 160 28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
  <g stroke="${GREEN}" stroke-width="3" stroke-linecap="round"><path d="M90 98V90M90 92L95 88"/><path d="M174 166V158M174 160L179 156"/><path d="M70 150V143M70 145L74 141"/></g>
  ${star(214, 54, 8, BLUE)}${star(46, 80, 5, BLUE)}`) });

// 09 護照蓋章
V.push({ name: '護照蓋章', spirit: '每學一課蓋一個章', desc: '身上蓋滿各地的郵戳，手上拿著學習護照。上完一堂課就多一個章，走多遠一眼就看得到。', svg: svg(`
  ${feetAt(106, 146)}
  ${mitt(80, 142, 62, 166)}${mitt(166, 140, 198, 152)}
  ${at(126, 124, 0.86, GLOBE())}
  <g transform="rotate(-14 84 92)"><circle cx="84" cy="92" r="12" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-dasharray="3 2.5"/><path d="M78 94L90 88L86 98Z" fill="${BLUE}"/></g>
  <g transform="rotate(10 166 162)"><rect x="152" y="152" width="28" height="18" rx="3" fill="none" stroke="${BLUE}" stroke-width="2.6"/><path d="M157 158H175M157 164H169" stroke="${BLUE}" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="rotate(12 98 72)"><rect x="86" y="58" width="24" height="28" rx="4" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-dasharray="3 2"/>${tw(92.5, 63, 0.3, { fill: BLUE, op: 0.8 })}</g>
  <g transform="rotate(-6 78 156)"><circle cx="78" cy="156" r="10" fill="none" stroke="${GREEN}" stroke-width="2.6"/><path d="M73 156L77 160L84 151" fill="none" stroke="${GREEN}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g transform="rotate(-8 218 150)"><rect x="200" y="126" width="36" height="48" rx="4" fill="${NAVY}" ${S(4)}/>${tw(209.6, 134, 0.3, { fill: LENS })}<path d="M208 162H228" stroke="${LENS}" stroke-width="2.4" stroke-linecap="round"/></g>
  ${star(44, 54)}`) });

// 10 提燈
V.push({ name: '提燈人', spirit: '幫後面的人照路', desc: '提著一盞燈走夜路，燈不只照自己，也照亮後面跟上來的人。教學就是這樣。', svg: svg(`
  <circle cx="214" cy="118" r="34" fill="${LENS}" opacity="0.7"/>
  ${feetAt(102, 142)}
  ${mitt(76, 144, 58, 168)}${mitt(158, 126, 182, 104)}
  ${at(122, 126, 0.86, GLOBE())}
  <path d="M182 104L214 78" ${S(4)}/>
  <path d="M214 78V92" ${S(3)}/>
  <path d="M204 96H224L228 106V128L224 136H204L200 128V106Z" fill="#fff" ${S(4.5)}/>
  <path d="M202 96H226" ${S(4.5)}/><path d="M204 136H224" ${S(4.5)}/>
  <ellipse cx="214" cy="116" rx="6" ry="9" fill="${GREEN}" opacity="0.85"/>
  <g stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round"><path d="M240 104L250 100"/><path d="M242 122L252 124"/><path d="M234 88L240 80"/></g>
  <path d="M40 46A16 16 0 1 0 58 66A12 12 0 1 1 40 46Z" fill="${LENS}" ${S(4)}/>
  ${star(76, 34, 5, BLUE)}${star(30, 100, 4, BLUE)}`) });


// 11 教室上課
V.push({ name: '上課中', spirit: '站上講台，把會的教出去', desc: '站在黑板旁邊拿指示棒講課，黑板上畫的是 Agent 的三步：你交代、它做、你拿到。', svg: svg(`
  <rect x="14" y="34" width="124" height="96" rx="8" fill="${NAVY}" ${S(5)}/>
  <rect x="22" y="42" width="108" height="80" rx="4" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.15"/>
  <text x="28" y="62" font-family="DM Mono, monospace" font-size="13" font-weight="500" fill="#fff">AI Agent</text>
  <g fill="none" stroke="${LENS}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="38" cy="92" r="10"/><rect x="65" y="82" width="22" height="20" rx="5"/><path d="M104 84L114 92L104 100Z"/><path d="M50 92H62M89 92H100" stroke-dasharray="2 4"/></g>
  <path d="M32 112H66" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/><path d="M32 112H48" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
  <path d="M30 130H122" ${S(5)}/><rect x="96" y="126" width="12" height="5" rx="2" fill="#fff"/>
  <g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M40 130L34 186"/><path d="M112 130L118 186"/></g>
  ${feetAt(162, 200)}
  ${mitt(146, 140, 126, 118)}${mitt(220, 140, 236, 162)}
  <path d="M128 116L88 92" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="88" cy="92" r="3.5" fill="${GREEN}"/>
  ${at(182, 126, 0.78, GLOBE('happy'))}
  ${star(236, 50)}`) });

// 12 珍奶讀書
V.push({ name: '珍奶讀書', spirit: '學習也可以很享受', desc: '一手珍珠奶茶、一手書。台灣人讀書的標準配備，喝完一杯剛好讀完一章。', svg: svg(`
  ${feetAt(104, 144)}
  ${mitt(80, 142, 58, 160)}${mitt(166, 140, 196, 152)}
  ${at(124, 124, 0.86, GLOBE())}
  ${book(48, 166)}
  <path d="M210 124L220 92" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M210 124L220 92" stroke="${BLUE}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M188 130H226L221 178Q220 184 214 184H200Q194 184 193 178Z" fill="#fff" ${S(4.5)}/>
  <path d="M191 148H223L221 178Q220 182 214 182H200Q194 182 193 178Z" fill="${LENS}"/>
  <g fill="${INK}"><circle cx="200" cy="174" r="3.4"/><circle cx="208" cy="176" r="3.4"/><circle cx="216" cy="173" r="3.4"/><circle cx="204" cy="168" r="3.4"/><circle cx="213" cy="166" r="3.4"/></g>
  <path d="M188 130H226" ${S(4.5)}/><path d="M186 130Q207 118 228 130Z" fill="${LENS}" ${S(4)}/>
  <rect x="196" y="140" width="22" height="7" rx="2" fill="#fff"/>${tw(203, 139, 0.15, { fill: BLUE })}
  ${star(40, 60)}`) });

// 13 放天燈
V.push({ name: '放天燈', spirit: '把想學的寫下來，讓它飛', desc: '在平溪放天燈，上面寫一個「學」字。想學會的事寫下來、放出去，就開始了。', svg: svg(`
  ${feetAt(96, 132)}
  ${mitt(78, 124, 62, 96)}${mitt(152, 124, 170, 98)}
  ${at(114, 136, 0.8, GLOBE('happy'))}
  ${dash('M166 90Q176 74 182 70')}
  <path d="M176 26Q200 18 224 26L230 84Q200 94 170 84Z" fill="#fff" ${S(5)}/>
  <path d="M182 34Q200 28 218 34L222 78Q200 84 178 78Z" fill="${LENS}" opacity="0.7"/>
  <text x="200" y="66" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-size="24" font-weight="900" fill="${INK}">學</text>
  <path d="M172 84Q200 94 228 84" ${S(4)}/>
  <ellipse cx="200" cy="92" rx="5" ry="7" fill="${GREEN}" opacity="0.85"/>
  <g transform="translate(232 18) scale(0.42)"><path d="M176 26Q200 18 224 26L230 84Q200 94 170 84Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>
  <g transform="translate(14 22) scale(0.32)"><path d="M176 26Q200 18 224 26L230 84Q200 94 170 84Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round" opacity="0.6"/></g>
  ${star(60, 40, 5, BLUE)}`) });

// 14 環島
V.push({ name: '環島', spirit: '從台灣出發，走遍每個角落', desc: '舉著一張台灣地圖，一條虛線繞著島走一圈。到各縣市上課，就像環島一樣一站一站走。', svg: svg(`
  ${feetAt(98, 138)}
  ${mitt(74, 144, 56, 168)}${mitt(160, 132, 182, 112)}
  ${at(118, 128, 0.84, GLOBE())}
  <rect x="178" y="24" width="64" height="132" rx="10" fill="#fff" ${S(5)}/>
  ${tw(185, 43, 1.58, { fill: BLUE, op: 0.55, ridge: true })}
  <path d="M222 34Q240 40 239 66Q236 104 216 146Q202 152 194 132Q182 100 186 70Q192 38 222 34Z" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2 6"/>
  <g fill="${GREEN}" stroke="#fff" stroke-width="1.6"><circle cx="222" cy="34" r="4"/><circle cx="186" cy="88" r="4"/><circle cx="210" cy="148" r="4"/><circle cx="236" cy="96" r="4"/></g>
  ${paperPlane(188, 116, 0.5, -70)}
  ${star(42, 54)}`) });

// 15 玉山攻頂
V.push({ name: '玉山攻頂', spirit: '一步一步爬上去', desc: '爬上台灣最高的山頂，插上一面旗。再難的東西，一步一步也爬得上去。', svg: `<svg viewBox="0 0 260 212" fill="none" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M6 200L72 132L96 150L150 88L254 200Z" fill="${LENS}" ${S(5)}/>
  <path d="M132 108L150 88L170 110L160 106L150 114L140 104Z" fill="#fff" ${S(4)}/>
  <path d="M58 146L72 132L84 142L76 140L68 146Z" fill="#fff" ${S(3.5)}/>
  <path d="M150 114L168 200M96 150L120 200" stroke="${INK}" stroke-width="2.4" opacity="0.15"/>
  <g class="gm-bob"><g transform="translate(150 89) scale(0.5) translate(-130 -199)">
    ${feetAt(112, 148)}
    <path d="M204 112L214 30" ${S(6)}/><path d="M214 30L262 40L210 56Z" fill="${GREEN}" ${S(5)}/>
    ${mitt(84, 142, 60, 168)}${mitt(178, 116, 204, 96)}
    ${GLOBE('happy')}
  </g>
  </g>
  ${star(40, 40)}${star(226, 60, 5, BLUE)}</svg>` });

VNEW(V);
return V;
}

const cache = {};
const list = (solid) => (cache[solid ? 1 : 0] ||= (SOLID = !!solid, build()));
export const GLOBE_LIST = list(false).map((v, i) => ({ no: i + 1, name: v.name, spirit: v.spirit, desc: v.desc }));

const finish = (s, label, cls, decorative) => s.replace('<svg ', `<svg class="gm ${cls}" ${decorative ? 'aria-hidden="true" focusable="false"' : `aria-label="${label}"`} `);

export const variants = (solid = false) => list(solid).map(v => ({ ...v, svg: finish(v.svg, `地球小旅人：${v.name}`, '', false) }));

export function globe(which = 1, { solid = false, cls = '', label, decorative = false } = {}) {
  const V = list(solid);
  const i = typeof which === 'number' ? which - 1 : V.findIndex(v => v.name === which);
  const v = V[i] || V[0];
  return finish(v.svg, label || `地球小旅人：${v.name}`, cls, decorative);
}

// 只有地球本體＋兩隻腳，裁掉留白，給導覽列與小圖示
export function globeFace({ face = 'smile', solid = false, cls = '', label = '地球小旅人', decorative = false } = {}) {
  SOLID = !!solid;
  const s = `<svg viewBox="52 46 156 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img"><g class="gm-bob">${feetAt(112, 148)}${GLOBE(face)}</g></svg>`;
  return finish(s, label, cls, decorative);
}
