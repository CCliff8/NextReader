# Project state
Last updated: 2026-12-31, Claude (checked against the repo, git log and the installed app)

## What it is
Fast Markdown reader and editor for macOS (Electron, Monaco), with a PDF reader, in the spirit of Notepad++. Public repo.

## How the owner wants to work here
- Wants an installable app that just works; behaviour modelled on Chrome tabs and shortcuts.
- Push to GitHub when a change is confirmed or asked for.
- No personal data in the public repo; commits use the GitHub noreply address.

## Decisions (and why)
- `/python ... /end` short syntax so code is easy to write.
- Unfenced SQL and Python are highlighted too, because plain text in notes was not coloured.
- Ambiguous-character boxes disabled: typographic apostrophes were highlighted.
- The app is unsigned (right-click, Open on first launch).

## Done and working
- Read/Edit/Split views, light, dark and soft themes, folder sidebar, welcome page on new tabs.
- PDF reader, drag-and-drop opening, tab rename and reorder, image paste and Copy Image.
- Tab row shrinks and scrolls; Cmd+T and Cmd+N new tab; Cmd+W closes, closing the last tab quits (commit b7b39cc).

## In progress / known problems
- Quitting the app discards unsaved tabs without warning (no autosave or drafts).
- The installed app in /Applications contains the tab bar change (checked 2026-12-31), but the owner has not confirmed that it, Cmd+T or Cmd+W on the last tab behave well.
- Install: `npm run dist`, then the dmg in `dist/`; the copy in /Applications does not update by itself.
- No automated tests. Syntax check and lint (see `AGENTS.md`) pass on 2026-12-31.
- No `specs/` or `BACKLOG.md` yet; no unfinished code.

## Next step
Ask the owner whether the tab row, Cmd+T and Cmd+W on the last tab work in the installed app.
