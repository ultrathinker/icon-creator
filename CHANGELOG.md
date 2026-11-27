# Changelog

All notable changes to this project are documented here. The project uses Semantic Versioning.

## [2.0.1]

### Changed
- A new plugin icon: a grid of app tiles with a plus.

## [2.0.0]

### Changed
- The plugin now contains instructions only: no scripts and no programs. Claude makes every picture with a
  Chromium-based browser already on the computer (Edge is part of Windows 10 and 11), started without a window,
  and packs the `.ico` and `.icns` files with Python and Pillow, the macOS image tools, or a short script it writes.
  Node is no longer needed.
- Every icon and picture is shown only through a wrapper SVG in the browser's image mode, where no script runs
  and nothing outside the file is loaded. A user's SVG is rewritten as a clean copy before anything is shown.
- Folder mode builds a full icon set for every picture of the folder: Claude lists the first 20 pictures by name
  (never subfolders), changes the list as the user says, and goes on only after the user confirms it.
- New question for the user's own pictures: automatic, rounded square or circle. A picture that fills its whole
  square is cut to a rounded square, which needs no extra tools.

### Removed
- The bundled Node scripts and their tests. Versions up to 1.0.4 are kept unchanged in the `archive-1.0.4` branch
  and under their tags.
