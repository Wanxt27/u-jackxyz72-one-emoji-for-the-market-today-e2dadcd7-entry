# One Emoji for the Market Today

[![make.fun · u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/Wanxt27/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/Wanxt27/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

Entry for the [One Emoji for the Market Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) bounty on make.fun ($2, top 3).

## The emoji

> 🩸

Friday 5 December 2026 was a bloodbath: the S&P 500 fell 1.47%, the
Nasdaq 2.37%, Nvidia 7.8% on a delayed 10-Q filing, a weak jobs report
(-6K payrolls) pushed the VIX up 17.4%, and Bitcoin crashed about 17% in
a day to roughly $42K — its lowest since January 2024 — with $3.8B in
liquidations. Gold was the only green name. One blood drop says all of
that at a glance, with no words needed: the market is bleeding.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single emoji (U+1FA78) plus a trailing
newline — 5 bytes in total. It is deterministic: repeated runs produce
byte-identical output. It never deletes the output directory itself, only
its known file, and it verifies the written bytes by read-back plus a
gate self-check (1–280 characters, exactly one emoji) and a pinned
5-byte length.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/emoji-out node main.ts
cat /tmp/emoji-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
