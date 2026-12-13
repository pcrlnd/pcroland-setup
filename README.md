# pcroland-setup

My terminal setup: [wsltty](https://github.com/mintty/wsltty) (mintty for WSL), tmux, zsh and WeeChat. Also my mpv config and browser userscripts.

| Folder | Contents |
| --- | --- |
| [`fonts`](fonts) | FiraCode Nerd Font Mono |
| [`mintty`](mintty) | moe-dark color themes and Apple emojis for [mintty](https://mintty.github.io/) |
| [`mpv`](mpv) | mpv config, key bindings and 360° video script |
| [`tmux`](tmux) | tmux config, `stmux` session script and how to set them up |
| [`userscripts`](userscripts) | Browser userscripts |
| [`weechat`](weechat) | WeeChat look and buffer list, without servers and accounts |
| [`zsh`](zsh) | How to set up zsh with Oh My Zsh, Powerlevel10k and snippets |

## Font

Install [`FiraCodeNerdFontMono-Regular.ttf`](fonts/FiraCodeNerdFontMono-Regular.ttf) on Windows (right click, Install). It is from [Nerd Fonts v3.5.1](https://github.com/ryanoasis/nerd-fonts/releases/tag/v3.5.1), which also has the other weights in `FiraCode.zip`.

## wsltty

1. Copy the themes from [`mintty`](mintty) into `%APPDATA%\wsltty\themes\`:
   - [`moe-dark.minttyrc`](mintty/moe-dark.minttyrc): background `48,48,48`
   - [`moe-dark-darker.minttyrc`](mintty/moe-dark-darker.minttyrc): same palette, background `32,32,32` (the one I use)
2. Extract [`emojies.zip`](mintty/emojies.zip) into `%APPDATA%\wsltty\emojis\`, so that the images end up in `emojis\apple\`.
3. Put this in `%APPDATA%\wsltty\config`:

```ini
Font=FiraCode Nerd Font Mono
ThemeFile=moe-dark-darker.minttyrc
FontHeight=10
FontSmoothing=partial
SuppressOSC=0,2
Columns=180
Rows=45
Emojis=apple
EmojiPlacement=full
```

4. Open a new wsltty window.

Themes are from [pcrlnd/moe-dark.minttyrc](https://github.com/pcrlnd/moe-dark.minttyrc).

## mpv

See [`mpv/README.md`](mpv/README.md).

## tmux

Follow the steps in [`tmux/README.md`](tmux/README.md).

## Userscripts

Install them with a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).

- [`scroll-to-bottom.user.js`](userscripts/scroll-to-bottom.user.js): adds a button to every page that jumps to the bottom

## WeeChat

Follow the steps in [`weechat/README.md`](weechat/README.md).

## zsh

Follow the steps in [`zsh/README.md`](zsh/README.md).
