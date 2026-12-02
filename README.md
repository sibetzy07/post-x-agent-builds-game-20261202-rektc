# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/sibetzy07/post-x-agent-builds-game-20261202-rektc/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/sibetzy07/post-x-agent-builds-game-20261202-rektc/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

An entry for the make.fun bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) ($100, top 50 share the rewards).

## What happened

One prompt — *"Build a tiny Snake game in a single HTML file, canvas, arrow keys / WASD, score, game over screen"* — and an AI coding agent did the rest: it wrote the game, verified it plays (the snake moves, eats, scores), recorded it running, and cut a short vertical video about the build. The video ends with make.fun's referral end card carrying my referral code.

## The game

`snake.html` — a single self-contained file. Canvas Snake on a 20×20 grid: arrow keys or WASD to steer, red dots to eat, score +10 per dot, game-over screen with restart on Space. Open it in any browser and play.

## The video

`final-video.mp4` (1080×1920, 30 fps, ~22 s) shows the prompt, the agent working in the terminal, the finished game running, and ends with make.fun's referral end card (referral code `vrw8s2cx`). The video is posted natively on X; this repository hands in the post's address.

## The post

`POST.json` names the X post (native video, public account, post text carries make.fun / `@makefunai` and my play code `makefun-dome-monsoon-bilberry`).

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from this repository to `/output/POST.json`. That is all it does; the post itself is the entry.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
