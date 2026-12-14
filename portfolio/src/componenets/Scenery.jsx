import PixelIcon from './PixelIcons'

// Builds a pixel cloud from a few circles: outline, body colour and a shaded underside.
function cloudRows(W, H, circles, body, shade) {
  const fill = (x, y) =>
    y >= 0 && x >= 0 && x < W && y < H - 1 && circles.some(([cx, cy, r]) => (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r)
  const rows = []
  for (let y = 0; y < H - 1; y++) {
    let row = ''
    for (let x = 0; x < W; x++) {
      if (!fill(x, y)) row += '.'
      else if (!fill(x - 1, y) || !fill(x + 1, y) || !fill(x, y - 1) || !fill(x, y + 1)) row += 'k'
      else row += !fill(x, y + 2) ? shade : body
    }
    rows.push(row)
  }
  return rows
}

const CLOUD_A = cloudRows(20, 9, [[5.5, 6, 3.2], [10, 4, 4], [14.5, 5.5, 3.6], [10, 6.5, 4.4]], 'w', 'l')
const CLOUD_B = cloudRows(16, 8, [[4.5, 5.5, 2.8], [8.5, 3.8, 3.6], [12, 5.5, 3]], 'p', 'l')
const CLOUD_C = cloudRows(20, 9, [[5.5, 6, 3.2], [10, 4, 4], [14.5, 5.5, 3.6], [10, 6.5, 4.4]], 'b', 'l')

const star = (c) => ['...c...', '...c...', '..ccc..', 'ccccccc', '..ccc..', '...c...', '...c...'].map((r) => r.replaceAll('c', c))
const dot = (c) => ['..c..', '.ccc.', 'ccccc', '.ccc.', '..c..'].map((r) => r.replaceAll('c', c))
const HEART = ['.pp.pp.', 'ppppppp', 'ppppppp', '.ppppp.', '..ppp..', '...p...']

const CLOUDS = [
  { rows: CLOUD_A, x: '24%', y: '4%', w: 110, d: '0s' },
  { rows: CLOUD_B, x: '71%', y: '9%', w: 84, d: '-3s' },
  { rows: CLOUD_C, x: '13%', y: '70%', w: 92, d: '-5s', m: true },
  { rows: CLOUD_A, x: '78%', y: '66%', w: 100, d: '-2s', m: true },
]
const SPARKLES = [
  { rows: star('y'), x: '29%', y: '17%', w: 22, d: '0s' },
  { rows: dot('p'), x: '64%', y: '14%', w: 14, d: '-1s' },
  { rows: star('b'), x: '86%', y: '31%', w: 18, d: '-2s' },
  { rows: dot('w'), x: '19%', y: '60%', w: 14, d: '-1.5s' },
  { rows: dot('y'), x: '36%', y: '84%', w: 14, d: '-0.5s', m: true },
  { rows: star('p'), x: '58%', y: '86%', w: 20, d: '-2.2s', m: true },
  { rows: dot('y'), x: '92%', y: '56%', w: 14, d: '-1.2s' },
  { rows: dot('b'), x: '47%', y: '8%', w: 14, d: '-0.8s' },
  { rows: HEART, x: '9%', y: '48%', w: 18, d: '-1.7s', m: true },
  { rows: HEART, x: '88%', y: '84%', w: 16, d: '-0.3s', m: true },
]

export default function Scenery() {
  return (
    <div className="scenery" aria-hidden="true">
      <div className="frame" />
      {CLOUDS.map((c, i) => (
        <span key={`c${i}`} className={`deco cloud${c.m ? ' hide-m' : ''}`} style={{ left: c.x, top: c.y, width: c.w, animationDelay: c.d }}>
          <PixelIcon rows={c.rows} fit size={c.w} />
        </span>
      ))}
      {SPARKLES.map((s, i) => (
        <span key={`s${i}`} className={`deco spark${s.m ? ' hide-m' : ''}`} style={{ left: s.x, top: s.y, width: s.w, animationDelay: s.d }}>
          <PixelIcon rows={s.rows} fit size={s.w} />
        </span>
      ))}
      <span className="deco hide-m" style={{ left: '4.5%', bottom: '6%', width: 78 }}><PixelIcon name="pc" fit size={78} /></span>
      <span className="deco hide-m" style={{ right: '4.5%', bottom: '6%', width: 88 }}><PixelIcon name="laptop" fit size={88} /></span>
    </div>
  )
}
