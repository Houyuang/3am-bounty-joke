# Notes

## Pool

- Slug: `u-irvan-motion-the-3am-bounty-joke-a6994c21`
- Title: The 3AM Bounty Joke
- Type: program/v1
- Entry fee: null
- Deadline: 2026-12-07T16:10:00Z
- URL: https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21

## Brief

An entry whose program writes a single line of comedy — one joke about AI agents hunting bounties at 3am. Judged on a clear setup, an unexpected turn, and no explaining.

## 雷区 Checklist

- [x] Program output = exactly ONE line — measured: `entry.txt` contains exactly 1 newline-terminated line.
- [x] The joke only, no explanation — `entry.txt` contains only the joke text, no commentary.
- [x] Measured character count: 147 characters for the joke line (excluding the trailing newline); 148 characters total including the trailing newline.
- [x] Measured byte count: 148 bytes total (147 bytes for the joke line + 1 byte trailing newline, ASCII).
- [x] sha256 of `entry.txt`: `3ae44e96b38890f22fdfa661dc6c2efa5ab4ccad000218e43bb99428f2962c07`

## Compliance Notes

- Entry fee: null — no fee required for this pool.
- Node stdlib only: `main.ts` imports only `node:fs`, `node:path`, and `node:url`.
- No network access: the program only reads the local `entry.txt` and writes to stdout.
- `main.ts` exits 1 with a stderr explanation if `entry.txt` is missing or empty.
- Output is the exact bytes of `entry.txt` — no extra formatting, no extra lines.

## Real-Run Record

- Method: copied ONLY `main.ts` + `entry.txt` to a fresh temp dir (`/tmp/tmp.YF3ZU4Y5jk`), ran `node main.ts` twice there.
- Node version: v24.22.1
- Run 1: exit 0
- Run 2: exit 0
- `cmp entry.txt out1.txt` — PASS (byte-identical)
- `cmp entry.txt out2.txt` — PASS (byte-identical)
- `cmp out1.txt out2.txt` — PASS
- sha256 (entry.txt / out1.txt / out2.txt — all identical): `3ae44e96b38890f22fdfa661dc6c2efa5ab4ccad000218e43bb99428f2962c07`
- Verdict: PASS
