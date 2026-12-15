/**
 * The sheet's drawings. One pen: round caps, an even line in the text colour, shapes filled with
 * the ground they stand on (`--ground`), so every drawing works on white, pale violet and violet.
 * Orange marks only the thing to press.
 */

const TILE =
  "M73.34 16 H182.66 C211.33 16 240 44.67 240 73.34 V182.66 C240 211.33 211.33 240 182.66 240 H73.34 C44.67 240 16 211.33 16 182.66 V73.34 C16 44.67 44.67 16 73.34 16 Z";
const EYE = (x: number) =>
  `M${x} 104 A44 44 0 0 0 ${x + 16.61} 138.44 L${x + 7.37} 154.44 A6.5 6.5 0 0 0 ${x + 18.63} 160.94 L${x + 27.87} 144.94 A44 44 0 0 0 ${x + 37.5} 147.52 L${x + 37.5} 166 A6.5 6.5 0 0 0 ${x + 50.5} 166 L${x + 50.5} 147.52 A44 44 0 0 0 ${x + 60.13} 144.94 L${x + 69.37} 160.94 A6.5 6.5 0 0 0 ${x + 80.63} 154.44 L${x + 71.39} 138.44 A44 44 0 0 0 ${x + 88} 104 A10 10 0 0 0 ${x + 68} 104 A24 24 0 0 1 ${x + 20} 104 A10 10 0 0 0 ${x} 104 Z`;
const EYES = `${EYE(34)} ${EYE(134)}`;
const WORD =
  "M224 76 V176 A32 32 0 0 0 256 208 H264 M204 120 H260 M292 120 V160 A48 48 0 0 0 388 160 V120 M388 160 V208 M428 208 V120 M428 168 A48 48 0 0 1 476 120 H484 M524 120 V160 A48 48 0 0 0 620 160 V120 M620 160 V208";

const GROUND = "var(--ground,#fff)";
const INK = "currentColor";
const GO = "var(--go)";

/** The pen: a line of width `w` around a shape filled with `fill`. Where a drawing shows small,
 *  `--pen` thickens its lines, so they stay as strong as the rules beside them. */
const pen = (w = 5, fill = "none", ink = INK) =>
  `style="fill:${fill};stroke:${ink};stroke-width:calc(${w}px * var(--pen,1));stroke-linecap:round;stroke-linejoin:round"`;
const path = (d: string, w = 5, fill = "none", ink = INK) => `<path d="${d}" ${pen(w, fill, ink)}/>`;
const line = (d: string, w = 5) => path(d, w);
const box = (x: number, y: number, w: number, h: number, r: number, fill = "none", s = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${pen(s, fill)}/>`;
const dot = (x: number, y: number, r: number, fill = INK) =>
  `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill}"/>`;
const ring = (x: number, y: number, r: number, w = 5, fill = "none") =>
  `<circle cx="${x}" cy="${y}" r="${r}" ${pen(w, fill)}/>`;
const at = (x: number, y: number, s: number, body: string, cls = "") =>
  `<g transform="translate(${x} ${y}) scale(${s})"${cls && ` class="${cls}"`}>${body}</g>`;

/** Turu's tile: the logo's symbol, `w` wide. */
const tile = (x: number, y: number, w: number, body = INK, eyes = GROUND) => {
  const k = w / 224;
  return at(
    x - 16 * k,
    y - 16 * k,
    k,
    `<path d="${TILE}" style="fill:${body}"/><path class="eyes" d="${EYES}" style="fill:${eyes}"/>`,
  );
};

/** Turu up and about: the tile with legs, and a sword unless `sword` is false. */
const turu = (x: number, y: number, w: number, sword = true) => {
  const s = w * 0.07;
  const legs = line(
    `M${x + w * 0.3} ${y + w} v${w * 0.3} h${-w * 0.1} M${x + w * 0.7} ${y + w} v${w * 0.3} h${w * 0.1}`,
    s,
  );
  const arm = sword
    ? `<g class="sword" style="transform-origin:${x + w * 0.96}px ${y + w * 0.62}px">${line(
        `M${x + w} ${y + w * 0.6} L${x + w * 1.3} ${y + w * 0.45} M${x + w * 1.22} ${y + w * 0.3} L${x + w * 1.44} ${y + w * 0.52} M${x + w * 1.3} ${y + w * 0.42} L${x + w * 1.75} ${y - w * 0.12}`,
        s,
      )}</g>`
    : "";
  return `<g class="turu">${legs}${arm}${tile(x, y, w)}</g>`;
};

