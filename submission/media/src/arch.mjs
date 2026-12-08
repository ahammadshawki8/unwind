// Technical architecture diagram (Locus style): numbered rows, boxes, labelled arrows, tech icons.
// Usage: node arch.mjs <simple-icons icons dir>. Icons: simple-icons (CC0).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const iconsDir = process.argv[2];
const icon = (name, color, size = 30) => {
  const d = readFileSync(join(iconsDir, `${name}.svg`), 'utf8').match(/ d="([^"]+)"/)[1];
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${color}" d="${d}"/></svg>`;
};
const I = {
  reddit: icon('reddit', '#FF4500'),
  react: icon('react', '#149ECA'),
  ts: icon('typescript', '#3178C6'),
  vite: icon('vite', '#646CFF'),
  hono: icon('hono', '#E36002'),
  node: icon('nodedotjs', '#5FA04E'),
  redis: icon('redis', '#FF4438'),
};

const W = 1800;
const H = 1200;
// Boxes: x, y, w, h, title, sub, kind ('' | 'blue' | 'pill' | 'soft'), icons
const B = {
  player: [330, 230, 320, 130, 'Player', "opens today's post", 'pill'],
  splash: [780, 230, 340, 130, 'Inline splash', 'spoiler-free tangle', '', [I.reddit]],
  webview: [1250, 210, 470, 170, 'Game webview', 'React 19, Canvas 2D, Web Audio', 'blue', [I.react, I.ts, I.vite]],
  cron: [330, 540, 320, 130, 'Scheduler', '4 cron jobs', '', [I.reddit]],
  redis: [780, 540, 340, 130, 'Redis', 'rounds, scores, streaks, heat', '', [I.redis]],
  server: [1250, 520, 470, 170, 'Devvit server', 'Hono, 25 /api routes, owns the answer', 'blue', [I.hono, I.node]],
  api: [330, 900, 300, 130, 'Reddit API', 'comments, flair, join', '', [I.reddit]],
  media: [700, 900, 300, 130, 'Media', 'share card, daily preview', ''],
  realtime: [1070, 900, 300, 130, 'Realtime', 'presence channel', ''],
  notify: [1420, 900, 300, 130, 'Notifications', 'opt-in daily push', ''],
};
const box = (k) => {
  const [x, y, w, h, t, s, kind, icons] = B[k];
  return `<div class="box ${kind}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
    <div class="t">${icons ? `<span class="icons">${icons.join('')}</span>` : ''}${t}</div><div class="s">${s}</div></div>`;
};
const cx = (k) => B[k][0] + B[k][2] / 2;
const cy = (k) => B[k][1] + B[k][3] / 2;
const L = (k) => B[k][0];
const R = (k) => B[k][0] + B[k][2];
const T = (k) => B[k][1];
const Bo = (k) => B[k][1] + B[k][3];

const ink = '#4a5568';
const blue = '#2d6a9f';
const green = '#1f8a5b';
const line = (pts, color = ink, dash = false, head = true) =>
  `<path d="M ${pts.map((p) => p.join(' ')).join(' L ')}" fill="none" stroke="${color}" stroke-width="3" ${
    dash ? 'stroke-dasharray="10 8"' : ''
  } ${head ? `marker-end="url(#h-${color.slice(1)})"` : ''} stroke-linejoin="round"/>`;
const label = (x, y, text, color = ink, anchor = 'middle') =>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" class="lb">${text}</text>`;
const marker = (c) =>
  `<marker id="h-${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${c}"/></marker>`;

