// Card artwork (inline SVG strings) for Next Station Tokyo. Pure functions of a card, no game logic.
// Cards are landscape (viewBox 280 x 200); phones held upright get a tall variant (200 x 280) via artFor(card, true).
// Street cards: pink, with a line-art Tokyo landmark, a symbol sign on a post and flat-vector people and props.
// Metro cards: green with navy bands and the symbol, a cream Yamanote-line platform scene below.
(() => {
  const NAVY = '#2b2263', GREEN = '#62c81c', DGREEN = '#43a516', LGREEN = '#a6e062', CREAM = '#f8f6a0', PINK = '#f66a88',
    LINE = '#f04a6c', RED = '#e8112d', PURPLE = '#7a2a8c', SKY = '#4fb4ea', WHITE = '#fff', YEL = '#ffd84a',
    ORANGE = '#f5a04a', TAXI = '#b9d94a', GREY = '#dfe6e6';
  const SKIN = ['#f6d0ae', '#e3a678', '#9b6545'];
  const FONT = `font-family="'Hiragino Sans','Yu Gothic','Noto Sans JP',Meiryo,sans-serif" font-weight="700"`;
  const r = (v) => Math.round(v * 100) / 100;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // ---------- symbols, on a 100 x 100 grid as bold outlines (like the real cards) ----------
  const S = `fill="none" stroke="${NAVY}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;
  const SHAPE = {
    circle: `<circle cx="50" cy="50" r="27" ${S}/>`,
    triangle: `<polygon points="50,21 80,76 20,76" ${S}/>`,
    square: `<rect x="25" y="25" width="50" height="50" rx="3" ${S}/>`,
    pentagon: `<polygon points="50,19 80,41 69,78 31,78 20,41" ${S}/>`,
  };
  const mini = (shape, x, y) => `<g transform="translate(${x - 15} ${y - 15}) scale(.3)">${SHAPE[shape].replace(/stroke-width="9"/, 'stroke-width="11"')}</g>`;
  // the four symbols joined by a cross: the "any symbol" joker
  const JOKER4 = `<path d="M27 27L73 73M73 27L27 73" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>
    ${[[27, 27], [73, 27], [27, 73], [73, 73]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="19" fill="${WHITE}" stroke="${NAVY}" stroke-width="3"/>`).join('')}
    ${mini('square', 27, 27)}${mini('triangle', 73, 27)}${mini('pentagon', 27, 73)}${mini('circle', 73, 73)}`;
  // a white tile with two green tracks side by side and a magnifier: the Double Rail Track
  const MAPICON = `<rect x="4" y="4" width="92" height="92" rx="20" fill="${WHITE}" stroke="${NAVY}" stroke-width="5"/>
    <path d="M40 86V62L64 38V22" stroke="${GREEN}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62 86V70L80 52" stroke="${LGREEN}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="27" cy="27" r="10" fill="#d6f0fb" stroke="#2a8fd0" stroke-width="4"/><path d="M34 34l8 8" stroke="#2a8fd0" stroke-width="4.5" stroke-linecap="round"/>`;
  // Railway Switch: red tracks forking, with a small purple "+" station
  const SWITCH_ICON = `<rect x="4" y="4" width="92" height="92" rx="20" fill="${WHITE}" stroke="${NAVY}" stroke-width="5"/>
    <path d="M22 84L40 20M36 84L54 20" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
    <path d="M52 84L74 26" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>
    <rect x="58" y="56" width="30" height="30" rx="7" fill="${PURPLE}" stroke="${WHITE}" stroke-width="3"/><path d="M73 62v18M64 71h18" stroke="${WHITE}" stroke-width="3.6" stroke-linecap="round"/>`;
  // the pictogram on the joker cards: [four symbols] ..... [double track], on a 172 x 72 grid
  const jokerRow = (ink) => `<g transform="scale(.72)">${JOKER4}</g><path d="M76 36H98" stroke="${ink}" stroke-width="3.4" stroke-dasharray="3 4.4" stroke-linecap="round"/><g transform="translate(100 0) scale(.72)">${MAPICON}</g>`;
  const ICON = {
    circle: SHAPE.circle, triangle: SHAPE.triangle, square: SHAPE.square, pentagon: SHAPE.pentagon,
    joker: JOKER4,
    switch: `<rect width="100" height="100" fill="${NAVY}"/>${SWITCH_ICON}`,
  };

  // ---------- people ----------
  // A flat pictogram commuter standing on (x, y), about 37 units tall at s = 1.
  // o: c torso, p trousers, k skin index, h hair, s scale, f face left, bag colour, hat colour, wave (arm up)
  const person = (x, y, o = {}) => {
    const { c = RED, p = NAVY, k = 0, h = NAVY, s = 1, f = false, bag, hat, wave } = o;
    return `<g transform="translate(${x} ${y}) scale(${f ? -s : s} ${s})" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-3.2 0V-13M3.2 0V-13" stroke="${p}" stroke-width="3.4" fill="none"/>
      <path d="M-6 -23L-8 -14M${wave ? '6 -24L10 -34' : '6 -23L8 -14'}" stroke="${c}" stroke-width="3.2" fill="none"/>
      <rect x="-6" y="-27" width="12" height="15" rx="4.6" fill="${c}" stroke="${NAVY}" stroke-width="1.2"/>
      ${bag ? `<rect x="6" y="-17" width="7" height="8" rx="1.4" fill="${bag}" stroke="${NAVY}" stroke-width="1"/>` : ''}
      <circle cy="-32" r="5.2" fill="${SKIN[k]}" stroke="${NAVY}" stroke-width="1.2"/>
      <path d="M-5.2 -33Q0 -40.4 5.2 -33Z" fill="${h}"/>
      ${hat ? `<path d="M-8 -35.5H8L0 -43Z" fill="${hat}" stroke="${NAVY}" stroke-width="1"/>` : ''}
    </g>`;
  };

  // ---------- shared props ----------
  const bush = (x, y, w, c = GREEN) => `<path d="M${x} ${y}a${w / 2} ${w * .45} 0 0 1 ${w} 0Z" fill="${c}" stroke="${NAVY}" stroke-width="1.2"/>`;
  const rtree = (x, y, s = 1, c = RED) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-30" width="4" height="30" fill="${NAVY}"/><circle cy="-38" r="15" fill="${c}" stroke="${NAVY}" stroke-width="1.4"/><circle cx="-9" cy="-28" r="9" fill="${c}" stroke="${NAVY}" stroke-width="1.4"/><circle cx="10" cy="-30" r="8" fill="${c}" stroke="${NAVY}" stroke-width="1.4"/></g>`;
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${NAVY}" stroke-width="1.3"><path d="M0 0V-34M0 -18L-8 -26" fill="none" stroke-width="2.4"/><ellipse cx="2" cy="-40" rx="18" ry="6" fill="${RED}"/><ellipse cx="-12" cy="-27" rx="13" ry="4.6" fill="${RED}"/><ellipse cx="12" cy="-24" rx="12" ry="4.4" fill="${RED}"/></g>`;
  const entrance = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-1.6" y="-44" width="3.2" height="22" fill="${NAVY}"/><circle cy="-54" r="11" fill="${SKY}" stroke="${NAVY}" stroke-width="1.6"/><path d="M-5 -49V-58L0 -52L5 -58V-49" stroke="${WHITE}" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="-16" y="-23" width="32" height="8" rx="1.6" fill="${WHITE}" stroke="${NAVY}" stroke-width="1.4"/><path d="M-5 -20L0 -17L5 -20" stroke="${NAVY}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-14" y="-15" width="28" height="15" fill="${CREAM}" stroke="${NAVY}" stroke-width="1.4"/><rect x="-6" y="-12" width="12" height="12" fill="${DGREEN}"/></g>`;
  const taxi = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -4Q0 -12 8 -13L16 -22H38L46 -13Q56 -12 56 -4V0H0Z" fill="${TAXI}" stroke="${NAVY}" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 -13L21 -20H31V-13ZM34 -13V-20H38L43 -13Z" fill="#d9f2fb" stroke="${NAVY}" stroke-width="1"/><rect x="22" y="-26" width="12" height="4" rx="1.4" fill="${YEL}" stroke="${NAVY}" stroke-width="1"/><circle cx="12" cy="0" r="5.4" fill="${NAVY}"/><circle cx="44" cy="0" r="5.4" fill="${NAVY}"/><circle cx="12" cy="0" r="2" fill="${GREY}"/><circle cx="44" cy="0" r="2" fill="${GREY}"/></g>`;
  const tram = (x, y) => `<g transform="translate(${x} ${y})"><rect y="-34" width="54" height="30" rx="6" fill="${SKY}" stroke="${NAVY}" stroke-width="1.6"/><rect x="5" y="-29" width="44" height="12" rx="2" fill="#d9f2fb" stroke="${NAVY}" stroke-width="1.2"/>${range(4, i => `<path d="M${16 + i * 11} -29v12" stroke="${NAVY}" stroke-width="1"/>`)}<rect y="-14" width="54" height="3" fill="${WHITE}"/><circle cx="12" cy="-3" r="4" fill="${NAVY}"/><circle cx="42" cy="-3" r="4" fill="${NAVY}"/><path d="M27 -34V-42M18 -42H36" stroke="${NAVY}" stroke-width="1.6"/></g>`;
  const dino = (x, y) => `<g transform="translate(${x} ${y})" stroke="${NAVY}" stroke-width="1.5" stroke-linejoin="round"><path d="M0 -4Q-6 -6 -12 -2Q-8 -10 0 -14Q-2 -30 8 -36Q18 -40 24 -34L30 -30L24 -26Q20 -26 20 -18Q22 -8 18 0H8L6 -6L2 0Z" fill="${DGREEN}"/><path d="M6 -34L9 -40L12 -35L16 -40L19 -35" fill="${LGREEN}"/><circle cx="20" cy="-34" r="2" fill="${WHITE}"/><path d="M24 -27H30" stroke="${WHITE}" stroke-width="1.4"/></g>`;
  const bear = (x, y) => `<g transform="translate(${x} ${y})" stroke="${NAVY}" stroke-width="1.5"><rect x="-9" y="-16" width="18" height="16" rx="7" fill="#58b8ee"/><circle cx="-7" cy="-33" r="4.4" fill="#58b8ee"/><circle cx="7" cy="-33" r="4.4" fill="#58b8ee"/><circle cy="-26" r="10.5" fill="#58b8ee"/><circle cx="-4" cy="-27" r="1.4" fill="${NAVY}"/><circle cx="4" cy="-27" r="1.4" fill="${NAVY}"/><ellipse cy="-23" rx="3.6" ry="2.4" fill="${WHITE}"/></g>`;
  const balloon = (x, y, c = RED) => `<g transform="translate(${x} ${y})"><path d="M0 0Q-3 14 2 26" stroke="${NAVY}" stroke-width="1" fill="none"/><ellipse cy="-8" rx="7" ry="9" fill="${c}" stroke="${NAVY}" stroke-width="1.3"/></g>`;
  const lantern = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -8V0" stroke="${NAVY}" stroke-width="1"/><ellipse cy="6" rx="4.6" ry="6" fill="${RED}" stroke="${NAVY}" stroke-width="1.1"/><path d="M-3 4h6M-3.4 8h6.8" stroke="${NAVY}" stroke-width=".8"/></g>`;
  const bike = (x, y) => `<g transform="translate(${x} ${y})" stroke="${NAVY}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="-10" cy="-8" r="8"/><circle cx="12" cy="-8" r="8"/><path d="M-10 -8L-2 -20H8L12 -8M-2 -20L2 -8L-10 -8M8 -20L6 -24H10"/></g>`;
  const arrows = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-1.6" y="-34" width="3.2" height="34" fill="${NAVY}"/><path d="M-1 -32H20L26 -27L20 -22H-1Z" fill="${RED}" stroke="${NAVY}" stroke-width="1.3" stroke-linejoin="round"/><path d="M1 -19H-20L-26 -14L-20 -9H1Z" fill="${RED}" stroke="${NAVY}" stroke-width="1.3" stroke-linejoin="round"/></g>`;
  const umbrella = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -8V0" stroke="${NAVY}" stroke-width="1.2"/><path d="M-14 -8Q0 -22 14 -8Z" fill="${LGREEN}" stroke="${NAVY}" stroke-width="1.3" stroke-linejoin="round"/></g>`;

  // ---------- Street cards ----------
  const GY = 188;   // ground line of the street scenes
  const LA = `fill="none" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const F = `fill="${PINK}"`;   // opaque fill, so a shape hides the lines behind it
  const ticks = (x0, x1, y, h, step) => { let d = ''; for (let x = x0; x <= x1 + .01; x += step) d += `M${r(x)} ${y}v${h}`; return `<path d="${d}"/>`; };
  const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0H30Q34 0 33 -4Q32 -8 27 -7Q26 -14 19 -13Q15 -19 9 -15Q3 -16 3 -9Q-3 -9 -2 -4Q-2 0 0 0Z"/>`;
  // a row of faint skyline blocks
  const city = (x0, x1, seed = 3) => {
    let out = '', x = x0, n = seed;
    while (x < x1) {
      n = (n * 37 + 11) % 97; const w = 14 + (n % 4) * 5, h = 30 + (n % 7) * 9;
      out += `<rect x="${x}" y="${GY - 38 - h}" width="${w}" height="${h + 38}" ${F}/>` + ticks(x + 4, x + w - 3, GY - 32 - h, 4, 5) + ticks(x + 4, x + w - 3, GY - 22 - h, 4, 5);
      x += w + 2;
    }
    return out;
  };
  const tiers = (cx, y, n, w0, dh) => range(n, i => { const w = w0 - i * (w0 / (n + 1)) , yy = y - i * dh; return `<path d="M${r(cx - w / 2 - 4)} ${yy}Q${cx} ${yy - 6} ${r(cx + w / 2 + 4)} ${yy}L${r(cx + w / 2)} ${yy - dh + 3}H${r(cx - w / 2)}Z" ${F}/>`; });

  const MON = {
    circle: () => `<circle cx="150" cy="72" r="28"/><path d="M52 150L124 86Q150 68 176 86L248 150Z" ${F}/><path d="M124 86L134 92L142 84L152 92L162 84L176 86"/>
      <path d="M186 150V112M212 150V112M178 108Q199 114 220 108M183 120H215" stroke-width="2"/>`,
    triangle: () => `<path d="M84 150V128H236V150" ${F}/><path d="M80 128Q160 112 240 128L230 116Q160 100 90 116Z" ${F}/><path d="M100 116V100H220V116" ${F}/><path d="M96 100Q160 78 224 100L212 88Q160 70 108 88Z" ${F}/>
      ${ticks(96, 226, 130, 18, 14)}<path d="M150 88Q160 66 170 88"/>${tiers(258, 150, 5, 36, 18)}`,
    square: () => `${city(40, 112, 5)}${city(188, 262, 9)}<g stroke-width="1.6"><rect x="116" y="26" width="18" height="76" ${F}/>${range(5, i => `<text x="125" y="${40 + i * 13}" text-anchor="middle" font-size="11" ${FONT} fill="${LINE}" stroke="none">${'レストラン'[i]}</text>`)}</g>`,
    pentagon: () => `<path d="M20 124Q70 70 140 118Q210 70 262 124"/><path d="M0 130H280" stroke-width="2"/>${ticks(34, 106, 112, 18, 9)}${ticks(176, 250, 112, 18, 9)}
      <rect x="66" y="70" width="8" height="64" ${F}/><rect x="204" y="70" width="8" height="64" ${F}/><path d="M62 70H78M200 70H216"/><path d="M20 150V130M262 150V130"/>`,
    switch: () => `${city(30, 100, 2)}<path d="M96 150L110 74L116 46L120 24L124 46L130 74L144 150" ${F}/><path d="M104 108H136M100 126H140M110 74H130"/><path d="M104 108L136 126M136 108L104 126"/><rect x="106" y="66" width="28" height="8" ${F}/><rect x="108" y="98" width="24" height="8" ${F}/><path d="M120 24V10"/>
      ${tiers(232, 150, 4, 34, 18)}`,
    joker: () => `${city(26, 100, 7)}<path d="M196 150L200 70L202 40L206 150" ${F}/><path d="M198 100L205 110M205 100L198 110" /><ellipse cx="201" cy="62" rx="12" ry="4.4" ${F}/><ellipse cx="201" cy="44" rx="8" ry="3.4" ${F}/><path d="M201 36V14"/>
      ${city(226, 276, 4)}`,
  };
  const lineArt = (c) => `<g ${LA}>${cloud(18, 40, .8)}${cloud(232, 30, .9)}${MON[c.shape]()}</g>`;
  const person2 = (x, o) => person(x, GY, { s: 1.22, ...o });
  const CAST = {
    circle: () => `${bush(52, GY, 54, GREEN)}${dino(112, GY)}${person2(86, { c: PURPLE, k: 1, bag: YEL })}${tram(170, GY)}${rtree(244, GY, 1.1)}${bush(214, GY, 46, DGREEN)}`,
    triangle: () => `${lantern(150, 100)}${lantern(168, 104)}${lantern(186, 100)}${bush(40, GY, 60, PURPLE)}${bush(72, GY, 40, GREEN)}${person2(110, { c: SKY, k: 0, hat: null })}${person2(138, { c: '#ffd84a', k: 2, bag: NAVY })}${pine(236, GY, 1.2)}${bush(180, GY, 50, GREEN)}`,
    square: () => `${bear(104, GY)}${balloon(122, GY - 42, RED)}${balloon(130, GY - 48, PURPLE)}${person2(84, { c: WHITE, k: 1 })}${bush(40, GY, 56, PURPLE)}${entrance(194, GY)}${bush(224, GY, 60, RED)}`,
    pentagon: () => `${bush(40, GY, 56, GREEN)}${taxi(80, GY)}${person2(168, { c: SKY, k: 0, wave: true })}${umbrella(190, GY - 40)}${person2(192, { c: '#c8f0a8', k: 0, s: 1.1 })}${entrance(236, GY)}${bush(206, GY, 40, PURPLE)}`,
    switch: () => `${bush(40, GY, 56, GREEN)}${arrows(82, GY)}${person2(128, { c: SKY, k: 0, bag: YEL })}${person2(150, { c: PURPLE, k: 1, bag: WHITE })}${entrance(210, GY)}${rtree(256, GY, 1)}`,
    joker: () => `${bush(36, GY, 56, PURPLE)}${bike(130, GY)}${person(130, GY - 7, { c: SKY, s: 1.1 })}${person2(176, { c: RED, bag: YEL, k: 1 })}${pine(248, GY, 1.2)}${bush(150, GY, 40, GREEN)}`,
  };
  // the symbol sign on a post
  const signFace = (c, x, y, rad) => {
    const k = rad / 34;
    if (c.shape === 'switch') return `<g transform="translate(${r(x - 34 * k)} ${r(y - 34 * k)}) scale(${r(.68 * k)})">${SWITCH_ICON}</g>`;
    return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${WHITE}" stroke="${NAVY}" stroke-width="${r(5.4 * k)}"/><g transform="translate(${r(x - 26 * k)} ${r(y - 26 * k)}) scale(${r(.52 * k)})">${ICON[c.shape]}</g>`;
  };
  const signPost = (c, x, y, rad, ground) => `<rect x="${x - 2.2}" y="${y}" width="4.4" height="${ground - y}" fill="${NAVY}"/>${signFace(c, x, y, rad)}`;
  const kerb = (w, y, h) => `<rect y="${y}" width="${w}" height="2" fill="${NAVY}"/><rect y="${y + 2}" width="${w}" height="${h}" fill="${SKY}"/>`;

  const jokerStreet = (portrait) => {
    const scene = `${lineArt({ shape: 'joker' })}${CAST.joker()}`;
    if (portrait) {
      return `<rect width="200" height="280" fill="${PINK}"/>
        <g transform="translate(-44 93) scale(.92)">${scene}</g>
        <g transform="translate(14 22)">${jokerRow(NAVY)}</g><rect x="22" y="94" width="4" height="170" fill="${NAVY}"/>
        ${kerb(200, 266, 14)}`;
    }
    return `<rect width="280" height="200" fill="${PINK}"/>${scene}
      <g transform="translate(40 18) scale(1.2)">${jokerRow(NAVY)}</g><rect x="56" y="100" width="4.4" height="${GY - 100}" fill="${NAVY}"/>
      ${kerb(280, GY, 10)}`;
  };
  const streetArt = (c, portrait) => {
    if (c.shape === 'joker') return jokerStreet(portrait);
    const scene = `${lineArt(c)}${CAST[c.shape]()}`;
    if (portrait) {   // 200 x 280: the sign up in the sky on a tall post
      return `<rect width="200" height="280" fill="${PINK}"/><g ${LA}>${cloud(70, 28, .7)}${cloud(130, 50, .9)}</g>
        <g transform="translate(-44 93) scale(.92)">${scene}</g>
        ${kerb(200, 266, 14)}${signPost(c, 34, 58, 29, 266)}`;
    }
    return `<rect width="280" height="200" fill="${PINK}"/>${scene}${signPost(c, 44, 84, 34, GY)}${kerb(280, GY, 10)}`;
  };

  // ---------- Metro cards: green with navy bands and the symbol, a cream platform scene below ----------
  const FY = 176;   // feet line on the platform
  const mapBoard = (x, y, w = 96) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="26" rx="2.4" fill="${WHITE}" stroke="${NAVY}" stroke-width="1.6"/><rect x="2" y="2" width="22" height="22" fill="${NAVY}"/><circle cx="12" cy="9" r="3" fill="${GREEN}"/><circle cx="12" cy="18" r="3" fill="${RED}"/><circle cx="34" cy="13" r="8" fill="${SKY}" stroke="${NAVY}" stroke-width="1.2"/>
    <path d="M${w - 6} 20L${w - 20} 14L${w - 32} 8H48M${w - 20} 14L${w - 28} 21H54" stroke="${RED}" stroke-width="1.6" fill="none"/></g>`;
  const signs = (x, y) => `<g transform="translate(${x} ${y})"><rect width="22" height="34" fill="${GREEN}" stroke="${NAVY}" stroke-width="1.4"/><rect x="22" width="22" height="34" fill="${RED}" stroke="${NAVY}" stroke-width="1.4"/>
    <circle cx="11" cy="17" r="8" fill="${WHITE}"/><circle cx="33" cy="17" r="8" fill="${WHITE}"/><text x="11" y="15" text-anchor="middle" font-size="6.4" ${FONT} fill="${NAVY}">山</text><text x="11" y="22" text-anchor="middle" font-size="6.4" ${FONT} fill="${NAVY}">の手</text>
    <text x="33" y="15" text-anchor="middle" font-size="6.4" ${FONT} fill="${RED}">地下</text><text x="33" y="22" text-anchor="middle" font-size="6.4" ${FONT} fill="${RED}">鉄</text></g>`;
  const escalator = (x, flip) => `<g transform="translate(${x} 0) scale(${flip ? -1 : 1} 1)"><path d="M0 ${FY}L56 104H70L16 ${FY}Z" fill="${GREY}" stroke="${NAVY}" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 ${FY - 8}L60 100" stroke="${GREEN}" stroke-width="4" stroke-linecap="round"/>${range(5, i => `<path d="M${6 + i * 10} ${FY - 8 - i * 14}L${10 + i * 10} ${FY - 4 - i * 14}" stroke="${NAVY}" stroke-width="1"/>`)}</g>`;
  const bench = (x, w = 38) => `<g transform="translate(${x} ${FY})"><path d="M3 0V-8M${w - 3} 0V-8" stroke="${NAVY}" stroke-width="1.6"/><rect y="-12" width="${w}" height="4.4" rx="1.6" fill="${YEL}" stroke="${NAVY}" stroke-width="1"/></g>`;
  const bin = (x) => `<g transform="translate(${x} ${FY})"><rect x="-5" y="-15" width="10" height="15" rx="1.6" fill="${SKY}" stroke="${NAVY}" stroke-width="1.2"/><path d="M-5 -10H5" stroke="${WHITE}" stroke-width="1.2"/></g>`;
  const ticketMachine = (x) => `<g transform="translate(${x} ${FY})"><rect x="-10" y="-46" width="20" height="46" rx="2" fill="#2a8fd0" stroke="${NAVY}" stroke-width="1.6"/><rect x="-6" y="-42" width="12" height="12" rx="1.4" fill="#d6f0fb" stroke="${NAVY}" stroke-width="1"/><rect x="-5" y="-26" width="10" height="3" fill="${NAVY}"/><rect x="-5" y="-19" width="10" height="3" fill="${NAVY}"/></g>`;
  const sumo = (x) => `<g transform="translate(${x} ${FY})" stroke="${NAVY}" stroke-width="1.3"><path d="M-6 0V-10M6 0V-10" stroke-width="4"/><ellipse cy="-22" rx="14" ry="13" fill="${SKIN[0]}"/><path d="M-13 -16Q0 -6 13 -16V-12Q0 -2 -13 -12Z" fill="${PURPLE}"/><circle cy="-40" r="6" fill="${SKIN[0]}"/><path d="M-5 -42Q0 -50 5 -42Z" fill="${NAVY}"/><circle cy="-49" r="2.4" fill="${NAVY}"/></g>`;
  const samurai = (x) => `<g transform="translate(${x} ${FY})"><path d="M-5 0V-12M5 0V-12" stroke="${NAVY}" stroke-width="3.4"/><rect x="-8" y="-28" width="16" height="17" rx="5" fill="${RED}" stroke="${NAVY}" stroke-width="1.3"/><circle cy="-33" r="5.4" fill="${SKIN[0]}" stroke="${NAVY}" stroke-width="1.2"/><path d="M-7 -36L-11 -44M7 -36L11 -44" stroke="${NAVY}" stroke-width="2.2"/><path d="M-6 -35Q0 -42 6 -35Z" fill="${NAVY}"/></g>`;
  const train = () => `<g><rect x="10" y="106" width="262" height="72" rx="16" fill="${WHITE}"/>
    <rect x="10" y="141" width="262" height="9" fill="${GREEN}"/><rect x="10" y="153" width="262" height="3.4" fill="${LGREEN}"/><rect x="10" y="162" width="262" height="2" fill="${NAVY}"/>
    ${range(5, i => `<rect x="${24 + i * 40}" y="116" width="30" height="20" rx="5" fill="${PURPLE}" stroke="${NAVY}" stroke-width="1.6"/>`)}<rect x="226" y="112" width="40" height="26" rx="7" fill="${PURPLE}" stroke="${NAVY}" stroke-width="2"/>
    <rect x="10" y="106" width="262" height="72" rx="16" fill="none" stroke="${NAVY}" stroke-width="3"/><circle cx="40" cy="178" r="8" fill="${NAVY}"/><circle cx="240" cy="178" r="8" fill="${NAVY}"/></g>`;

  const SCENE = {
    circle: () => `${mapBoard(36, 100)}${bench(40)}${person(52, FY - 2, { c: SKY, s: 1.1 })}${person(78, FY - 2, { c: RED, k: 1, s: 1.1 })}${person(24, FY, { c: '#2a8fd0', hat: NAVY, bag: YEL, s: 1.15 })}${escalator(196)}${person(206, FY - 28, { c: WHITE, s: .9, bag: RED })}${samurai(262)}${bin(176)}`,
    triangle: () => `${mapBoard(26, 100)}${person(36, FY, { c: PURPLE, s: 1.15 })}${person(60, FY, { c: SKY, s: .8 })}${person(82, FY, { c: RED, k: 1, s: 1.15, bag: YEL })}${bench(104, 34)}${person(122, FY - 4, { c: '#2a8fd0', s: 1.05 })}${signs(178, FY - 44)}${bin(236)}${person(256, FY, { c: GREEN, k: 2, s: 1.15 })}`,
    square: () => `${escalator(14)}${signs(76, FY - 44)}${person(148, FY, { c: NAVY, p: NAVY, s: 1.15, bag: YEL })}${sumo(190)}${ticketMachine(246)}${person(266, FY, { c: RED, k: 1, s: 1.1, f: true })}`,
    pentagon: () => `${person(34, FY, { c: RED, s: 1.15, bag: YEL })}${person(60, FY, { c: PURPLE, k: 1, s: 1.15, hat: YEL })}${person(88, FY, { c: SKY, s: 1.05 })}${person(110, FY - 2, { c: GREEN, s: .8 })}${bench(80, 40)}${signs(154, FY - 44)}${ticketMachine(228)}${person(248, FY, { c: RED, k: 2, s: 1.15, f: true })}${bin(266)}`,
    joker: () => train(),
  };
  const PORTRAIT = { circle: [30, .9], triangle: [26, .9], square: [60, .9], pentagon: [20, .9], joker: [20, .72] };   // [first x shown, scale]
  const platform = (w, top, edge) => `<rect y="${top}" width="${w}" height="${edge - top}" fill="${CREAM}"/>
    <rect y="${top + 6}" width="${w}" height="2.4" fill="${RED}"/><rect y="${top + 12}" width="${w}" height="1.6" fill="${ORANGE}"/>
    <rect y="${edge}" width="${w}" height="3" fill="${NAVY}"/><rect y="${edge + 3}" width="${w}" height="2" fill="${WHITE}"/>`;
  const bands = (w, y0, thick, y1) => `<rect y="${y0}" width="${w}" height="${thick}" fill="${NAVY}"/><rect y="${y1}" width="${w}" height="5" fill="${NAVY}"/>`;
  const metroArt = (c, portrait) => {
    const joker = c.shape === 'joker';
    if (portrait) {   // 200 x 280: bands and sign on top, the platform scene below
      const [ox, s] = PORTRAIT[c.shape], ty = 150 - 84 * s;
      const top = joker
        ? `<g transform="translate(8 38) scale(.65)">${jokerRow(WHITE)}</g>`
        : `<circle cx="100" cy="66" r="42" fill="${WHITE}" stroke="${NAVY}" stroke-width="6"/><g transform="translate(66 32) scale(.68)">${ICON[c.shape]}</g>`;
      return `<rect width="200" height="280" fill="${GREEN}"/>${bands(200, 48, joker ? 46 : 38, 112)}
        ${platform(200, 130, 258)}
        <g transform="translate(${r(-ox * s)} ${r(ty)}) scale(${s})">${SCENE[c.shape]()}</g>${top}`;
    }
    const sign = joker
      ? `<g transform="translate(46 8) scale(1.0)">${jokerRow(WHITE)}</g>`
      : `<circle cx="140" cy="44" r="31" fill="${WHITE}" stroke="${NAVY}" stroke-width="5"/><g transform="translate(116 20) scale(.48)">${ICON[c.shape]}</g>`;
    return `<rect width="280" height="200" fill="${GREEN}"/>${bands(280, 34, 22, 70)}
      ${platform(280, 84, 184)}${SCENE[c.shape]()}${sign}`;
  };

  const artCache = new Map();
  const drawCard = (c, portrait) => `<svg aria-hidden="true" viewBox="0 0 ${portrait ? '200 280' : '280 200'}" preserveAspectRatio="xMidYMid slice">${c.kind === 'street' ? streetArt(c, portrait) : metroArt(c, portrait)}</svg>`;
  // portrait: the tall layout used on phones held upright
  const artFor = (c, portrait = false) => {
    const key = `${c.kind}:${c.shape}:${portrait ? 'p' : 'l'}`;
    if (!artCache.has(key)) artCache.set(key, drawCard(c, portrait));
    return artCache.get(key);
  };

  window.NSTArt = { ICON, artFor };
})();
