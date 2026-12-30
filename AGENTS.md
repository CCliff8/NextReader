# NextReader

Markdown reader and editor for macOS (Electron), with a PDF reader.

## Layout
- `main.js`, `preload.js`: Electron process
- `renderer/`: interface
- `build/`: icons; `dist/`: build output

## Run
- `npm install`, `npm start`
- `npm run dist` builds the macOS installer

See `README.md` for details.

## Sessions
- At start, read `STATE.md`.
- After each significant task, and on `end-sesh`, rewrite `STATE.md`: the whole current state, not a log.
- For a non-trivial feature, write a spec first (`write-feature-spec`, saved in `specs/`) and code only after approval.
- If an idea is approved but not built now, add it to `BACKLOG.md` (template in `myskills/templates/`). Before building a backlog item, check its status, the commits (`git log --grep <ID>`) and the code. When done, set it to `fatta` and put the ID in the commit message.

## Checks
Run before saying a task is done: `node --check main.js && node --check preload.js && node --check renderer/app.js` (no tests); lint: `npx --yes oxlint@1.100.0 -D correctness -A no-useless-escape -A no-unused-expressions -A no-useless-spread -A no-unused-vars main.js preload.js renderer`.

## Safety
- Never force-push.
- Never delete anything outside this project.
- Never commit or print secrets (`.env`, tokens, credential files, personal data).
