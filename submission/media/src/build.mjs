// Writes one HTML file per poster next to poster.css. Render with headless Chrome (render.sh).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const path = readFileSync(join(here, 'mark-path.txt'), 'utf8').trim();
const mark = (color = '#2d6a9f') =>
  `<svg viewBox="0 0 48 48"><path d="${path}" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="41.5" cy="35.5" r="4.6" fill="${color}"/></svg>`;
const foot = `<div class="foot">${mark()}<b>unwind</b><span>r/Unwindit</span></div>`;
const page = (name, body, extra = '') =>
  writeFileSync(
    join(here, `${name}.html`),
    `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="poster.css"><style>${extra}</style></head><body>${body}</body></html>`
  );
const arrow = '<div class="arrow"></div>';

// 1. Cover
page(
  '01-cover',
  `<div style="display:flex;align-items:center;gap:90px;height:100%">
    <div style="flex:1">
      <div style="display:flex;align-items:center;gap:26px">
        <div style="width:150px;height:150px">${mark()}</div>
        <div class="wordmark" style="font-size:150px;font-weight:600;color:var(--ocean);line-height:1">unwind</div>
      </div>
      <h1 style="font-size:76px;margin-top:56px">Every knot hides<br>a little wonder.</h1>
      <p class="sub" style="font-size:38px;margin-top:30px">Untangle today's knot, name the hidden<br>picture early, watch it come alive.</p>
      <p class="sub" style="margin-top:44px;color:var(--ocean);font-weight:800">A new knot every day on r/Unwindit</p>
    </div>
    <img src="whale-crop.png" style="width:760px;border-radius:44px;box-shadow:0 24px 60px rgba(27,34,56,.18)">
  </div>`,
  'body{padding:90px 110px}'
);

// 2. Numbers
const stat = (num, label, src) =>
  `<div class="card" style="flex:1"><div class="num">${num}</div><p class="label">${label}</p><p class="src">${src}</p></div>`;
page(
  '02-numbers',
  `<p class="eyebrow">Why a daily puzzle</p>
   <h1>One small puzzle a day<br>can become a ritual for millions.</h1>
   <div class="row" style="margin-top:70px">
     ${stat('2M+', 'Wordle players by early January 2022, up from 90 two months before. It began as a game for one person.', 'Source: Wikipedia, Wordle')}
     ${stat('4.2B', 'Wordle plays in 2025 alone, about 11.5 million every day.', 'Source: A Media Operator, 2026')}
     ${stat('130.3M', 'people visit Reddit every day, already gathered in communities.', 'Source: Reddit Q3 2026 results')}
   </div>
   ${foot}`
);

// 3. A round
const step = (n, h, p) => `<div class="card step"><div class="dot">${n}</div><h2>${h}</h2><p>${p}</p></div>`;
page(
  '03-round',
  `<style>.step h2{font-size:42px}.step p{font-size:30px}.step{padding:46px 24px}</style><p class="eyebrow">One round</p>
   <h1>From a tangle to a living picture</h1>
   <div class="row" style="margin-top:80px;gap:28px;align-items:stretch">
     ${step(1, 'Pick up a pin', 'A warm halo and a note sliding into tune tell you how close you are.')}
     ${step(2, 'Sew it in', 'Drop it near its home and it is stitched in place.')}
     ${step(3, 'Watch it fill', 'Closed parts fill with satin. The picture paints itself.')}
     ${step(4, 'Call it early', 'Name the picture. The sooner you call it, the more you score.')}
     ${step(5, 'It comes alive', 'The finished embroidery peels off the hoop and moves.')}
   </div>
   ${foot}`
);

// 4. Scoring
const seg = (w, bg, fg, title, pts) =>
  `<div style="flex:${w};background:${bg};color:${fg};border-radius:24px;padding:30px 28px;display:flex;flex-direction:column;justify-content:space-between;min-width:0">
     <span style="font-size:30px">${title}</span><span class="num" style="font-size:${w > 100 ? 110 : 64}px;color:inherit">${pts}</span></div>`;
page(
  '04-scoring',
  `<p class="eyebrow">Scoring, up to 1000</p>
   <h1>Points for nerve, not just speed</h1>
   <div style="display:flex;gap:14px;height:290px;margin-top:80px">
     ${seg(600, 'var(--ocean)', '#fff', 'Guess early', '600')}
     ${seg(250, 'var(--sky)', '#fff', 'In time', '250')}
     ${seg(100, 'var(--haze)', 'var(--ink)', 'Moves', '100')}
     ${seg(50, 'var(--foam)', 'var(--ink)', 'Beat', '50')}
   </div>
   <div class="row" style="margin-top:56px;gap:60px">
     <p class="sub" style="flex:1;margin:0"><b style="color:var(--ink)">Guess:</b> 600 x (1 - p)^1.2, where p is how much of the picture you have uncovered. Each wrong guess costs a quarter.</p>
     <p class="sub" style="flex:1;margin:0"><b style="color:var(--ink)">The rest:</b> beat the clock, beat par (the fewest moves plus 2), and drop the last pin on the beat of the music.</p>
   </div>
   ${foot}`
);

