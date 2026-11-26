---
description: Design a complete app icon set (Windows, macOS, Linux, web) from a description, build it from your own image file, or build one set for every picture of a folder
argument-hint: "optional - describe the icon, for example a timer app for focus sessions, or give the path to your own image file or to a folder of pictures"
---

Create application icon sets with the `icon-creator` skill.

What the user gave, if anything (empty means: ask question 0 first):

$ARGUMENTS

Follow the `icon-creator` skill end to end. First check the machine (a
Chromium-based browser for the pictures, and what can pack the files), then
its question 0, asked alone: "Should I draw the icon for you, use your own
image file, or use a folder of your pictures?" with the options `Draw one for
me`, `Use my image file` and `Use a folder of pictures`. Skip question 0 when
the text above is already a path to an existing image file (file mode), a path
to an existing folder (folder mode) or a description of an icon (draw mode).

- **File mode:** ask where to put the folder and how the picture becomes an
  icon (automatic, rounded square or circle), prepare the master (a plain
  background removed or the picture cut to the shape; an SVG rewritten as a
  clean copy), look at it on light and dark, run the mandatory 16 px test, and
  build exactly one full set right away.
- **Folder mode:** only the folder's own files, never its subfolders. Take the
  first 20 pictures by name, show them as a numbered list and ask whether the
  list is right; change it exactly as the user says (keep or drop by number or
  name) and ask again until they confirm. Then the location and shape
  questions, a master and a full set for EVERY confirmed picture, contact
  sheets at 64, 32 and 16 px, and a table of the results.
- **Draw mode:** the four intake questions in one call (which icon, where, how
  many, approve first or not), a fifth about one by one or in parallel when
  two or more icons were asked for; then SVG concepts by the checklist, a
  review sheet, the mandatory 16 px test, and the set.

Every picture is made through an image-mode wrapper, never by opening an SVG
directly. Finish with the file list and the wiring instructions for the user's
project type.
