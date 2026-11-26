# Contributing

Thanks for looking. Since 2.0.0 this plugin is instructions only: a skill (`skills/icon-creator/SKILL.md` with
three reference pages), a command and one agent file. Please keep it that way: no scripts, no programs, no
network access, nothing that writes outside the output folder the user names.

## Trying a change

Load your copy for one session without installing it:

    claude --plugin-dir path/to/your/copy

Then run `/icon-creator:icon` in an empty folder and try each mode: draw, one image file, and a folder of a few
pictures (include an SVG and a picture with a plain background). Check the finished sets: every file there, every
PNG the size its name says, the `.ico` and `.icns` open. Use your own synthetic pictures only.

## Pull requests

- One logical change per pull request, with a note of what you tried and on which system.
- Keep `README.md`, `PRIVACY.md` and the skill text true: if behaviour changes, the words change in the same
  pull request.
