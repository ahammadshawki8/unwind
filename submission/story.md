# Unwind: every knot hides a little wonder

**Unwind is a calm daily puzzle on Reddit. You untangle a knot of thread, guess the picture hidden inside it, and watch that picture come to life.**

Every day, r/Unwindit gets one new knot. It looks like a messy tangle of blue thread, but it is really a drawing, such as a whale or a bird, all mixed up.

1. **Untangle.** Drag each pin back to its home. A glow and a musical note tell you when you are getting close.
2. **Watch it appear.** As pins go home, parts of the drawing fill in, so the picture slowly shows itself.
3. **Guess early.** Name the picture before it is finished. The sooner you guess right, the more points you get.
4. **See it come alive.** When the last pin is home, the drawing peels off and moves: the whale swims, the bird flies.
5. **Share and come back.** Post a result card in the comments (it never shows the answer), compare scores, and return tomorrow for a new knot.

It is built entirely on Reddit's developer platform, Devvit Web: the game runs inside the post, and a Devvit server with Redis handles scores, daily posts, comments, reminders and the live player count.

![Unwind poster: the unwind logo, the tagline Every knot hides a little wonder, and a finished whale embroidery on a linen hoop](https://ahammadshawki8.github.io/panaroma/files/cb671892-bce4-4903-b06d-fc15dd1766e1.png)

_Unwind, Reddit Game of the Day Hackathon 2026, Best Daily Game._

- **Play it on Reddit:** [r/Unwindit](https://www.reddit.com/r/Unwindit) (today's knot is the pinned post)
- **App listing:** [developers.reddit.com/apps/unwindit](https://developers.reddit.com/apps/unwindit)
- **Demo video:** [youtu.be/e8yIbbGzxUE](https://youtu.be/e8yIbbGzxUE)
- **Code (BSD-3-Clause):** [github.com/ahammadshawki8/unwind](https://github.com/ahammadshawki8/unwind)
- **Built on:** Devvit Web, with Redis, the scheduler, realtime, media, notifications and the Reddit API
- **Entered in:** Best Daily Game

> **Try it in 60 seconds**
>
> 1. Open [r/Unwindit](https://www.reddit.com/r/Unwindit) on your phone or desktop and tap the pinned post, "Knot No. N: untangle the threads, name the picture".
> 2. First visit? Purl, our little mascot, gives you a short spotlight tour on a tiny house knot.
> 3. Tap **Start**, pick up any pin and follow the warmth. Drop it near its home and it is sewn in.
> 4. When you think you know the picture, tap **Guess**. The earlier you call it, the more points.
> 5. Finish the knot, watch it come alive, then open the calendar to play any earlier day. Logged out? You can still play, untimed.

## A game for one person

In 2021, a software engineer in Brooklyn named Josh Wardle, [formerly of Reddit](https://www.boston.com/news/national-news/2022/01/04/he-made-wordle-for-his-partner-now-its-an-online-hit/), made a small word game as a gift. His partner, Palak Shah, loved word games, so he built a guessing game "for just the two of them". One puzzle a day. Nothing to buy, nothing to grind.

He shared it with the world that October. On 1 November, [90 people played](https://en.wikipedia.org/wiki/Wordle). Two months later, more than 300,000 did, and a week after that, more than two million.

Wordle did not win because it was big. It won because it was small: one puzzle, the same for everyone, finished in minutes, and a result you wanted to talk about. A daily puzzle becomes a ritual when it gives you a calm moment of your own and a reason to talk to other people about it.

But a Wordle result travels as coloured squares pasted into somebody else's app. The conversation happens elsewhere. Reddit is where people already gather every day, around the things they love. We wanted a daily ritual that lives right there, in the post and in the comments, made by and for the community.

**We built Unwind for the person who wants five calm, satisfying minutes a day, and for the community they share them with.**

## Inspiration

The numbers told us a daily puzzle is not a niche.

- **Daily puzzles are a habit for millions.** Wordle alone was played [4.2 billion times in 2025](https://www.amediaoperator.com/analysis/wordle-tv-show-new-york-times-games-jonathan-knight/), about 11.5 million plays every day.
- **They spread person to person.** Wordle grew from [90 players to more than 2 million](https://en.wikipedia.org/wiki/Wordle) in about ten weeks, mostly because people shared their results.
- **The audience is already on Reddit.** Reddit had [130.3 million daily active uniques](https://www.sec.gov/Archives/edgar/data/0001713445/000171344526000114/earningspressreleaseq326.htm) in Q3 2026, already gathered in communities that comment, vote and wear flair.

Most daily games are word grids or number grids. We wanted something you feel with your hands, something closer to a craft than a test. Untangling is satisfying on its own: there is real pleasure in pulling a messy knot straight. Hiding a picture inside the tangle turns that pleasure into a guessing game, and a guessing game is something you talk about in the comments.

So we asked a different question: **what if the daily puzzle were a piece of embroidery that you untangle, guess, and then watch come to life, together with your subreddit?**

![Poster: 2 million plus Wordle players by early January 2022, 4.2 billion Wordle plays in 2025, 130.3 million people on Reddit every day](https://ahammadshawki8.github.io/panaroma/files/e21875e4-545c-4714-8638-b1811bdf3065.png)

_Why a daily puzzle on Reddit. Every number is linked above._

## What it does

### Opening the post

The knot is waiting right in the feed. The post shows an inline splash with the day's tangle (never the answer), the knot number and a Play button. Tap it and a short opening scene plays: a scribble of thread pulls itself straight into the Unwind mark.

![GIF: the opening scene, a tangle of blue thread unwinds into the unwind logo](https://ahammadshawki8.github.io/panaroma/files/3e8e84f6-ade9-4c57-9c93-fc370b5cf7f8.gif)

_The opening scene: a tangle becoming a line is the whole game in one glyph._

![The real Unwind post open on Reddit desktop inside r/Unwindit, showing the start card for a knot with Start and Play without a timer](https://ahammadshawki8.github.io/panaroma/files/0cae2ac5-7726-4704-b9b0-0e050b93eef1.png)

_Unwind running inside a post on r/Unwindit._

The start card shows the knot number, the date, the maker, how many people are playing right now, and a daily reminder switch. First-time players meet **Purl**, a small mascot with a yarn antenna. Purl teaches with a spotlight tour on a tiny house knot that has only a few crossings: pick up a pin, follow the warmth, sew it in, guess. No manual and no wall of rules.

### Untangle the threads

Every pin has one true home, and the game helps you find it instead of punishing you for not knowing it.

- **Warmth.** Pick up a pin and a halo pulses faster and warmer as you move toward its home, anywhere on the board.
- **Sound.** Each pin plucks a note that slides into tune as you get close. You can play with your eyes half closed.
- **Sewing.** Drop a pin near its home and it is stitched in place.
- **Help without spoilers.** An end pin with one thread glides home by itself once its neighbour is sewn. Miss three times and a gold hint shows where one pin belongs.
- **Made for fingers.** On phones the pin lifts above your finger so you can see it. Pinch to zoom, double tap to reset.

![GIF: pins are dragged home on the hoop, a warm halo pulses, and pins are sewn in place one by one](https://ahammadshawki8.github.io/panaroma/files/c7fcdfcd-4d63-4f49-89ae-581e2094f600.gif)

_Follow the warmth: every pin has one home._

### Watch the picture appear, and call it early

As soon as every pin around a closed part of the drawing is sewn (a whale's tail, a sail, a cat's ear), that part fills with satin. The picture paints itself as you go, so you can read it long before the end.

That is where the nerve comes in. Tap **Guess** at any moment. The earlier you call it, the more points you get, up to 600. You have three hearts. A wrong guess costs a quarter of your guess points, a near miss like "fish" for a whale gets a friendly "so close, think bigger" once, and a correct call shows exactly how early you made it: "Called it at 56%".

![GIF: the player guesses fish, gets a so-close hint, then guesses whale and is told they called it early](https://ahammadshawki8.github.io/panaroma/files/73c45311-9adc-4e08-be8d-8ad56fea5a8c.gif)

_Guess it before it's done. A near miss is free once._

### The embroidery comes alive

When the last pin is sewn, the picture completes, the embroidery peels off the hoop like a sticker, and it moves: the whale swims, the bird flies. The name of the picture appears underneath. It is the small moment of wonder in the tagline, and it is the moment people screenshot.

![GIF: the last pins are sewn, the whale fills with blue satin, peels off the hoop and comes alive with the label a whale](https://ahammadshawki8.github.io/panaroma/files/ce491841-45ea-4df8-bd00-1931c46f5ec0.gif)

_The reveal: satin fills, the embroidery peels off, and the whale comes alive._

### The result card

The result card counts up your score and splits the rest into three short tabs, so nothing is crowded:

- **Score:** your points, when you called it and how many moves you used.
- **Details:** the score breakdown and a chart of when the crowd called it.
- **Crowd:** a heat replay of where everyone dragged their pins, and the funniest wrong guesses.

![Side by side: the finished whale on the hoop with the label a whale, and the result card showing 566 points, called it at 56 percent in 16 moves](https://ahammadshawki8.github.io/panaroma/files/fa229d0a-eaa4-4286-ae75-ee7fb3b0c619.png)

_The finished embroidery and the result card._

### Scoring that rewards nerve

A round is worth up to 1000 points, and most of it is about being brave.

![Poster: guess early 600, in time 250, moves 100, on the beat 50](https://ahammadshawki8.github.io/panaroma/files/2b4e273d-26a2-449c-a927-0220159871b0.png)

_Points for nerve, not just speed._

- **Guess (up to 600):** `600 x (1 - p)^1.2`, where p is your progress when you call it. Progress is the larger of the share of pins sewn home and half the share of pins you have picked up, so touching every pin early never pays.
- **In time (up to 250):** 150 for beating the clock, plus up to 100 for the time left. The clock is 45 seconds plus 5 per pin, starts at your first touch, and pauses while a menu is open.
- **Moves (up to 100):** par is the fewest moves that can solve the drawing, plus 2. A perfect round is an eagle.
- **On the beat (50):** drop the last pin within 120 ms of a beat of the music.

In a ranked round a small live score under the pin counter climbs pin by pin, and it lands on exactly the number the result card counts up to.

### Share, challenge and compare

Sharing is where a daily game becomes a community habit, so we made it spoiler-free by design.

- **A picture card, not a spoiler.** Share draws a card with the starting tangle, your score, when you called it and your moves, stitched in a cross-stitch alphabet. The server draws it from your stored round, so it can never show the answer.
- **Post to the comments.** One tap posts the card as a comment in the day's thread, as you, once per knot.
- **Challenge a friend.** Send a link that opens the knot with your name and score to beat on the start card. Accepting makes you friends on the leaderboard.
- **Leaderboards.** Everyone or friends, today or all time, with Reddit avatars. Your own row stays pinned.
- **The wrong-guess wall.** The crowd's best wrong answers for the day, one upvote per player.

### A new knot every day, and every past day too

The scheduler posts and pins a new knot at 00:00 UTC, with a spoiler-free tangle preview, and unpins yesterday's. Today it is a whale, tomorrow a bird, a sailboat, a rocket or a crown: 11 hand-made drawings so far, and each one comes alive with its own motion: it swims, flies, floats or soars.

![GIF: a new day's knot, a bird, is sewn and comes alive with the label a bird](https://ahammadshawki8.github.io/panaroma/files/e7b90126-ad31-453d-90d0-8eec6ea59785.gif)

_A new hidden picture every day._

Missed a day? The calendar holds every past knot. Play it ranked if you never played it, and your streak stays safe. Solve daily knots on their day to build a streak, earn flair at 3, 7 and 30 days, and watch every solved knot become a constellation in **Your sky**. A third tab lists **Community knots**.

![GIF: the Past knots calendar opens, a past day is picked and its start card appears](https://ahammadshawki8.github.io/panaroma/files/bb51da13-8b43-4472-b21b-046332338e4c.gif)

_Missed a day? Play it later._

![Side by side: the spoiler-free share card with Post to the comments, Challenge, Save image and Share link, and the Past knots calendar for December 2026](https://ahammadshawki8.github.io/panaroma/files/f8f5851e-814f-449b-87b1-7bd03c92f426.png)

_The share card (left) never shows the picture. The calendar (right) keeps every day playable._

### Knots drawn by the community

A daily game lives as long as its content. Unwind lets the community draw it.

- **Make a knot.** Approved makers draw dots and threads on a hoop. The game checks the drawing, tidies it (centres it, straightens wobbly lines, evens out symmetry) and fills in the other answers and near misses itself, so makers never have to type a word list. The maker test-solves it before submitting.
- **Moderator tools.** Mods see a review queue, play-test each knot, edit its answer words, and approve or reject it with a reason. They also choose who may make knots.
- **Publish.** Approving a knot creates its own community post, tells the maker by private message, and the best community knots are featured on Sundays.

![GIF: in the knot maker, a heart is drawn dot by dot and Purl says it looks right](https://ahammadshawki8.github.io/panaroma/files/03d5af57-825a-482c-8305-5d7501ce96db.gif)

_Make your own knot for the community._

![Poster: every day, daily post, play and guess, share card, compare, streak; from the community, draw, polish, review, publish](https://ahammadshawki8.github.io/panaroma/files/76097e0d-2e46-4b69-b07b-6cb5d96aea89.png)

_A daily ritual the community feeds._

### Calm by design

- **Music made live.** Every sound and the music are synthesized in the browser with the Web Audio API. No audio files at all.
- **One soothing palette.** Soft blues, a cream linen disc and blue thread on every day, chosen to feel calm rather than loud.
- **Settings.** Sound, music and reduce motion, plus a replay of Purl's tour.
- **Fair and forgiving.** The clock pauses in menus and when the app is in the background. Leave a ranked round and come back, and it resumes with the same hearts, guess and clock.
- **Open to everyone.** Logged-out visitors can play untimed. Nothing is saved for them.

## A real round, step by step

Here is the whale round from our demo film, traced through the game and the server.

1. **Open.** The client calls `GET /api/init` and gets the day's knot: pin positions in the tangle and the threads, but never the answer and never the homes.
2. **Start.** `POST /api/attempt/start` opens the one ranked round for this player and this knot, with three hearts and a start token.
3. **Pick up a pin.** The first grab of each pin calls `POST /api/attempt/peek`, which returns that one pin's home and records the peek. That is what powers the warmth halo and the note sliding into tune.
4. **Sew.** Layout snapshots go to `POST /api/attempt/move-batch`. The server decides which pins are within the sewing radius of home, applies the end-pin cascade, and adds the drag to the crowd heat grid.
5. **Call it.** The player tried "fish" (a near miss, free once), then "whale" at 56 percent progress: the server matched it and returned the guess points.
6. **Solve.** On the 18th pin, `POST /api/attempt/solve` checks that every pin is home, checks the clock against the wall clock and the moves, and returns the reveal, the rank, the crowd histogram, the heat replay and the top wrong guess. The round finished in 16 moves for **566 points**.

Every rule that decides a score runs on the server. The client only draws, plays sound and asks.

## How we built it

![Architecture diagram: the player opens the post, the inline splash leads to the game webview (React 19, Canvas 2D, Web Audio), which calls the Devvit server (Hono, 25 API routes) for peek, move, guess and solve; the server reads and writes Redis, the scheduler posts the daily knot at 00:00 UTC, and the server uses the Reddit API, media, realtime and notifications](https://ahammadshawki8.github.io/panaroma/files/87dfa577-daef-497b-8832-d5391ed188bd.png)

_One post in the feed. Every rule on the server._

### The post and the game

The post has two entry points: an inline splash that loads instantly in the feed, and the full game webview. The game is React 19 and TypeScript, built with Vite.

- **The board** is drawn on Canvas 2D every frame: ambient lamp light and drifting motes, threads simulated as ropes with slack and swing, the warmth halo, satin fills, and the sticker-peel reveal. All art is drawn at runtime, there are no image assets.
- **The engine** owns the feel: sewing radius, the cascade of end pins, the gold hint after three misses, and the live score.
- **The sound** is a small Web Audio synthesizer: plucked notes that slide into tune, the day's melody, and a beat the last pin can land on.

### The Devvit server

A Hono server on Devvit serves 25 API routes. Identity always comes from the Devvit context, never from the client.

- **Redis** stores knots, rounds, scores, leaderboards (today and all time), streaks, friends, crowd histograms, heat grids, the wrong-guess wall, the makers list, the review queue and the community knots.
- **Scheduler:** four jobs. `daily-post` at 00:00 UTC posts and pins the day's knot. `finalize-day` freezes yesterday's crowd stats. `refresh-stats` keeps the Top list of community knots in step with their upvotes. `daily-reminder` sends the opt-in reminder.
- **Reddit API:** the share comment posted as the player, streak flair, joining the subreddit, Reddit avatars on the leaderboard, private messages to makers, and community knot posts.
- **Media:** the share card and the spoiler-free tangle preview are drawn on the server and uploaded as images.
- **Realtime:** a heartbeat every 20 seconds feeds the live "playing now" count, broadcast to everyone on the knot.
- **Notifications:** the daily reminder is strictly opt-in, from a switch on the start card.
- **Mod menu and install trigger:** "Post today's knot" makes sure the day's post exists and never makes a second one. Installing the app makes sure the first daily post exists.

### The puzzle itself

- **Drawings.** Each knot is a drawing of dots and threads with no crossings. The 11 daily drawings and every community knot are checked to sit inside the playable disc, untangled.
- **Tangles.** The scrambler moves each pin 0.17 to 0.33 board widths from home in a random direction, nudged until the crossings land in the day's band. The tangle keeps the drawing's rough mass, never its outline, and no movable pin starts close enough to its home to be sewn by accident.
- **Par.** Par is computed for every drawing from the fewest moves that can solve it, so an eagle is always possible and always earned.

### Fair play, tested

Our test suite plays the whole server end to end against an in-memory Devvit and simulated Reddit, plus every drawing and the scoring rules. 23 tests cover, among others:

- the scheduler posts and pins one knot a day, and the safety net never doubles it;
- logged-out visitors get the tangle but never the answer or the homes;
- a ranked round gives one score per player, and coming back keeps its hearts, guess and clock;
- an untimed round that shows the answer closes the ranked round for that knot;
- the clock trusts paused time only when it fits the wall clock and the moves;
- the share card is spoiler-free, one comment per player, never a mention;
- a drawing goes from a maker to a community post through moderator review;
- every drawing scrambles into a fair tangle, and par can be beaten on every one.

### Playing fair with Reddit

The app only acts when a player asks. It makes one daily post. It comments only when a player taps Post, once per knot. It sends reminders only to players who opted in, and never to someone who already solved today's knot. Nothing it writes mentions a username, so nobody is pinged.

## Challenges we ran into

**Revealing the picture at a fair pace.** If the picture appears too early, the guess is free. If it appears too late, the game is just a tangle. We solved it in three layers: tangles that stay local to each pin's home, satin that fills only when a whole closed part is sewn, and a progress measure that counts the pins you have peeked at, so grabbing every pin to scout the board never pays. The result is a picture that becomes readable around the middle of the round, exactly where the guessing tension lives.

**Making untangling calm, not frustrating.** Our first rounds felt like a test of patience. We made the game assistive instead: the warmth halo, notes that slide into tune, a generous sewing radius, end pins that glide home on their own, and a gold hint after three misses. Now a first-time player finishes, and an expert still chases the eagle.

**Keeping the answer secret inside a webview.** Anything sent to the client can be read. So the server owns every home and the answer, reveals one pin's home only when it is first picked up, measures progress and the clock itself, and draws the share card on its own side. A curious player with developer tools sees a tangle, not a whale.

**One ranked round, without punishing real life.** Phones ring and apps get backgrounded. Rounds resume exactly where they were, the clock pauses in menus and in the background, and the server only trusts paused time when it fits the wall clock and the moves.

**Community content that stays high quality.** Hand-drawn knots are wobbly and makers rarely think of every valid answer. The polish step tidies the drawing and fills the answer words automatically, and moderators play-test before anything is published.

## Accomplishments that we're proud of

- **Live on Reddit.** Unwind runs on r/Unwindit, with a new knot posted and pinned by the scheduler every day.
- **A whole daily loop, end to end:** daily posts, ranked and calm rounds, guessing, the reveal, share cards in the comments, challenges, leaderboards, the wrong-guess wall, streaks, flair, a calendar of past days, a streak sky, reminders, live presence, a knot maker and moderator tools.
- **25 API routes and 4 scheduled jobs,** using Redis, realtime, media, notifications and the Reddit API.
- **23 automated tests** that run the server end to end against a simulated Reddit, plus every drawing and every scoring rule.
- **11 hand-made drawings,** each coming alive with its own motion.
- **Zero image or audio files.** Every sound is synthesized and every piece of art is drawn at runtime. The only third-party assets are two open fonts.
- **Made for phones first,** with layouts designed so the game and every sheet fit a small phone screen without scrolling.

## What we learned

- **Help is a feature, not a cheat.** The more the game guided players home with warmth and sound, the more they enjoyed the guessing, because the challenge moved from fiddling to nerve.
- **The reveal is the share.** People talk about the moment the picture comes alive, so we made that moment the payoff of every round and kept the share card spoiler-free.
- **On Reddit, fairness is part of the design.** One post, comments only on request, no mentions and opt-in reminders keep a community healthy.
- **A server that owns the rules makes everything simpler.** Once scores, progress and the answer lived on the server, leaderboards, challenges and resuming rounds all became trustworthy for free.

## What's next for Unwind

- **More community knots** through the knot maker, with a weekly community pick.
- **Themed weeks,** such as ocean week or space week, with their own melodies.
- **Subreddit editions:** any community can install Unwind and run its own daily knot with its own makers, so r/cats gets cats and r/space gets rockets.
- **Seasonal events** where the whole community sews one giant embroidery together, one knot a day.

## Why Unwind deserves Best Daily Game

- **Delightful UX:** you understand it in seconds, because the game guides your hands with warmth and sound, and every round ends in a small moment of wonder when the embroidery comes alive. Purl teaches first-time players with a short spotlight tour.
- **Polish:** every board frame, sound and animation is made at runtime, with rope-like threads, satin fills, a sticker-peel reveal, a calm palette and layouts designed for small phones. Rounds resume, clocks pause fairly, and the server checks every score.
- **Reddity:** it lives in the post and the comments: spoiler-free share cards as comments, challenges, friends leaderboards with Reddit avatars, a wrong-guess wall with upvotes, streak flair, joining the subreddit, and knots drawn by the community and reviewed by its moderators.
- **Daily Content:** a new knot is posted and pinned by the scheduler every midnight UTC, every past day stays playable in the calendar, and the community keeps the queue full through the knot maker.

![Poster: a typical daily web game types letters into boxes and shares coloured squares, Unwind uses hands, warmth and sound, scores nerve and shares a spoiler-free picture card as a Reddit comment](https://ahammadshawki8.github.io/panaroma/files/1a22af53-4048-482c-8bb2-f7158d4c0501.png)

_What makes Unwind different._

## What makes Unwind different

- **You play with your hands, not a keyboard.** Most daily games are typed into grids. Unwind is tactile: drag, feel the warmth, hear the note.
- **It scores nerve.** The big points go to calling the picture early, so every round has a moment of tension and a story to tell.
- **The share is a picture, posted where the community already is.** Not squares pasted into another app, but a spoiler-free card in the day's comment thread.
- **The community makes the content.** Makers draw knots, the game polishes them, moderators approve them, and they become posts of their own.
- **It is calm.** Music made live, one soothing palette, and help that keeps you moving. Five good minutes, every day.

## Research and sources

- Josh Wardle made Wordle for his partner Palak Shah: Daniel Victor, The New York Times, via [Boston.com, 4 January 2022](https://www.boston.com/news/national-news/2022/01/04/he-made-wordle-for-his-partner-now-its-an-online-hit/)
- Wordle player growth from 90 to more than 2 million: [Wikipedia, Wordle](https://en.wikipedia.org/wiki/Wordle)
- Wordle played 4.2 billion times in 2025: [A Media Operator, 2026](https://www.amediaoperator.com/analysis/wordle-tv-show-new-york-times-games-jonathan-knight/)
- Reddit daily active uniques, Q3 2026: [Reddit, Inc. Q3 2026 results (SEC filing)](https://www.sec.gov/Archives/edgar/data/0001713445/000171344526000114/earningspressreleaseq326.htm)
- Platform: [Reddit Developer Platform (Devvit)](https://developers.reddit.com/docs/)
- Open-source foundations: Devvit Web, React, Hono, Vite, TypeScript, and the Fredoka and Nunito fonts (SIL Open Font License). The project began from Reddit's official `devvit-template-react`.

## Built with

devvit, devvit-web, reddit-api, redis, react, typescript, hono, vite, node.js, canvas, web-audio-api, html5, css3

## Team

- **Ahammad Shawki** (u/ahammadshawki8): game design, the client, the board renderer, sound and the game engine.
- **Ahnaf Jamil** (u/Ahnaf_Jamil): the Devvit server, Redis data, scheduler jobs, game rules and fair play.
- **Nourin Richi:** the idea, the knot drawings, the brand and Purl, the documentation and the Devpost story.
- **Mohammad Ashfaqul Hasan:** testing on Reddit and the demo film.

Unwind. Every knot hides a little wonder.
