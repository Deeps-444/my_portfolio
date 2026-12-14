const PAL = {
  k: "#3b3350",
  w: "#ffffff",
  p: "#ff9fb5",
  m: "#9fe0c4",
  l: "#c3b1f0",
  y: "#ffe08a",
  o: "#ffc9a3",
  b: "#a5d0f5",
  g: "#d9d3e8",
  r: "#ff7a95",
};

// 12 x 12 pixel grids. '.' = transparent, letters map to PAL above.
export const ICONS = {
  folder: [
    "............",
    ".kkkkk......",
    "kyyyyykkkkk.",
    "kwwwwwwwwwwk",
    "kyyyyyyyyyyk",
    "kyyyyyyyyyyk",
    "kyyyyyyyyyyk",
    "kyyyyyyyyyyk",
    "kyyyyyyyyyyk",
    "kkkkkkkkkkkk",
  ],
  profile: [
    "....kkkk....",
    "...kkkkkk...",
    "...kooook...",
    "...kokokk...",
    "...kooook...",
    "....kkkk....",
    "..kllllllk..",
    ".kllllllllk.",
    ".kllllllllk.",
    ".kkkkkkkkkk.",
  ],
  mail: [
    "............",
    "............",
    "kkkkkkkkkkkk",
    "kkwwwwwwwwkk",
    "kwkkwwwwkkwk",
    "kwwwkkkkwwwk",
    "kwwwwwwwwwwk",
    "kwwwwwwwwwwk",
    "kkkkkkkkkkkk",
  ],
  doc: [
    "..kkkkkkkk..",
    "..kwwwwwwk..",
    "..kwllllwk..",
    "..kwwwwwwk..",
    "..kwllllwk..",
    "..kwwwwwwk..",
    "..kwlllwwk..",
    "..kwwwwwwk..",
    "..kwllllwk..",
    "..kwwwwwwk..",
    "..kkkkkkkk..",
  ],
  bulb: [
    "....kkkk....",
    "...kyyyyk...",
    "..kywwyyyk..",
    "..kywyyyyk..",
    "..kyyyyyyk..",
    "...kyyyyk...",
    "....kyyk....",
    "....kkkk....",
    "....kllk....",
    "....kkkk....",
  ],
  cat: [
    ".k........k.",
    ".kk......kk.",
    ".kkkkkkkkkk.",
    "kkkkkkkkkkkk",
    "kkwwkkkkwwkk",
    "kkwwkkkkwwkk",
    "kkkkkkkkkkkk",
    "kkkkkppkkkkk",
    ".kkkkkkkkkk.",
    "..kkkkkkkk..",
  ],
  clip: [
    "....kkkk....",
    "..kkkggkkk..",
    "..kwwwwwwk..",
    "..kwrwwrwk..",
    "..kwrrrrwk..",
    "..kwwrrwwk..",
    "..kwwwwwwk..",
    "..kwlllwwk..",
    "..kwwwwwwk..",
    "..kkkkkkkk..",
  ],
  chart: [
    "k...........",
    "k...........",
    "k...........",
    "k.......pp..",
    "k.......pp..",
    "k.......pp..",
    "k....mm.pp..",
    "k....mm.pp..",
    "k.ll.mm.pp..",
    "k.ll.mm.pp..",
    "kkkkkkkkkkkk",
  ],
  robot: [
    ".....rr.....",
    ".....kk.....",
    "..kkkkkkkk..",
    "..kggggggk..",
    "..kgkggkgk..",
    "..kggggggk..",
    "..kkkkkkkk..",
    ".kyyyyyyyyk.",
    ".kyyyppyyyk.",
    ".kyyyyyyyyk.",
    ".kkkkkkkkkk.",
    "..kk....kk..",
  ],
  mag: [
    "............",
    "...kkkkk....",
    "..kbbbbbk...",
    ".kbbbbbbbk..",
    ".kbbbbbbbk..",
    ".kbbbbbbbk..",
    "..kbbbbbk...",
    "...kkkkk....",
    ".......kk...",
    "........kk..",
    ".........kk.",
    "..........kk",
  ],
  cart: [
    "............",
    "kk..........",
    ".kkkkkkkkkk.",
    "..kyyyyyyk..",
    "..kyyyyyyk..",
    "..kyyyyyyk..",
    "...kkkkkk...",
    "...kk..kk...",
    "...kk..kk...",
  ],
  jobs: [
    "............",
    "kkkkkkkkkkkk",
    "kmmmmmmmmmmk",
    "kkkkkkkkkkkk",
    "............",
    "kkkkkkkkkkkk",
    "kyyyyyywwwwk",
    "kkkkkkkkkkkk",
    "............",
    "kkkkkkkkkkkk",
    "kwwwwwwwwwwk",
    "kkkkkkkkkkkk",
  ],
  pc: [
    "kkkkkkkkkkkk",
    "kggggggggggk",
    "kgkkkkkkkkgk",
    "kgkmkkkkkkgk",
    "kgkkmkkkkkgk",
    "kgkmkkmmkkgk",
    "kgkkkkkkkkgk",
    "kggggggpgggk",
    "kkkkkkkkkkkk",
    "....kkkk....",
    "..kkggggkk..",
  ],
  laptop: [
    "..kkkkkkkkkk..",
    "..kgbbbbbbgk..",
    "..kgbpbbbbgk..",
    "..kgbbbbbbgk..",
    "..kgbbbmmbgk..",
    "..kggggggggk..",
    "kkkkkkkkkkkkkk",
    "kggggggggggggk",
    "kkkkkkkkkkkkkk",
  ],
  term: [
    "............",
    "kkkkkkkkkkkk",
    "kllllllllllk",
    "kkkkkkkkkkkk",
    "kwwwwwwwwwwk",
    "kwkwwwwwwwwk",
    "kwwkwwwwwwwk",
    "kwkwwwkkkwwk",
    "kwwwwwwwwwwk",
    "kkkkkkkkkkkk",
  ],
};

