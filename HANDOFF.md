# Handoff

**This file is regenerated, not the record.** If anything here seems
incomplete, `docs/dev-log/` is authoritative. Start with
`docs/dev-log/README.md`, then the most recent entry.

Last updated: 2026-12-10, after the public launch and the Arc sign-in report.
Based on: main@552b6d0

## Paste this to start the next session

```
Continue work on SparePage. First read HANDOFF.md at the repo root, then
docs/dev-log/2026-12-10-01.md. Don't re-derive context, it's written down.

Nothing is blocking. The website now says sign-in works only in Google Chrome.
A launchWebAuthFlow fallback for other browsers is undecided and can wait.

Standing rules for this work: no Claude attribution in commits or pull
requests. Cata is "he".

Push policy: the wrap-up never pushes, so nothing here has been published.
Don't push anything unless I ask in that session.

Before anything else, run `git status` and `git log --oneline 552b6d0..HEAD`.
If the repo has moved in ways HANDOFF.md doesn't mention, tell me first.

Then: continue the Word add-in (confirm Find, Apply and Undo in real Word).
```

## Status in one paragraph

The Chrome extension (0.2.2) is public in the Chrome Web Store and Google has
verified its sign-in. sparepage.app is updated for launch. The Word add-in works
when sideloaded and is not submitted to Microsoft. Sign-in works only in Google
Chrome.

## Immediate next step

1. Push the waiting commits.
2. Add "Google Chrome only" to the store description (the website already says it).
3. Word add-in: confirm Find, Apply and Undo in real Word, then set up submission.

## Read before proposing new work

`docs/dev-log/2026-12-10-01.md`
