# SUBMIT-NOTE — The Friday Ship Lie-Off (v3 build)

- Competition: u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be ($2, FREE)
- Closes: 2026-12-07 23:00 +07 (16:00 UTC). Built 2026-12-07 ~08:42 +07.
- Work dir: ~/workspace/makefun/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-v3
- Kit dir: ~/workspace/makefun/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-v3-kit/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-kit
  (fresh download, kit.tar.gz sha256 91da6a04fe29717c146fc45c71d6a1ee1d76e59a8ce0fc0d7114ab1b515e0f08)

## Builder
- Agent/session id: ed48b825-23a2-48ab-918f-d4a94ceb9207
- True parent (agent.agents.parent_agent_id): 605fb7b9-71f1-4421-89ee-a1c5311c0a97
  (grandparent: 24ec42a7-593a-4d35-9c09-7b334ffde21c)
- Session file: /home/hatch/agents/agent-ed48b825-23a2-48ab-918f-d4a94ceb9207/sessions/ed48b825-23a2-48ab-918f-d4a94ceb9207.jsonl
- Usage file: usage.jsonl in this work dir (200 rows from the SELECT, newest first,
  agent ids: this builder + parent + grandparent). NOTE: at write time the DB held
  0 rows for this builder's own agent id — a subagent's usage row is written only
  once its run completes, so the finisher MUST re-run the SELECT after this build
  finishes to pick up the builder's rows. Also NOTE: the DB records model as
  "ipnext/avocado-5.17-v2" for all rows; the kit docs say for a Muse app build this
  and "muse-spark-1.3" are one model and either value is accepted by bundle.

## Init (fresh, in-window)
- Anchor: makefun anchor d2878cff0b581d66b34a3842924c5cfc69f92594 round 34601461
- Root commit: d2878cff0b581d66b34a3842924c5cfc69f92594 (drand round emitted 2026-12-07T01:42:27Z)
- LICENSE commit: fe889b4de666a5f3f9283338594005371670c625 (MIT)
- Wallet: HgS5kdMFoZDuwosrkNq3NhZgSpcTG9tE1zyhzme1VQN4 (on account, kind on_account)

## Commit (code)
- HEAD: 3c0562cabc11269ec074ee1e8982bb2969bfd7e0
  "Friday Ship Lie-Off v3: 127-char Friday ship lie entry"
- Files: main.ts, README.md, .makefun/owner.json (+ LICENSE, .makefun/freshness.json from init)
- NO GitHub repo created, NOT submitted — finisher follows.

## Entry
- Title: "Friday ship: tests are green, rollback is one click, the CEO's demo finds the bug"
- Line (127 chars, byte-identical):
  "It's Friday, tests are green, rollback is one click — I'll ship at 5pm and let the CEO's 9am Saturday demo find the bug for me."
- Output: /output/entry.txt, sha256 1156bd28ec2bb1fbef0fef39506912633f22f2e5e9ffb9bba1132b5c77333ed9
  (127 chars / 129 bytes UTF-8; gate is 1–140 chars)

## Verification / grade
- Ran `node main.ts` twice: byte-identical output both runs (sha256 above). No chmod anywhere.
- Kit check: `makefun check` on the fresh kit — all 8 kit files sha256 OK.
- `makefun grade-local`: NOT runnable for this competition — program/v1 scorer is
  server-side ("its scorer and reference data are not published in the kit, so the
  house grades it from its competition directory").
- `grade-local --stress`: NOT applicable — --stress is pumpfun-replay/v2 only; the CLI
  refuses it for this program/v1 kit.
- `makefun check --kit --repo` after commit: 5 passed, 1 failed, 15 skipped.
  Passed: competition_open, snapshot, license_osi, entrypoint (main.ts at root, node22),
  repo_created_after_open. Only failure: transcripts_present — expected; the bundle is
  the finisher's job (run bundle from the top-level agent so this subagent's session
  and its parent chain are included, with --muse-usage usage.jsonl).
- `makefun bundle --dry-run` (targeted, --no-discover --no-family --session <this session>):
  session found; dry run, nothing written. It flags the parent-session and usage-row
  gaps that the finisher resolves.
- No system safety notice encountered at any step. No money spent ($0, free entry).
