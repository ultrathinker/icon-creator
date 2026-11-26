# Making the pictures and packing the set

Read with `SKILL.md`. This plugin ships no code: you make every picture with a
browser started without a window and pack the files with what the machine has.
Write your helper files to `<root>/icon-work/helpers/`.

## Find the tools

**A Chromium-based browser** (the first one found is fine):

| System | Where to look |
|---|---|
| Windows | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` (part of Windows 10 and 11), `C:\Program Files\Google\Chrome\Application\chrome.exe`, the same paths under `C:\Program Files` and the user's own `AppData\Local` |
| macOS | `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, `/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge`, `/Applications/Chromium.app/Contents/MacOS/Chromium`, `/Applications/Brave Browser.app/Contents/MacOS/Brave Browser` |
| Linux | `google-chrome`, `google-chrome-stable`, `chromium`, `chromium-browser`, `microsoft-edge`, `brave-browser` (look them up with `command -v`) |

**Packing:** `python3` or `python` with Pillow (try `python -c "import PIL"`);
on macOS `sips` and `iconutil` are always there; on Windows, PowerShell is
always there. Pillow is optional. If it is missing and the user agrees, it is
installed with `python -m pip install --user pillow`; never install anything
without asking.

## The wrapper: how every picture is made

Never open an icon's SVG in the browser directly. Write a wrapper SVG that
places it as an image, and take a screenshot of the wrapper:

```xml
<svg xmlns="(the SVG namespace, as in svg-skeleton.md)" width="256" height="256">
  <image href="../concept-a.svg" width="256" height="256"/>
</svg>
```

- `width` and `height` of the wrapper and of the `<image>` are the size you
  want. Write one wrapper per size (`helpers/wrap-concept-a-256.svg`).
- The `href` is the icon file's path relative to the wrapper. A file placed
  with `<image>` is shown in the browser's image mode: scripts do not run and
  nothing outside it is loaded. That is why every picture, including the
  user's own pictures, goes through a wrapper.
- The same wrapper takes a PNG, JPEG, WebP, GIF or BMP picture as `href`: the
  browser fits it into the square, centred, without stretching, and the rest
  stays transparent.
- **Never put the user's file name or path into a wrapper.** First copy each
  picture you will use into its work folder under a fixed safe name
  (`source.png`, `source.jpg`, ... after its real format), and point the
  wrapper only at that copy by a plain relative name. A file name with `&`, a
  quote, `#` or `?` would otherwise break the wrapper or point it elsewhere.
  Escape every value you write into a wrapper as XML.

**Take the screenshot.** Arguments, in this order: `--headless=new
--disable-gpu --hide-scrollbars --mute-audio --no-first-run
--user-data-dir=<a new empty folder for this task, named icon-creator-browser plus a short unique suffix, inside the system's temporary folder: the folder that PowerShell's [System.IO.Path]::GetTempPath() or Python's tempfile.gettempdir() names; never inside <root> or next to it>
--disable-extensions --disable-sync --disable-background-networking
--disable-component-update --no-pings
--default-background-color=00000000 --window-size=<W>,<H>
--screenshot=<full path of the PNG to write> <full path of the wrapper>`.

- **Windows:** start the browser with PowerShell, hidden, and wait for it:
  `Start-Process -FilePath "<browser path>" -ArgumentList '<argument 1>','<argument 2>',... -WindowStyle Hidden -Wait`.
  Without `-Wait` the command returns before the picture exists. Even with
  it, the browser may write the PNG a moment after its launcher exits: wait
  until the file is there (up to ten seconds) before reading it.
- **macOS and Linux:** call the browser path with the same arguments.

After each screenshot check that the PNG exists and has exactly the size you
asked for (Pillow, `sips -g pixelWidth -g pixelHeight` on macOS, or the width
and height in bytes 16 to 23 of the PNG file, big-endian). Reuse one profile
folder for all screenshots of a task. One screenshot takes about a second; make
the pictures one after another, not all at once.

## Review sheets

A sheet is a bigger wrapper with several `<image>` elements, plus `<rect>`
backgrounds:

- one row on white (`#ffffff`) and one on near-black (`#1e1e1e`);
- each icon at 256, 64, 32 and 16 px, with 16 px of space between pictures;
- the 16 px picture also enlarged 8 times with hard pixel edges: first make the
  16 px PNG, then place THAT PNG at 128 x 128 with
  `style="image-rendering:pixelated"`;
- in folder mode, each picture at 64, 32 and 16 px and its number written next
  to it (`<text>` is fine in a sheet, it is only a label).

Set the window size to the sheet's width and height. Read the PNG.

## Preparing the user's picture (file and folder mode)