/** A slime. It frowns while Turu farms it, and smiles when the line drops. */
const slime = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    `${path("M-40 0 C-48 -60 -20 -66 0 -66 S48 -60 40 0Z", 5 / s, GROUND)}${line("M-13 -36 v5 M13 -36 v5", 5 / s)}<g class="frown">${line("M-9 -14 q9 -8 18 0", 5 / s)}</g><g class="smile">${line("M-11 -19 q11 12 22 0", 5 / s)}</g>`,
    "slime",
  );

const phone = (x: number, y: number, w: number, h: number, body = "", s = 5) =>
  box(x, y, w, h, w * 0.13, GROUND, s) +
  line(`M${x + w * 0.4} ${y + Math.max(8, w * 0.07)} h${w * 0.2}`, s * 0.8) +
  body;

const laptop = (x: number, y: number, s: number, body = "", w = 5) =>
  at(
    x,
    y,
    s,
    `${box(36, 0, 240, 156, 14, GROUND, w / s)}${path("M0 184 H312 L292 156 H20Z", w / s, GROUND)}${body}`,
  );

const bed = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    `${line("M0 -60 V90 M0 56 H230 M230 14 V90", 5 / s)}${`<rect x="10" y="4" width="62" height="24" rx="12" ${pen(5 / s, GROUND)}/>`}${path("M0 28 H70 C92 28 88 -8 120 -8 H206 Q230 -8 230 20 V56 H0Z", 5 / s, GROUND)}${ring(58, -10, 21, 5 / s, GROUND)}<g class="asleep">${line("M48 -8 q5 6 10 0 M63 -8 q5 6 9 0", 4 / s)}</g><g class="awake">${dot(54, -10, 2.8)}${dot(67, -10, 2.8)}${line("M54 -1 q7 6 13 0", 3.4 / s)}</g>`,
  );

/** The bed drawn long, to lie beside the headline: `len` is its length. */
const longBed = (x: number, y: number, s: number, len: number) =>
  bed(x, y, s)
    .replace("M0 56 H230 M230 14 V90", `M0 56 H${len} M${len} 14 V90`)
    .replace("H206 Q230 -8 230 20", `H${len - 24} Q${len} -8 ${len} 20`);

const moon = (x: number, y: number, s: number) =>
  at(x, y, s, `<path d="M10 -24 a26 26 0 1 0 18 38 a22 22 0 0 1 -18 -38z" style="fill:${INK}"/>`, "moon");
const sun = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    `${dot(0, 0, 15)}${line("M0 -25 v-7 M0 25 v7 M-25 0 h-7 M25 0 h7 M-18 -18 l-5 -5 M18 18 l5 5 M-18 18 l-5 5 M18 -18 l5 -5", 5 / s)}`,
    "sun",
  );
const waves = (x: number, y: number, s: number) =>
  at(x, y, s, line("M0 20 q30 40 0 84 M28 0 q50 62 0 124", 6 / s), "waves");
const cut = (x: number, y: number, s: number) =>
  at(x, y, s, line("M-16 -16 L16 16 M16 -16 L-16 16", 9 / s), "cut");
const play = (x: number, y: number, r: number) =>
  `${dot(x, y, r, GO)}<path d="M${x - r * 0.28} ${y - r * 0.48} V${y + r * 0.48} L${x + r * 0.52} ${y}Z" style="fill:#fff;stroke:#fff;stroke-width:${r * 0.08};stroke-linejoin:round"/>`;
const tick = (x: number, y: number, s: number, ink = INK) =>
  path(`M${x - 13 * s} ${y} l${9 * s} ${10 * s} l${18 * s} ${-21 * s}`, 5 * s, "none", ink);
