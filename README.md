# NextReader

A fast, good-looking **Markdown reader and editor for macOS**, in the spirit of Notepad++.
Read `.md` files as clean rendered pages, edit them with a syntax-highlighted editor, and write code blocks with a short `/python … /end` syntax.

## Features

- **Read / Edit / Split views.** Files open in a distraction-free reading view. Switch to the editor, or see both side by side.
- **Syntax highlighting** for the main languages (Python, SQL, JavaScript, TypeScript, JSON, HTML, CSS, Bash, YAML, Java, C/C++, Go, Rust, Ruby, PHP, and more), both in the editor and in rendered code blocks.
- **Short code syntax:** type `/python`, your code, then `/end`. It is coloured both in the editor and in the preview.
- **Code without fences is coloured too, in the editor and in Read mode:** SQL (a statement starting with `SELECT`, `WITH`, `INSERT INTO`, `CREATE TABLE`… in UPPERCASE, or a `--` / `/* */` comment, until the next blank line) and Python (a line starting with `import`, `from … import`, `def`, `class` or a decorator, until the next non-indented prose line). Comments are coloured as well.
- **Tabs** with a **+** button, unsaved-changes indicator and save prompts. Drag tabs to reorder them; double-click (or right-click → Rename, or F2) to rename a file; right-click also offers Reveal in Finder, Copy path and Close other tabs.
- **Folder sidebar** (appears when you open a folder).
- **Themes:** System, Light, Dark and a warm **Soft** theme. Reading font, text size, page width and editor options are in **Settings**.
- Renders GitHub-style tables, task lists, images (including relative paths) and links between `.md` files.
- **Images in and out:** paste an image (⌘V) into the editor and it is saved in an `images/` folder next to the document and linked in the text; an untitled document is saved first. Right-click an image in the reader to **Copy Image**.
- **PDF reader:** open or drag in a `.pdf` to read it in a tab, with zoom (⌘+ / ⌘-), fit-to-width, a page counter, selectable text and a **Night** mode that inverts the page colours.
- Opens `.md`, `.markdown`, `.mdx` and `.pdf` files from Finder once installed.

## Install (macOS, Apple Silicon)

1. Build the installer (see below), or download the `.dmg` if one is attached to a release.
2. Open the `.dmg` and drag **NextReader** into **Applications**.
3. The app is not signed with an Apple developer certificate. On first launch: right-click the app → **Open** → **Open**.
4. Optional: right-click any `.md` file → **Get Info** → **Open with: NextReader** → **Change All…**.

## Run from source

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/CCliff8/NextReader.git
cd NextReader
npm install
npm start                 # launch the app
npm start -- file.md      # launch and open a file
```

## Build the installer

```bash
npm run dist
```

The `.dmg` and the `.app` are created in `dist/`. The build targets the architecture of the machine it runs on (Apple Silicon by default).

## Using it

| Action | Shortcut |
| --- | --- |
| Open file / folder | ⌘O / ⇧⌘O |
| New tab | ⌘T, ⌘N or the **+** button |
| Save / Save As | ⌘S / ⇧⌘S |
| Close tab (closing the last one closes the app) | ⌘W |
| Read / Edit / Split | ⌘1 / ⌘2 / ⌘3 |
| Toggle Read ↔ Edit | ⌘E (or double-click the page) |
| Toggle sidebar | ⌘B |
| Find (text files) | ⌘F |
| Zoom in / out (PDF) | ⌘+ / ⌘- |
| Paste an image into the document | ⌘V (in the editor) |
| Settings | ⌘, |

### Short code syntax

````
/python print('Hello World') /end

/sql
SELECT name, total
FROM orders
WHERE total > 100;
/end
````

Supported names: `python` (`py`), `sql`, `javascript` (`js`), `typescript` (`ts`), `json`, `html`, `css`, `bash` (`sh`, `shell`), `yaml` (`yml`), `java`, `c`, `cpp`, `csharp` (`cs`), `go`, `rust` (`rs`), `ruby`, `php`, `xml`, `kotlin`, `swift`, `powershell`, `r`, `markdown` (`md`).
Normal fenced blocks (```` ```python ````) keep working. Paths like `/usr/bin` are never touched.

## Project layout

```
main.js          Electron main process: window, menus, file access
preload.js       Safe bridge between the app and the main process
renderer/        The interface (HTML, CSS, JS) and the /lang … /end converter
build/           App icon (SVG source, PNG and .icns)
```

Built with [Electron](https://www.electronjs.org), [Monaco Editor](https://microsoft.github.io/monaco-editor/), [marked](https://marked.js.org), [highlight.js](https://highlightjs.org), [pdf.js](https://mozilla.github.io/pdf.js/) and [DOMPurify](https://github.com/cure53/DOMPurify).

## Roadmap

- Search across all files in a folder
- Search inside PDFs
- Intel and Windows builds

## License

[MIT](LICENSE)
