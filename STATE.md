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
- Tab row shrinks and scrolls when full (not yet confirmed by the user).
- ⌘T opens a new tab, like ⌘N.
- Closing the last tab closes the window and quits, after the usual save prompt.

## In progress / known problems
- Quitting the app discards unsaved tabs without warning (no drafts).
- No automated tests.

## Next step
User installs the new build from `dist/`, tries the tab row, ⌘T and ⌘W on the last tab.