Check before decoding: a regular file, not a link, at most 25 MB; the picture
size from the header at most 8192 px on a side (Pillow reads the size without
decoding the pixels; otherwise read it from the header: PNG bytes 16 to 23,
GIF bytes 6 to 9, BMP bytes 18 to 25, JPEG the SOF marker, WebP its VP8, VP8L
or VP8X chunk). For an animated GIF or WebP take the first frame with Pillow;
without Pillow, say that the browser may show a later frame.

**With Pillow** (write a short script in `helpers/`):

1. Open the picture, take the first frame, convert it to RGBA.
2. Background: look at the four corner pixels. If all four are opaque and
   their colours differ by at most the tolerance (start with 32 per channel),
   fill the background from each corner with full transparency
   (`ImageDraw.floodfill` with that tolerance as `thresh`). This keeps light
   areas inside the motif that do not touch the edge. If the corners are
   already transparent, change nothing. If they are opaque but different (a
   photo, a gradient, a picture that fills its square), do not remove
   anything: cut it to a rounded square instead (next section). Skip this
   step when the user chose `Rounded square` or `Circle`.
3. Measure for your report: the share of pixels made transparent, and the box
   around the visible pixels (empty space around the motif, motif touching the
   edge).
4. Put the picture centred on a transparent square canvas as large as its
   longer side, then scale it down to 1024 px if it is bigger (never up), with
   the LANCZOS filter. Save `icon-work/master.png`.

To scale the master down to each size of the set, Pillow with LANCZOS gives
sharper small sizes than the browser.

**Without Pillow:** a picture whose corners are already transparent: make
`master.png` with the wrapper at the smaller of 1024 and the picture's longer
side (this centres it on a transparent square). Any other picture: a plain
background cannot be removed without Pillow, so cut it to a rounded square
instead (next section, at the smaller of 1024 and its shorter side), say so,
and mention that Pillow would allow removing the background.

## Cutting a picture to a shape

Used for `Rounded square` and `Circle`, and for `Automatic` when the picture
fills its square. The wrapper does it, no Pillow needed: put the picture into a
`<clipPath>` and the browser leaves everything outside it transparent.

```xml
<svg xmlns="(the SVG namespace)" width="1024" height="1024">
  <defs>
    <clipPath id="shape"><rect width="1024" height="1024" rx="225"/></clipPath>
  </defs>
  <image href="../picture.jpg" width="1024" height="1024" preserveAspectRatio="xMidYMid slice" clip-path="url(#shape)"/>
</svg>
```

- `rx` about 22 % of the size gives the usual app-icon rounded square; for a
  circle use `<circle cx="512" cy="512" r="512"/>` in the clip path.
- `preserveAspectRatio="xMidYMid slice"` fills the square and cuts the longer
  side evenly; say so when a picture was not square (part of it is cut away).
- Make `master.png` this way at the smaller of 1024 and the picture's shorter
  side, then the set from that master as usual.

## Many pictures

In folder mode the same steps run for up to 20 pictures. Write one helper
script that takes a picture, its shape choice and its output folder, and call
it for each picture in turn; reuse one browser profile folder. Report progress
after every few pictures.

## The icon set

The finished set `<set>` has this layout (`<name>` from the skill):

| Part | Files |
|---|---|
| Master | `icon-1024.png` (transparent; named after its size, for example `icon-512.png`, when a raster master is smaller), and `icon.svg` for a vector master (a copy of the final SVG) |
| Windows | `windows/<name>.ico` with PNG entries at 16, 24, 32, 48, 64, 128 and 256 |
| macOS | `macos/<name>.icns` with PNG entries from 16 to 1024 (table below) |
| Linux | `linux/hicolor/<N>x<N>/apps/<name>.png` for N = 16, 22, 24, 32, 48, 64, 96, 128, 192, 256, 512; `linux/scalable/apps/<name>.svg` for a vector master; `linux/<name>.desktop` |
| Web | `web/favicon.ico` (16, 32, 48), `web/favicon.svg` for a vector master, `web/apple-touch-icon.png` (180), `web/icon-192.png`, `web/icon-512.png`, `web/icon-maskable-512.png`, `web/site.webmanifest`, `web/head.html` |

**Make the PNGs first**, into `icon-work/png/`: every size listed above, plus
1024. Use `small.svg` (when it exists) for 16, 22, 24 and 32 px and the master
for the rest. A vector master: one wrapper screenshot per size. A raster
master: Pillow LANCZOS from `master.png`, or the wrapper when there is no
Pillow. Never enlarge a raster master: leave out the sizes above its size and
say so.

Two web pictures are special:

- `apple-touch-icon.png` (180 x 180) must be opaque: a wrapper with a full
  `<rect>` in the icon's main background colour (white when unsure), then the
  icon on top.
- `icon-maskable-512.png` (512 x 512): the same full background, with the icon
  scaled to 80 % and centred (Android cuts the outer part away).

Then copy the PNGs to their places in `<set>` (plain file copies).

