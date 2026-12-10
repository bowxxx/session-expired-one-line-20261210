# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounties/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/bowxxx/session-expired-one-line-20261210/rank.svg)](https://make.fun/bounties/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/bowxxx/session-expired-one-line-20261210/reward.svg)](https://make.fun/bounties/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for the make.fun bounty
["Your Session Has Expired: The One-Line Version That Hurts"](https://make.fun/bounties/u-azazex-your-session-has-expired-the-one-line-6bbcc24e):
rewrite the dreaded "your session has expired, please log in again" notice
as one funny, painful line of at most 199 characters.

The program writes exactly one line to `entry.txt` in the output directory.
It validates the line first (non-empty, single line, 1–199 characters) and
fails hard if the gate is violated, so an invalid entry can never slip out.

## Run

Requires Node.js 22. No dependencies, no network, deterministic.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

If `MAKEFUN_OUTPUT_DIR` is not set, output goes to `/output`.

## License

MIT — see [LICENSE](LICENSE).
