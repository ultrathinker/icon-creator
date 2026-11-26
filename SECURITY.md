# Security Policy

## Reporting a vulnerability

Please report security issues through GitHub Private Vulnerability Reporting: open the
**Security** tab of this repository and choose **Report a vulnerability**. Do not open a
public issue for a suspected vulnerability.

## Supported versions

Only the latest release is supported.

## Scope

This plugin contains instructions only, no code. Claude follows them with tools
already on your computer: a Chromium-based browser started without a window, and
Python, PowerShell or the macOS image tools for packing. The instructions require
that every SVG and picture is shown only inside a wrapper SVG, in the browser's
image mode (no scripts, nothing loaded from outside the file), that a user's SVG is
rewritten as a clean copy before use, and that nothing is written outside the chosen
output folder and a throwaway browser profile. Relevant reports are about instructions that could lead Claude to open untrusted content outside image mode,
send anything over the network, read or write files beyond those named, or run
anything beyond the tools described.
