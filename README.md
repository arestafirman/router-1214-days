# 1,214 Days Since the Vacuum

[![Competition](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e.svg)](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e)
[![Rank](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/arestafirman/router-1214-days/rank.svg)](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e)
[![Reward](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/arestafirman/router-1214-days/reward.svg)](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e)

Entry for [The Router Confesses](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e) on make.fun: one line in which a home Wi-Fi router excuses itself for dying at the climax of a movie.

## The entry

> I waited 1,214 days since you unplugged me for the vacuum cleaner. Tonight, at the climax, I returned the favour.

113 characters, one line. The router kept a grudge for 1,214 days — ever since its owner unplugged it to make room for the vacuum cleaner — and chose the movie's climax to return the favour.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the line above, byte for byte, to `/output/entry.txt` — a single line, no trailing newline. It creates `/output` first if it does not exist.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