// 5. Architecture
const box = (title, lines, style = '') =>
  `<div class="card stitch" style="flex:1;${style}"><h2 style="font-size:46px;font-weight:600;color:var(--ocean)">${title}</h2>${lines
    .map((l) => `<p style="font-size:29px;margin-top:16px;line-height:1.3">${l}</p>`)
    .join('')}</div>`;
const chip = (t, d) =>
  `<div class="card" style="flex:1;padding:28px 26px"><b style="font-family:Fredoka;font-weight:600;font-size:34px;color:var(--ocean)">${t}</b><p style="font-size:24px;color:var(--muted);margin-top:10px;line-height:1.3">${d}</p></div>`;
page(
  '05-architecture',
  `<p class="eyebrow">How it is built</p>
   <h1 style="font-size:72px">Devvit Web, end to end</h1>
   <div class="row" style="margin-top:56px;gap:16px;align-items:stretch">
     ${box('The post', ['Inline splash in the feed', 'Game webview: React 19', 'Canvas 2D board, Web Audio music'])}${arrow}
     ${box('Devvit server', ['Hono, 25 API routes', 'Owns the answer and every pin home', 'Checks progress, clock and the one ranked round'])}${arrow}
     ${box('Redis', ['Knots, rounds, scores', 'Leaderboards, streaks, friends', 'Crowd heat, wrong-guess wall'])}
   </div>
   <div class="row" style="margin-top:34px;gap:20px">
     ${chip('Scheduler', 'Daily post at 00:00 UTC, stats, reminders')}
     ${chip('Reddit API', 'Comments, flair, subscribe, messages')}
     ${chip('Media', 'Share card and tangle preview images')}
     ${chip('Realtime', 'Live "playing now" count')}
     ${chip('Notifications', 'Opt-in daily reminder')}
   </div>`
);

// 6. Community loop
const node = (t, d) =>
  `<div class="card" style="flex:1;padding:30px 26px;text-align:center"><b style="font-family:Fredoka;font-weight:600;font-size:36px">${t}</b><p style="font-size:24px;color:var(--muted);margin-top:10px;line-height:1.3">${d}</p></div>`;
page(
  '06-community',
  `<p class="eyebrow">Made for Reddit</p>
   <h1 style="font-size:72px">A daily ritual the community feeds</h1>
   <p class="sub" style="margin-top:46px;color:var(--ocean);font-weight:800">Every day</p>
   <div class="row" style="margin-top:20px;gap:14px">
     ${node('Daily post', '00:00 UTC, pinned, spoiler-free tangle')}${arrow}
     ${node('Play and guess', 'One ranked round, calm replays')}${arrow}
     ${node('Share card', 'A picture comment, never the answer')}${arrow}
     ${node('Compare', 'Leaderboards and the wrong-guess wall')}${arrow}
     ${node('Streak', 'Flair at 3, 7, 30 and a sky of stars')}
   </div>
   <p class="sub" style="margin-top:46px;color:var(--ocean);font-weight:800">From the community</p>
   <div class="row" style="margin-top:20px;gap:14px">
     ${node('Draw', 'Approved makers draw a knot')}${arrow}
     ${node('Polish', 'The game tidies it and fills the answers')}${arrow}
     ${node('Review', 'Mods play-test, edit and approve')}${arrow}
     ${node('Publish', 'A community post, the best on Sundays')}
   </div>`
);

// 7. Different
const line = (a, b) =>
  `<div class="row" style="gap:30px;margin-top:22px"><p style="flex:1;font-size:30px;color:var(--muted);padding:22px 30px">${a}</p><p class="card" style="flex:1.25;font-size:30px;padding:22px 30px">${b}</p></div>`;
page(
  '07-different',
  `<p class="eyebrow">What makes it different</p>
   <h1 style="font-size:72px">Not another word grid</h1>
   <div class="row" style="gap:30px;margin-top:44px"><p style="flex:1;font-size:32px;padding:0 30px;font-family:Fredoka;font-weight:600">A typical daily web game</p><p style="flex:1.25;font-size:32px;padding:0 30px;font-family:Fredoka;font-weight:600;color:var(--ocean)">Unwind</p></div>
   ${line('Type letters into boxes', 'Drag threads with your hands, guided by warmth and sound')}
   ${line('Score only at the end', 'Score for nerve: call the picture before it is done')}
   ${line('Share coloured squares as text', 'Share a spoiler-free picture card as a Reddit comment')}
   ${line('Puzzles from one developer', 'Knots drawn by the community, reviewed by its mods')}
   ${line('Silent or stock sound', 'Every thread is a note, music made live in the browser')}`
);
console.log('posters written');
