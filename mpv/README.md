# mpv

My [mpv](https://mpv.io/) config, used on Windows.

## Setup

Copy `mpv.conf`, `input.conf`, `scripts`, `script-opts` and `shaders` into `%APPDATA%\mpv\` (`~/.config/mpv/` on Linux).

## Keys

Only the ones I changed:

| Key | Action |
| --- | --- |
| `Up` / `Down`, wheel | Volume ±5 |
| `Left` / `Right` | Seek 10 s (`Shift`: 3 s, `Ctrl`: 60 s) |
| `Shift+p` / `Shift+n` | Previous / next in playlist |
| `g` / `h` | Subtitle delay -/+ 0.1 s |
| `j` / `k` | Audio delay -/+ 0.1 s |
| `v` / `b` | Next subtitle / audio track |
| `l` | Toggle the SDH subtitle filter |
| `a` | Toggle debanding |
| `d` | Toggle deinterlacing (yadif) |
| `z` | Cycle denoise strength (hqdn3d) |
| `n` | Cycle audio compressor and normalizer presets |
| `Ctrl+Shift+Left` / `Right` | Rotate the video |

## 360° video

[mpv360](https://github.com/kasper93/mpv360) 1.3 by Kacper Michajłow ([MIT](LICENSE.mpv360)). `Ctrl+e` turns it on, `Ctrl+click` looks around with the mouse, `Ctrl+t` shows the help. The keys are in [`script-opts/mpv360.conf`](script-opts/mpv360.conf).