// 16 x 16 pixel portrait, generated from simple shapes.
function avatarRows() {
  const G = Array.from({ length: 16 }, () => Array(16).fill("."));
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (((x - 7.5) / 6.4) ** 2 + ((y - 6.5) / 6.2) ** 2 <= 1) G[y][x] = "k";
      if ([2, 3, 12, 13].includes(x) && y >= 7 && y <= 13) G[y][x] = "k";
      if (((x - 7.5) / 3.7) ** 2 + ((y - 8) / 4.6) ** 2 <= 1)
        G[y][x] = y > 5 ? "o" : "k";
      if (y >= 12) {
        const d = Math.floor((y - 12) / 2);
        if (x >= 4 - d && x <= 11 + d) G[y][x] = "l";
      }
    }
  }
  G[11][7] = G[11][8] = "o";
  G[8][6] = G[8][10] = "k";
  G[10][7] = G[10][8] = "p";
  return G.map((r) => r.join(""));
}

export default function PixelIcon({
  name,
  rows,
  size = 32,
  className = "px",
  fit = false,
}) {
  const src = rows || ICONS[name];
  const W = src[0].length;
  const grid = [...src];
  if (!fit) while (grid.length < W) grid.push(".".repeat(W));
  const H = grid.length;
  const rects = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < W) {
      const c = row[x];
      let j = x;
      while (j < W && row[j] === c) j++;
      if (c !== ".")
        rects.push(
          <rect
            key={`${y}-${x}`}
            x={x}
            y={y}
            width={j - x}
            height={1}
            fill={PAL[c]}
          />,
        );
      x = j;
    }
  });
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      width={size}
      height={Math.round((size * H) / W)}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rects}
    </svg>
  );
}

export function Avatar() {
  return <PixelIcon rows={avatarRows()} size={150} />;
}
