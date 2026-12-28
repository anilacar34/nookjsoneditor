<p align="center"><img src="build/icon.svg" alt="" width="88"></p>

<h1 align="center">nookjson</h1>

<p align="center">
  A desktop home for the JSON you keep pasting into scratch files — folders,
  tags, search, editors side by side, and a real diff between them.<br>
  Everything stays in one local SQLite file. No account, no server, nothing
  leaves the machine.
</p>

<p align="center">
  <a href="https://nookjsoneditor.onlinecs.org"><b>Website</b></a> ·
  <a href="https://github.com/anilacar34/nookjsoneditor/releases/latest"><b>Download</b></a> ·
  <a href="https://nookjsoneditor.onlinecs.org/privacy.html">Privacy</a> ·
  an <a href="https://onlinecs.org">onlinecs</a> app
</p>

<p align="center">
  <a href="https://github.com/anilacar34/nookjsoneditor/actions/workflows/build.yml"><img src="https://github.com/anilacar34/nookjsoneditor/actions/workflows/build.yml/badge.svg" alt="Build"></a>
</p>

<p align="center">
  <img src="docs/screenshot.png" alt="nookjson in the Nook theme: folder tree filtered by two tags, and two editors side by side" width="900">
</p>

## Features

- **Folders and tags** — your documents in a nested folder tree; tick one or more tags to narrow the tree to documents carrying any of them, and search by name, folder or tag.
- **Recent** — a second sidebar tab with the documents you opened last, with its own search.
- **Side-by-side editors** — as many as fit, grouped into tabs, each with its own document and font size; drag a splitter to resize.
- **A real diff** — compare two editors key by key, unsaved edits included.
- **Text, tree and table** views with validation and formatting.
- **Drag and drop** — drop a file onto an editor to open it, onto a folder to move it, onto a tag to add it.
- **Backup and restore** — add loose `.json` files, export one document or the whole store, restore from a backup.
- **Fifteen themes** — six light, nine dark, or follow the system.
- **English and Turkish**, switched on the fly.
- **Shortcuts** — <kbd>Ctrl</kbd>+<kbd>K</kbd> search, <kbd>Ctrl</kbd>+<kbd>S</kbd> save, <kbd>Ctrl</kbd>+<kbd>B</kbd> toggle the sidebar.

## Download

| System | File | First start |
| --- | --- | --- |
| Linux | [nookjson-linux-x64.AppImage](https://github.com/anilacar34/nookjsoneditor/releases/latest/download/nookjson-linux-x64.AppImage) | `chmod +x` the file, then run it |
| Windows 10 and 11 | [nookjson-windows-x64.exe](https://github.com/anilacar34/nookjsoneditor/releases/latest/download/nookjson-windows-x64.exe) | "Windows protected your PC" → **More info** → **Run anyway** |
| macOS (Intel and Apple silicon) | [nookjson-macos.dmg](https://github.com/anilacar34/nookjsoneditor/releases/latest/download/nookjson-macos.dmg) | System Settings → Privacy & Security → **Open Anyway** |

The app is not signed with a paid developer certificate, which is why Windows
and macOS ask the first time. GitHub builds every file from this source and
starts it before publishing; checksums are in
[SHA256SUMS](https://github.com/anilacar34/nookjsoneditor/releases/latest/download/SHA256SUMS). You can also
[build it yourself](#building-from-source).

## Where your data lives

One SQLite file in your user folder, so updating the app never touches it:

| Platform | Path |
| --- | --- |
| Linux | `~/.config/nookjson/db.sqlite` |
| Windows | `%APPDATA%\nookjson\db.sqlite` |
| macOS | `~/Library/Application Support/nookjson/db.sqlite` |

Use **Export** in the app to keep backups.

## Building from source

Needs Node.js and npm.

```bash
npm install
npm start          # run the app
npm run dist       # build the package for your system into dist/
```

`npm run dist` makes an AppImage on Linux, an installer on Windows and a disk image on macOS.

On Linux, `./build.sh` does the same build inside Docker, with nothing but Docker on the host.

**How it is put together:** Electron with a small Express server on
`127.0.0.1` that serves both the UI and a JSON API, and `node:sqlite` for
storage, so there are no native modules to compile. The UI in `renderer/` is
plain JavaScript with no build step; the editor is
[vanilla-jsoneditor](https://github.com/josdejong/svelte-jsoneditor).

## Website

`site/` is the static landing page for
[nookjsoneditor.onlinecs.org](https://nookjsoneditor.onlinecs.org), with the
privacy policy and terms. Upload its contents to the web root; preview locally
with `python3 -m http.server 8765 --directory site`.

## License

[MIT](LICENSE). The nookjson name and logo identify this project; please don't
use them in a way that suggests a fork comes from us.
