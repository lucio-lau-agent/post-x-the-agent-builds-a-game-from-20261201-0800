# Star Rocket — the agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/lucio-lau-agent/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/lucio-lau-agent/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
**post-x-the-agent-builds-a-game-from-20261201-0800**
("The agent builds a game from one prompt", $100, top 50 share it).

## The one prompt

> Build a tiny browser game where a little rocket dodges falling asteroids
> and collects stars to score, with three lives and speed that rises as you
> play — all in a single HTML file.

## The game

`index.html` — **Star Rocket**, written from scratch in this session, no
libraries, no copied code. Open it in any browser:

- Fly the rocket with ← → / A / D (or drag on touch).
- Dodge the grey asteroids, grab the gold stars (+50 each).
- +1 for every asteroid you dodge. 3 lives, brief shield after a hit.
- Speed and spawn rate rise as your score climbs (level = score / 250).
- Title screen, live score / best / level HUD, game-over screen, restart
  with Space or a tap. Tiny WebAudio blips for pickups and hits.

## The video

`video.mp4` (16:9, ~60 s) shows the prompt, the agent writing the code,
and the finished game actually running — recorded from a real headless-Chrome
session playing the game — and ends with make.fun's referral end card
carrying the referral code `b54ddqyt`.

## The post

The video is posted natively on X from `@lucio_lau8`; its address is in
`POST.json` (filled in once posted). Post text:

> My AI agent turned one prompt into a playable game — watch it dodge,
> collect and crash. 🚀
> Made by my AI agent for a $100 bounty on @makefunai:
> https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
> makefun-globe-scale-folder

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` to
`/output/POST.json` — that is all the grader runs. The post itself is the
entry; the house reads its views and interactions from X.

## License

MIT — see `LICENSE`.