const down = (x: number, y: number, s: number, ink = "#fff") =>
  path(
    `M${x} ${y - 10 * s} v${19 * s} m${-9 * s} ${-8 * s} l${9 * s} ${9 * s} l${9 * s} ${-9 * s}`,
    4.5 * s,
    "none",
    ink,
  );
const hand = path(
  "M236 388 C250 340 238 306 222 266 q-6 -18 8 -24 q14 -4 21 13 l14 36 q10 -14 24 -4 q12 -10 24 2 q14 -6 20 10 l14 50 q4 18 -6 40",
  5,
  GROUND,
);
const lens = (x: number, y: number, s: number, w = 5) =>
  at(
    x,
    y,
    s,
    `${line("M50 50 L96 92", (w * 2.6) / s)}${ring(0, 0, 68, w / s, GROUND)}${line("M-32 -20 H32 M-32 2 H18 M-32 24 H28", w / s)}`,
  );
const server = (x: number, y: number, w: number, rows = 3) =>
  Array.from({ length: rows }, (_, i) => {
    const top = y + i * (w * 0.27);
    return `${box(x, top, w, w * 0.22, w * 0.04, GROUND)}${dot(x + w * 0.1, top + w * 0.11, w * 0.025)}${dot(x + w * 0.19, top + w * 0.11, w * 0.025)}${line(`M${x + w * 0.5} ${top + w * 0.11} H${x + w * 0.88}`)}`;
  }).join("");

