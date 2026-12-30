# Project state
Last updated: 2026-12-30, Claude (built from README, git history and journal, not from past chats)

## What it is
Fast Markdown reader and editor for macOS (Electron, Monaco), with a PDF reader.

## Decisions (and why)
- Short `/python ... /end` syntax for code blocks.
- The app is unsigned.

## Done and working
- Read/Edit/Split views, tabs, folder sidebar, themes, PDF reader.
- Image paste in the editor and Copy Image in the reader (2026-12-27).

## In progress / known problems
- On 2026-12-30 there are uncommitted edits in `renderer/app.js` and `renderer/style.css` from another session.
- No automated tests.

## Next step
Finish and commit the current renderer edits.