**Windows `.ico`** (also `favicon.ico` with 16, 32, 48): with Pillow, open the
largest PNG and save as ICO with `sizes=[...]` and `append_images=` the other
exact PNGs. Without Pillow, write the file yourself (PowerShell or Python), all
numbers little-endian:

1. Header, 6 bytes: 0 (2 bytes), 1 (2 bytes: icon), number of images (2 bytes).
2. One 16-byte entry per image, smallest first: width (1 byte, 0 means 256),
   height (1 byte, 0 means 256), 0, 0, planes 1 (2 bytes), bits per pixel 32 (2
   bytes), the PNG file's length (4 bytes), the offset of its first byte in the
   ICO file (4 bytes).
3. The PNG files, byte for byte, in the same order.

**macOS `.icns`:** on macOS, put the PNGs into a folder `<name>.iconset` with the
names `icon_16x16.png`, `icon_16x16@2x.png` (32), `icon_32x32.png`,
`icon_32x32@2x.png` (64), `icon_128x128.png`, `icon_128x128@2x.png` (256),
`icon_256x256.png`, `icon_256x256@2x.png` (512), `icon_512x512.png`,
`icon_512x512@2x.png` (1024) and run `iconutil -c icns <name>.iconset -o
<set>/macos/<name>.icns`. Elsewhere, write the file yourself (do not use
Pillow's `.icns` writer: it leaves out the 16, 32 and 64 px entries), all
numbers big-endian:

1. The four letters `icns`, then the length of the whole file (4 bytes).
2. For each entry: its four-letter type, the entry's length including these 8
   bytes (4 bytes), the PNG file byte for byte. Types and sizes: `icp4` 16,
   `icp5` 32, `ic11` 32, `icp6` 64, `ic12` 64, `ic07` 128, `ic08` 256, `ic13`
   256, `ic09` 512, `ic14` 512, `ic10` 1024.

**`linux/<name>.desktop`:**

```ini
[Desktop Entry]
Type=Application
Name=My App
Comment=Install the hicolor folder into ~/.local/share/icons; Icon= is the icon name, not a path
Icon=my-app
Exec=my-app
Categories=Utility;
```

A raster master smaller than a size leaves that file out. The `.ico` files,
the manifest and `head.html` then list only the files that exist - never a
link to a left-out file - and you name the left-out files in the summary.

**`web/site.webmanifest`** (JSON): `name` and `short_name` = the title, and
`icons` = `icon-192.png` (192x192), `icon-512.png` (512x512) and
`icon-maskable-512.png` (512x512, `"purpose": "maskable"`), each with
`"type": "image/png"`.

**`web/head.html`:** one `<link>` per line: `rel="icon"` for `/favicon.ico`
with `sizes="48x48"`; `rel="icon"` for `/favicon.svg` with
`type="image/svg+xml"` (vector master only); `rel="apple-touch-icon"` for
`/apple-touch-icon.png`; `rel="manifest"` for `/site.webmanifest`.

## Check the set before you report it

- Every file in the table exists (and the left-out files are the ones you
  will name).
- Every PNG has the size its name or folder says.
- The `.ico` has the right number of entries and each entry's size matches its
  PNG (read the header back, or open it with Pillow).
- The `.icns` starts with `icns`, its length field equals the file size, and
  each type appears once.
- Look at `icon-work/check-1.png` one last time if you changed anything after
  it.

## Working in a cloud sandbox

When you run in a sandbox with Python but without a browser or the user's
files (ChatGPT on the web or on a phone):

- **Inputs.** File mode and folder mode work on pictures the user uploads into
  the conversation (up to 20 for folder mode; list them with numbers and get
  the same confirmation as for a folder). There is no folder to read and no
  location question: work in a new folder of the sandbox, for example
  `icons/`.
- **Check what the sandbox has** before the first picture: Python, Pillow, and
  an SVG renderer (`cairosvg` or `resvg`). Never install anything there.
- **Raster pictures:** everything with Pillow - the checks, the background
  removal or the cut to a shape (an alpha mask: a rounded rectangle or a
  circle drawn with `ImageDraw` at the master's size), every PNG size with
  LANCZOS, and the `.ico` and `.icns` files written by hand as described above.
- **SVG:** render only a clean copy (file mode) or a drawing you wrote yourself,
  never the user's original, and only with the sandbox's own renderer at each
  size. If there is no SVG renderer, draw mode cannot show its concepts: tell
  the user, and offer to draw the icon directly with Pillow's drawing functions
  at 1024 px by the same design rules (a raster master, so no SVG files in the
  set), or to run the skill on their computer instead.
- **Review sheets** are made with Pillow as one PNG, as described in "Review
  sheets", and you look at them as usual.
- **Delivery:** put all finished sets into one ZIP file and offer it for
  download, with the list of files and the wiring lines.
