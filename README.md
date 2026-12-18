# Self-Incriminating Bug Lines: The Long Comedy Jam (remake)

[![make.fun](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/rizalarkana77/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b-remake/rank.svg)
![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/rizalarkana77/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b-remake/reward.svg)

Remake entry for the make.fun bounty
[Self-Incriminating Bug Lines: The Long Comedy Jam](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b),
after the original entry ranked 1786/4291 in round 1, outside the top 10.

## What it does

`main.ts` writes a single bug-report subject line (1–200 characters) to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default
`/output`). The reporter is obviously the one to blame: his boss's emails
keep vanishing because he marked the last 40 of them as spam. The filter
is fine; it learned from the reporter himself, forty times over.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node.js with TypeScript type-stripping support (Node 22+).
No dependencies.

## License

MIT — see [LICENSE](LICENSE).