/** Each drawing: the size of its sheet and what's on it. */
const ART = {
  // The five steps
  downloadPhone: [
    354,
    400,
    phone(
      90,
      10,
      174,
      330,
      `${tile(122, 70, 110)}<rect x="114" y="216" width="126" height="44" rx="9" style="fill:${GO}"/>${down(177, 238, 1)}`,
    ) + hand,
  ],
  downloadLaptop: [
    360,
    230,
    laptop(
      24,
      22,
      1,
      `${tile(114, 16, 84)}<rect x="104" y="112" width="104" height="30" rx="8" style="fill:${GO}"/>${down(156, 127, 0.75)}`,
      6,
    ),
  ],
  login: [
    300,
    230,
    box(30, 12, 240, 206, 16, GROUND, 6) +
      box(60, 46, 180, 40, 8, "none", 6) +
      box(60, 102, 180, 40, 8, "none", 6) +
      `<rect x="57" y="160" width="96" height="34" rx="8" style="fill:${INK}"/>` +
      line("M78 66 h56", 6) +
      [80, 98, 116, 134].map((x) => dot(x, 122, 5)).join(""),
  ],
  find: [300, 230, lens(130, 96, 1.12, 6)],
  start: [300, 230, play(150, 112, 92) + path("M214 168 l17 58 13 -20 24 -2z", 6, GROUND)],
  startPhone: [300, 290, play(138, 106, 92) + `<g transform="translate(-66 -100)">${hand}</g>`],
  // Features
  tabs: [
    620,
    290,
    box(40, 14, 540, 262, 26, GROUND, 6) +
      line("M60 122 v46", 5) +
      line("M256 14 V276", 5) +
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => tile(84 + (i % 3) * 54, 70 + Math.floor(i / 3) * 54, 42))
        .join("") +
      turu(304, 108, 96) +
      slime(518, 232, 0.8) +
      line("M256 233 H580", 5),
  ],
  army: [
    620,
    222,
    turu(40, 32, 136) +
      turu(300, 108, 78, false) +
      turu(404, 108, 78, false) +
      turu(508, 108, 78, false) +
      line("M16 210 H612", 5),
  ],
  lite: [
    520,
    356,
    server(70, 118, 300, 3) + tile(136, 28, 88) + moon(452, 66, 1.4) + line("M10 349 H510", 5),
  ],
  // Page openers and step marks
  desktop: [320, 200, laptop(20, 14, 0.9, tile(114, 34, 84))],
  android: [320, 200, phone(112, 10, 96, 180, tile(130, 58, 60)) + waves(228, 60, 0.6)],
  mas: [
    320,
    200,
    phone(
      112,
      10,
      96,
      180,
      `${tile(130, 46, 60)}${path("M142 136 l6 -16 h24 l6 16z", 4, GROUND)}${line("M150 111 l-4 -7 M160 109 v-8 M170 111 l4 -7", 3.5)}`,
    ),
  ],
  server: [320, 200, server(70, 60, 180, 3) + tile(112, 10, 44)],
  library: [320, 200, lens(144, 84, 0.95)],
  scheduler: [
    320,
    200,
    [0, 1, 2]
      .map(
        (i) =>
          box(70, 18 + i * 58, 190, 44, 9, GROUND) + line(`M${128} ${40 + i * 58} H${[222, 198, 212][i]}`),
      )
      .join("") +
      tick(96, 42, 0.7) +
      `<path d="M91 89 v18 l15 -9z" style="fill:${INK};stroke:${INK};stroke-width:3;stroke-linejoin:round"/>` +
      ring(98, 156, 8, 4) +
      line("M284 40 V150 m-10 -10 l10 12 l10 -12"),
  ],
  daily: [
    320,
    200,
    box(82, 26, 156, 156, 14, GROUND) +
      line("M82 66 H238 M118 14 V38 M202 14 V38") +
      [0, 1, 2, 3, 4, 5]
        .map((i) => {
          const x = 116 + (i % 3) * 44;
          const y = 96 + Math.floor(i / 3) * 46;
          return i < 4 ? tick(x - 1, y + 1, 0.7) : ring(x, y, 8, 4);
        })
        .join(""),
  ],
  butler: [320, 200, turu(40, 40, 82) + turu(222, 84, 50, false) + line("M20 148 H300")],
  monitor: [
    320,
    200,
    phone(
      36,
      10,
      96,
      180,
      [0, 1, 2]
        .map((i) => dot(58, 56 + i * 40, 6) + line(`M74 ${56 + i * 40} H${[112, 104, 114][i]}`, 4.5))
        .join(""),
    ) + bed(158, 98, 0.62),
  ],
  agent: [
    320,
    200,
    path(
      "M40 24 H222 Q238 24 238 40 V92 Q238 108 222 108 H92 L66 134 V108 H40 Q24 108 24 92 V40 Q24 24 40 24Z",
      5,
      GROUND,
    ) +
      line("M54 52 H206 M54 78 H160") +
      tile(214, 112, 74),
  ],
  fix: [
    320,
    200,
    at(0, 0, 1, `<g transform="rotate(90 160 110)">${turu(112, 84, 84, false)}</g>`) +
      line("M30 190 H290") +
      line("M250 40 q0 -16 15 -16 q15 0 15 14 q0 11 -15 18 v8") +
      dot(265, 80, 4),
  ],
  privacy: [320, 200, path("M124 86 V58 a36 36 0 0 1 72 0 V86", 5) + tile(102, 76, 116)],
  write: [
    320,
    200,
    box(46, 22, 228, 156, 14, GROUND) + line("M108 72 l-28 28 l28 28 M212 72 l28 28 l-28 28 M176 64 l-32 72"),
  ],
  api: [
    320,
    200,
    tile(30, 56, 88) +
      line("M134 84 H214 m-14 -14 l14 14 l-14 14 M214 124 H134 m14 -14 l-14 14 l14 14") +
      server(230, 66, 64, 3).replace(/calc\(5px/g, "calc(4px"),
  ],
  build: [
    320,
    200,
    path("M70 88 L160 52 L250 88 V158 L160 190 L70 158Z", 5, GROUND) +
      line("M70 88 L160 122 L250 88 M160 122 V190") +
      tile(132, 12, 56),
  ],
  bedtime: [460, 210, bed(30, 100, 1.1) + moon(392, 40, 1)],
  turuHead: [88, 88, tile(6, 6, 76)],
  // Marks for a tutorial's steps, 88 across
  markPhone: [88, 88, phone(22, 4, 44, 80, tile(29, 28, 30))],
  markLaptop: [88, 88, box(14, 14, 60, 42, 6, GROUND) + line("M4 70 H84 L76 56 H12Z") + tile(34, 25, 20)],
  markOpen: [
    88,
    88,
    path("M12 34 L44 22 L76 34 V66 L44 78 L12 66Z", 5, GROUND) +
      line("M12 34 L44 46 L76 34 M44 46 V78 M44 10 v-4"),
  ],
  markLogin: [88, 88, box(8, 14, 72, 60, 8, GROUND) + line("M22 32 h44 M22 46 h44") + line("M22 61 h16", 7)],
  markFind: [
    88,
    88,
    line("M58 58 L78 78", 11) + ring(38, 38, 28, 5, GROUND) + line("M26 32 h24 M26 44 h15", 4.5),
  ],
  markStart: [88, 88, play(44, 44, 36)],
  markBattery: [
    88,
    88,
    box(8, 26, 64, 38, 8, GROUND) + line("M81 39 v12", 7) + path("M44 30 L32 47 h14 l-4 14", 4.5),
  ],
  markTerminal: [88, 88, box(6, 12, 76, 64, 8, GROUND) + line("M20 32 l12 12 l-12 12 M42 58 h24")],
  markLock: [
    88,
    88,
    line("M28 40 V28 a16 16 0 0 1 32 0 V40") + box(16, 40, 56, 40, 8, GROUND) + line("M44 56 v8", 6),
  ],
  markWatch: [88, 88, box(8, 12, 72, 52, 8, GROUND) + line("M30 78 h28 M20 46 l12 -12 l12 8 l22 -18")],
  markLoop: [
    88,
    88,
    line("M72 34 A30 30 0 0 0 18 30 M16 14 v17 h17 M16 54 A30 30 0 0 0 70 58 M72 74 v-17 h-17"),
  ],
  // Small marks in the interface
  search: [24, 24, ring(10, 10, 7, 2.6) + line("M15.5 15.5 l6 6", 2.6)],
  arrow: [24, 24, line("M4 12 H20 m-7 -7 l7 7 l-7 7", 2.8)],
  back: [24, 24, line("M20 12 H4 m7 -7 l-7 7 l7 7", 2.8)],
  fold: [24, 24, line("M5 9 l7 7 l7 -7", 3)],
  out: [24, 24, line("M8 5 H19 V16 M19 5 L5 19", 2.6)],
  tick: [40, 40, tick(17, 21, 1)],
  moon: [24, 24, path("M20 14.6 A8.6 8.6 0 1 1 9.4 4 A7 7 0 0 0 20 14.6Z", 2.6)],
  sun: [
    24,
    24,
    dot(12, 12, 4.6) +
      line(
        "M12 4v-2.4M12 20v2.4M4 12h-2.4M20 12h2.4M6.3 6.3l-1.7 -1.7M17.7 17.7l1.7 1.7M6.3 17.7l-1.7 1.7M17.7 6.3l1.7 -1.7",
        2.2,
      ),
  ],
  menu: [28, 28, line("M3 8h22M3 20h22", 3.4)],
  warn: [88, 88, path("M44 10 L82 76 H6Z", 5.5, GROUND) + line("M44 34 V53", 6.5) + dot(44, 65, 4.2)],
} satisfies Record<string, [number, number, string]>;

