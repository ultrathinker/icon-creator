# Security Policy

## Reporting a vulnerability

Please report security issues through GitHub Private Vulnerability Reporting: open the
**Security** tab of this repository and choose **Report a vulnerability**. Do not open a
public issue for a suspected vulnerability.

## Supported versions

Only the latest release is supported.

## Scope

This plugin contains instructions only, no code. The assistant follows them with tools
already available: on the user's computer a Chromium-based browser started without a
window and Python, PowerShell or the macOS image tools for packing; in a cloud sandbox,
Python with Pillow. The instructions require that every SVG and picture is shown only
inside a wrapper SVG in the browser's image mode (no scripts, nothing loaded from outside
the file) or rendered from a clean copy, that a user's SVG is rewritten as a clean copy
before use, that only confirmed pictures are used, and that nothing is written outside
the chosen output folder and a throwaway browser profile. Relevant reports are about
instructions that could lead the assistant to open untrusted content unsafely, send
anything over the network, read or write files beyond those named, or run anything
beyond the tools described.