const g = 14; // gap between arrow ends and boxes
const svg = [
  // Row 1
  line([[R('player') + g, cy('player')], [L('splash') - g, cy('player')]]),
  label((R('player') + L('splash')) / 2, cy('player') - 16, 'feed'),
  line([[R('splash') + g, cy('splash')], [L('webview') - g, cy('splash')]]),
  label((R('splash') + L('webview')) / 2, cy('splash') - 16, 'tap Play'),
  // Webview <-> server
  line([[cx('webview') - 70, Bo('webview') + g], [cx('webview') - 70, T('server') - g]], blue),
  label(cx('webview') - 86, (Bo('webview') + T('server')) / 2 + 8, 'peek, move, guess, solve', blue, 'end'),
  line([[cx('webview') + 70, T('server') - g], [cx('webview') + 70, Bo('webview') + g]], green),
  label(cx('webview') + 86, (Bo('webview') + T('server')) / 2 - 8, 'tangle only;', green, 'start'),
  label(cx('webview') + 86, (Bo('webview') + T('server')) / 2 + 22, 'reveal after solve', green, 'start'),
  // Server <-> Redis
  line([[L('server') - g, cy('server') - 18], [R('redis') + g, cy('server') - 18]]),
  line([[R('redis') + g, cy('server') + 18], [L('server') - g, cy('server') + 18]]),
  label((R('redis') + L('server')) / 2, cy('server') - 40, 'read / write'),
  // Scheduler -> server, routed under Redis
  line([[cx('cron'), Bo('cron') + g], [cx('cron'), 760], [L('server') + 60, 760], [L('server') + 60, Bo('server') + g]]),
  label(cx('redis'), 750, '00:00 UTC: post and pin the daily knot'),
  // Server fans out to platform services
  line([[cx('server'), Bo('server') + g], [cx('server'), 830]], ink, false, false),
  line([[cx('api'), 830], [cx('notify'), 830]], ink, false, false),
  ...['api', 'media', 'realtime', 'notify'].map((k) => line([[cx(k), 830], [cx(k), T(k) - g]])),
].join('');

const rowLabel = (n, t, y) =>
  `<div class="row" style="top:${y}px"><div class="n">${n}</div><div class="rt">${t}</div></div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Fredoka'; src: url(fredoka.woff2) format('woff2'); font-weight: 300 700; }
@font-face { font-family: 'Nunito'; src: url(nunito-700.woff2) format('woff2'); font-weight: 700; }
@font-face { font-family: 'Nunito'; src: url(nunito-800.woff2) format('woff2'); font-weight: 800; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
body { background: #f7fafd; font-family: 'Nunito', sans-serif; font-weight: 700; color: #1b2238; position: relative; }
.eyebrow { position: absolute; left: 80px; top: 70px; font-size: 24px; letter-spacing: .16em; color: ${blue}; font-weight: 800; }
h1 { position: absolute; left: 80px; top: 104px; font-family: 'Fredoka'; font-weight: 600; font-size: 60px; letter-spacing: -.01em; }
.row { position: absolute; left: 80px; }
.row .n { font-family: 'Fredoka'; font-weight: 600; font-size: 52px; color: ${blue}; line-height: 1; }
.row .rt { font-size: 21px; letter-spacing: .14em; color: #6b7a90; font-weight: 800; margin-top: 8px; }
.box { position: absolute; border: 3px solid #1b2238; border-radius: 22px; background: #fff; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 0 16px; }
.box .t { font-family: 'Fredoka'; font-weight: 600; font-size: 34px; display: flex; align-items: center; gap: 12px; }
.box .s { font-size: 22px; color: #5a6b86; margin-top: 6px; }
.box.blue { border-color: ${blue}; background: #e8f1fa; }
.box.blue .t { color: ${blue}; font-size: 38px; }
.box.pill { background: #1b2238; border-color: #1b2238; border-radius: 80px; }
.box.pill .t, .box.pill .s { color: #fff; }
.box.pill .s { opacity: .8; }
.icons { display: inline-flex; gap: 8px; }
svg.wires { position: absolute; inset: 0; }
.lb { font-family: 'Nunito'; font-weight: 800; font-size: 22px; paint-order: stroke; stroke: #f7fafd; stroke-width: 8px; }
</style></head><body>
<div class="eyebrow">HOW UNWIND WORKS</div>
<h1>One post in the feed. Every rule on the server.</h1>
${rowLabel(1, 'PLAY', 255)}${rowLabel(2, 'DECIDE', 565)}${rowLabel(3, 'REDDIT', 925)}
<svg class="wires" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${[ink, blue, green].map(marker).join('')}</defs>${svg}</svg>
${Object.keys(B).map(box).join('')}

</body></html>`;
writeFileSync(join(here, 'architecture-tech.html'), html);
console.log('ok');
