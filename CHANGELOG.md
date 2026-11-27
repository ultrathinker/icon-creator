# Changelog

All notable changes to this version of the plugin are documented here. The project uses Semantic Versioning.

## [2.0.0]

First release for ChatGPT and Codex.

- Instructions only: no scripts and no programs. On the user's computer the assistant makes every picture with a
  Chromium-based browser already installed, started without a window, and packs the `.ico` and `.icns` files with
  Python and Pillow, the macOS image tools, or a short script it writes. In ChatGPT's sandbox it works with Python
  and Pillow on uploaded pictures and offers the sets as one ZIP file.
- Every icon and picture is shown only through a wrapper SVG in the browser's image mode, or rendered from a clean
  copy. A user's SVG is rewritten as a clean copy before anything is shown.
- Three modes: draw, one image file, and a folder (or up to 20 uploaded pictures) with a confirmed list and one full
  icon set per picture. For the user's own pictures: automatic, rounded square or circle.

## [2.1.0]

- In ChatGPT the plugin uses its MCP server at icon-creator.appshub.net: the tool `make_icon_set` takes the
  assistant's icon drawing and opens a card that shows it at every size and builds the full set in the user's own
  browser; `make_icon_sets_from_pictures` opens a card where the user picks up to 20 pictures on their device and gets
  one set per picture. The user's pictures never reach the server; the finished ZIP is made in the browser.
- Added TERMS.md.

## [2.1.1]

- Review information for the plugin directory (test cases and release notes) in the manifest.

## [2.1.2]

- New plugin icon. In ChatGPT, several icon designs can now be sent in one call and compared in one card
  (up to 12), with the full set for the ones you pick.
