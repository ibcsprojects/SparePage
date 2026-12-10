# Handoff

**This file is regenerated, not the record.** If anything here seems
incomplete, `docs/dev-log/` is authoritative. Start with
`docs/dev-log/README.md`, then the most recent entry.

Last updated: 2026-12-10, after the public launch and the Arc sign-in report.
Based on: main@d37f027

## Paste this to start the next session

```
Continue work on SparePage. First read HANDOFF.md at the repo root, then
docs/dev-log/2026-12-10-01.md. Don't re-derive context, it's written down.

Decide first: sign-in fails outside Google Chrome (Arc shows Error 400).
Should we only say "Google Chrome only" for now, or also add a
launchWebAuthFlow fallback in a new release?

Standing rules for this work: no Claude attribution in commits or pull
requests. Cata is "he".

Push policy: the wrap-up never pushes, so nothing here has been published.
Don't push anything unless I ask in that session.

Before anything else, run `git status` and `git log --oneline d37f027..HEAD`.
If the repo has moved in ways HANDOFF.md doesn't mention, tell me first.

Then: handle the sign-in decision, and continue the Word add-in.
```

## Status in one paragraph

The Chrome extension (0.2.2) is public in the Chrome Web Store and Google has
verified its sign-in. sparepage.app is updated for launch. The Word add-in works
when sideloaded and is not submitted to Microsoft. Sign-in works only in Google
Chrome.

## Immediate next step

1. Push the waiting commits.
2. Say "Google Chrome only" on the site and store (or build the fallback).
3. Word add-in: confirm Find, Apply and Undo in real Word, then set up submission.

## Read before proposing new work

`docs/dev-log/2026-12-10-01.md`
