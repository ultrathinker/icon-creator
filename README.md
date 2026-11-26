# Icon Creator

A plugin for ChatGPT and Codex that turns a plain-language description, your own
image file, or a set of your pictures into finished, cross-platform application
icon sets - reviewed at real sizes down to 16 px.

    Make an app icon set for a timer app for focus sessions
    Make an icon set from C:\art\my-logo.png
    Make icon sets for every picture in C:\art\icon-ideas

## Three ways in

- **Draw mode** - the assistant designs the icon as SVG from your description,
  from the project in the current folder, or a random subject; one or several
  different icons, optionally previews for your approval first.
- **File mode** - one image you bring (PNG, JPEG, WebP, GIF, BMP or SVG)
  becomes one icon set.
- **Folder mode** - a folder of your pictures (or up to 20 uploaded pictures),
  for example several ideas from a designer or from an image tool you use: the
  assistant lists them, changes the list as you say ("keep only the first 5",
  "drop 3 and 7") until you confirm, and builds a full icon set for every
  picture on it, with contact sheets to compare them at 64, 32 and 16 px.

For your own pictures you choose how each becomes an icon: automatic (a plain
background is removed, a picture that fills its square is cut to a rounded
square), rounded square, or circle. An SVG file is rewritten as a clean copy
before anything is shown.

## What you get

| Part | Files |
|---|---|
| Master | `icon-1024.png` (transparent) and `icon.svg` for a drawn or SVG icon |
| Windows | `windows/<name>.ico` - PNG entries at 16, 24, 32, 48, 64, 128, 256 |
| macOS | `macos/<name>.icns` - PNG entries 16-1024 px including the retina ones |
| Linux | `linux/hicolor/<N>x<N>/apps/<name>.png` (11 sizes), `linux/scalable/apps/<name>.svg`, `linux/<name>.desktop` |
| Web | `web/favicon.ico` (16/32/48), `web/favicon.svg`, `web/apple-touch-icon.png` (180), `web/icon-192.png`, `web/icon-512.png`, `web/icon-maskable-512.png`, `web/site.webmanifest`, `web/head.html` |

A set made from a raster picture has no SVG files. The assistant finishes with
the wiring lines for your project type (.NET, Xcode, Linux, Electron, Tauri,
Qt, Python GUIs, web).

## How it works

The plugin contains instructions only - no scripts and no programs.

- **On your computer** (Codex, or the ChatGPT desktop app in a local thread):
  pictures come from a Chromium-based browser already installed (Edge is part
  of Windows 10 and 11; Chrome, Chromium or Brave also work), started without a
  window. Every icon and picture is placed into a small wrapper SVG and shown in
  the browser's image mode, where no script runs and nothing outside the file
  is loaded. Packing uses Python with Pillow if you have it, `sips` and
  `iconutil` on macOS, or a short script the assistant writes. The sets are
  written into the folder you choose.
- **In ChatGPT (web, desktop, phone):** a card in the chat shows the icon at
  every size and builds the sets in your own browser; you pick your pictures in
  the card, they never leave your device, and you get one ZIP file. The
  assistant's icon drawing passes through the plugin's tool at
  icon-creator.appshub.net, which only checks it and hands it to the card.

If a tool is missing on your computer, the assistant tells you what to install
and asks first; it never installs anything on its own.

## Privacy

No telemetry, no accounts, and your pictures stay on your device. See [PRIVACY.md](PRIVACY.md) and [TERMS.md](TERMS.md).

## License

MIT