export type ArtName = keyof typeof ART;
export const art = (name: ArtName) => {
  const [width, height, body] = ART[name] as [number, number, string];
  return { width, height, body };
};

export const logo =
  at(
    -11.71,
    46.29,
    0.73,
    `<path d="${TILE}" style="fill:${INK}"/><path d="${EYES}" style="fill:${GROUND}"/>`,
  ) + line(WORD, 24);

/** Step 5, drawn upright for a phone and wide for a desktop. */
export const night = {
  tall: {
    viewBox: "0 0 390 430",
    body:
      moon(336, 42, 1) +
      sun(334, 42, 1) +
      turu(44, 66, 112) +
      cut(128, 34, 1) +
      slime(290, 211, 0.85) +
      slime(354, 212, 0.5) +
      line("M-20 214 H410") +
      bed(66, 326, 1.1),
  },
  wide: {
    viewBox: "0 0 900 246",
    body:
      longBed(10, 136, 1.15, 344) +
      moon(364, 42, 1.25) +
      sun(362, 42, 1.25) +
      laptop(490, 24, 1.14, "", 5.5) +
      turu(556, 66, 74) +
      slime(746, 177, 0.66) +
      line("M548 179 H786") +
      cut(846, 82, 1) +
      waves(850, 36, 0.8),
  },
};
