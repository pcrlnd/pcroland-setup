# tmux

[tmux](https://github.com/tmux/tmux) with [tpm](https://github.com/tmux-plugins/tpm), [tmux-power](https://github.com/wfxr/tmux-power) (snow theme) and [tmux-sensible](https://github.com/tmux-plugins/tmux-sensible). I use it with tmux 3.8.

The status line needs a Nerd Font, see the [root README](../README.md#font).

## Setup

Run these from this folder:

```sh
sudo dnf install tmux git
git clone https://github.com/tmux-plugins/tpm ~/.tmux/plugins/tpm
cp .tmux.conf ~/.tmux.conf
~/.tmux/plugins/tpm/bin/install_plugins
install -Dm755 stmux ~/.local/bin/stmux
```

If tmux was already running, reload the config with `tmux source ~/.tmux.conf`.

## stmux

[`stmux`](stmux) attaches to a session called `tmux`. If it doesn't exist yet, it is created with two windows: `home` in `~` and `code` in `/mnt/x/code`.

## Keys

The prefix is the default `Ctrl+b`.

| Key | Action |
| --- | --- |
| `prefix` `-` | Split, new pane below |
| `prefix` `\|` | Split, new pane on the right |
| `prefix` `,` | Rename window, with a themed prompt |
| `Ctrl+Shift+Left` / `Right` | Move the window left / right |
| `prefix` `I` / `U` | Install / update plugins (tpm) |

Mouse mode is on. `Ctrl+wheel` and `Ctrl+Alt+wheel` are passed on to the app in the pane.

Windows are named after the running command, or after the current folder when zsh is idle. They are renumbered when one is closed.
