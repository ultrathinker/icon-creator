# Icon Creator

A Claude Code plugin that turns a plain-language description, your own image
file, or a folder of your pictures into a finished, cross-platform application
icon set - reviewed at real sizes down to 16 px.

```
/icon a timer app for focus sessions
/icon C:\art\my-logo.png
/icon C:\art\icon-ideas
```

## Install

In Claude Code, install **Icon Creator** from the plugin directory (`/plugin`), or from this repository:

    /plugin marketplace add ultrathinker/icon-creator
    /plugin install icon-creator@icon-creator

## Three ways in

- **Draw mode** - Claude designs the icon as SVG from your description, from
  the project in the current folder, or a random subject; one or several
  different icons, optionally previews for your approval first, optionally one
  helper agent per icon in parallel.
- **File mode** - one image you bring (PNG, JPEG, WebP, GIF, BMP or SVG)
  becomes one icon set.
- **Folder mode** - a folder of your pictures, for example several ideas from
  a designer or from an image tool you use: Claude takes the first 20 pictures
  by name (never subfolders), shows you the list, changes it as you say ("keep
  only the first 5", "drop 3 and 7") until you confirm, and builds a full icon
  set for every picture on it, with contact sheets to compare them at 64, 32
  and 16 px.

For your own pictures you choose how each becomes an icon: automatic (a plain
background is removed, a picture that fills its square is cut to a rounded
square), rounded square, or circle. An SVG file is rewritten as a clean copy
before anything is shown.

Every icon gets the mandatory 16 px test before it is exported.

## What you get

| Part | Files |
|---|---|
| Master | `icon-1024.png` (transparent) and `icon.svg` for a drawn or SVG icon |
| Windows | `windows/<name>.ico` - PNG entries at 16, 24, 32, 48, 64, 128, 256 |
| macOS | `macos/<name>.icns` - PNG entries 16-1024 px including the retina ones |
| Linux | `linux/hicolor/<N>x<N>/apps/<name>.png` (11 sizes), `linux/scalable/apps/<name>.svg`, `linux/<name>.desktop` |
| Web | `web/favicon.ico` (16/32/48), `web/favicon.svg`, `web/apple-touch-icon.png` (180), `web/icon-192.png`, `web/icon-512.png`, `web/icon-maskable-512.png`, `web/site.webmanifest`, `web/head.html` |

A set made from a raster picture has no SVG files. Claude finishes with the
wiring lines for your project type (.NET, Xcode, Linux, Electron, Tauri, Qt,
Python GUIs, web).

## How it works

The plugin contains instructions only - no scripts and no programs. Claude
does the work with what your computer already has:

- **Pictures:** a Chromium-based browser (Edge is part of Windows 10 and 11;
  Chrome, Chromium or Brave also work), started without a window. Every icon
  and picture is placed into a small wrapper SVG and shown in the browser's
  image mode, where no script runs and nothing outside the file is loaded.
- **Packing:** Python with Pillow if you have it, `sips` and `iconutil` on
  macOS, otherwise a short script Claude writes in PowerShell or Python to put
  the PNG files into the `.ico` and `.icns` containers.

Removing a plain background from your own picture needs Pillow. If a tool is
missing, Claude tells you what to install and asks first; it never installs
anything on its own. Every command runs through Claude Code's normal permission
prompts.

## Earlier versions

Versions up to 1.0.4 bundled Node scripts. They are kept unchanged in the `archive-1.0.4` branch and under their
tags; they are no longer maintained.

## Privacy

Nothing leaves your computer: no network requests, no telemetry. The one
exception is a missing tool (for example Pillow) that you agree to install. See
[PRIVACY.md](PRIVACY.md).

## License

MIT
