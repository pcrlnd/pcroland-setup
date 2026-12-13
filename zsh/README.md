# zsh

[Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) + [Powerlevel10k](https://github.com/romkatv/powerlevel10k) (rainbow, slanted, two lines) + [encoding-hun snippets](https://github.com/encoding-hun/snippets), on Fedora under WSL.

## 1. Font

The prompt needs a [Nerd Font](https://www.nerdfonts.com/font-downloads) **v3**. I use FiraCode Nerd Font Mono: install [`FiraCodeNerdFontMono-Regular.ttf`](../fonts/FiraCodeNerdFontMono-Regular.ttf) on Windows and select it in the terminal. The [root README](../README.md#wsltty) has the wsltty config.

## 2. Packages

```sh
sudo dnf install zsh git curl
```

[uv](https://docs.astral.sh/uv/) and [Rust](https://rustup.rs/). Their installers create `~/.local/bin/env` and `~/.cargo/env`, which are sourced below:

```sh
curl -LsSf https://astral.sh/uv/install.sh | sh
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

## 3. Oh My Zsh

Say yes when it offers to make zsh the default shell:

```sh
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
```

## 4. Powerlevel10k

```sh
git clone --depth=1 https://github.com/romkatv/powerlevel10k.git ~/.oh-my-zsh/custom/themes/powerlevel10k
```

## 5. Config files

`~/.zshenv`:

```sh
. "$HOME/.cargo/env"
```

`~/.zshrc` (replace the one Oh My Zsh generated):

```zsh
if [[ -r "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh" ]]; then
  source "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh"
fi

export ZSH="$HOME/.oh-my-zsh"

ZSH_THEME="powerlevel10k/powerlevel10k"
ZLE_RPROMPT_INDENT=0

plugins=(git)

source $ZSH/oh-my-zsh.sh

export PATH="$HOME/.local/bin:$PATH"

c() { cd /mnt/x/code/"$1"; }

[[ ! -f ~/.p10k.zsh ]] || source ~/.p10k.zsh

. "$HOME/.local/bin/env"
```

- `ZLE_RPROMPT_INDENT=0` removes the gap at the right edge of the prompt.
- `c <project>` jumps to a project in `/mnt/x/code`.

## 6. Prompt

Start from the rainbow template that comes with Powerlevel10k:

```sh
cp ~/.oh-my-zsh/custom/themes/powerlevel10k/config/p10k-rainbow.zsh ~/.p10k.zsh
```

Then make these changes in `~/.p10k.zsh` and run `exec zsh`. The `typeset -g` in front of every setting is left out here; `-` is the template, `+` is mine:

```diff
-# os_icon
+os_icon
-# prompt_char
+prompt_char
-# time
+time
-POWERLEVEL9K_MODE=nerdfont-complete
+POWERLEVEL9K_MODE=nerdfont-v3
-POWERLEVEL9K_PROMPT_ADD_NEWLINE=true
+POWERLEVEL9K_PROMPT_ADD_NEWLINE=false
-POWERLEVEL9K_MULTILINE_FIRST_PROMPT_PREFIX='%242F╭─'
-POWERLEVEL9K_MULTILINE_NEWLINE_PROMPT_PREFIX='%242F├─'
-POWERLEVEL9K_MULTILINE_LAST_PROMPT_PREFIX='%242F╰─'
+POWERLEVEL9K_MULTILINE_FIRST_PROMPT_PREFIX=
+POWERLEVEL9K_MULTILINE_NEWLINE_PROMPT_PREFIX=
+POWERLEVEL9K_MULTILINE_LAST_PROMPT_PREFIX=
-POWERLEVEL9K_MULTILINE_FIRST_PROMPT_SUFFIX='%242F─╮'
-POWERLEVEL9K_MULTILINE_NEWLINE_PROMPT_SUFFIX='%242F─┤'
-POWERLEVEL9K_MULTILINE_LAST_PROMPT_SUFFIX='%242F─╯'
+POWERLEVEL9K_MULTILINE_FIRST_PROMPT_SUFFIX=
+POWERLEVEL9K_MULTILINE_NEWLINE_PROMPT_SUFFIX=
+POWERLEVEL9K_MULTILINE_LAST_PROMPT_SUFFIX=
-POWERLEVEL9K_MULTILINE_FIRST_PROMPT_GAP_CHAR=' '
+POWERLEVEL9K_MULTILINE_FIRST_PROMPT_GAP_CHAR='─'
-POWERLEVEL9K_MULTILINE_FIRST_PROMPT_GAP_FOREGROUND=242
+POWERLEVEL9K_MULTILINE_FIRST_PROMPT_GAP_FOREGROUND=238
-POWERLEVEL9K_LEFT_SUBSEGMENT_SEPARATOR='\uE0B1'
+POWERLEVEL9K_LEFT_SUBSEGMENT_SEPARATOR='\u2571'
-POWERLEVEL9K_RIGHT_SUBSEGMENT_SEPARATOR='\uE0B3'
+POWERLEVEL9K_RIGHT_SUBSEGMENT_SEPARATOR='\u2571'
-POWERLEVEL9K_LEFT_SEGMENT_SEPARATOR='\uE0B0'
+POWERLEVEL9K_LEFT_SEGMENT_SEPARATOR='\uE0BC'
-POWERLEVEL9K_RIGHT_SEGMENT_SEPARATOR='\uE0B2'
+POWERLEVEL9K_RIGHT_SEGMENT_SEPARATOR='\uE0BA'
-POWERLEVEL9K_LEFT_PROMPT_LAST_SEGMENT_END_SYMBOL='\uE0B0'
+POWERLEVEL9K_LEFT_PROMPT_LAST_SEGMENT_END_SYMBOL='\uE0BC'
-POWERLEVEL9K_RIGHT_PROMPT_FIRST_SEGMENT_START_SYMBOL='\uE0B2'
+POWERLEVEL9K_RIGHT_PROMPT_FIRST_SEGMENT_START_SYMBOL='\uE0BA'
-POWERLEVEL9K_VCS_BRANCH_ICON=
+POWERLEVEL9K_VCS_BRANCH_ICON='\uF126 '
-# POWERLEVEL9K_VCS_PREFIX='on '
+POWERLEVEL9K_VCS_PREFIX='on '
-POWERLEVEL9K_STATUS_OK=true
+POWERLEVEL9K_STATUS_OK=false
-POWERLEVEL9K_STATUS_ERROR=true
+POWERLEVEL9K_STATUS_ERROR=false
-POWERLEVEL9K_COMMAND_EXECUTION_TIME_THRESHOLD=3
+POWERLEVEL9K_COMMAND_EXECUTION_TIME_THRESHOLD=0
-POWERLEVEL9K_COMMAND_EXECUTION_TIME_PRECISION=0
+POWERLEVEL9K_COMMAND_EXECUTION_TIME_PRECISION=2
-# POWERLEVEL9K_COMMAND_EXECUTION_TIME_PREFIX='took '
+POWERLEVEL9K_COMMAND_EXECUTION_TIME_PREFIX='took '
-# POWERLEVEL9K_CONTEXT_PREFIX='with '
+POWERLEVEL9K_CONTEXT_PREFIX='with '
-# POWERLEVEL9K_KUBECONTEXT_PREFIX='at '
+POWERLEVEL9K_KUBECONTEXT_PREFIX='at '
-# POWERLEVEL9K_TOOLBOX_PREFIX='in '
+POWERLEVEL9K_TOOLBOX_PREFIX='in '
-POWERLEVEL9K_BATTERY_STAGES=('%K{232}▁' '%K{232}▂' '%K{232}▃' '%K{232}▄' '%K{232}▅' '%K{232}▆' '%K{232}▇' '%K{232}█')
+POWERLEVEL9K_BATTERY_STAGES='\UF008E\UF007A\UF007B\UF007C\UF007D\UF007E\UF007F\UF0080\UF0081\UF0082\UF0079'
-# POWERLEVEL9K_TIME_PREFIX='at '
+POWERLEVEL9K_TIME_PREFIX='at '
```

What they do:

- Show the OS icon, the prompt symbol (`❯`) and the time.
- Use Nerd Font v3 icons and slanted separators.
- Remove the frame and the empty line before the prompt, and fill the gap in the first line with `─`.
- Hide the plain exit status, because the color of `❯` already shows errors.
- Add the words `on`, `took`, `with`, `at` and `in` before the segments.
- Show the duration after every command, with two decimals below a minute (`took 0.52s`).

`p10k configure` overwrites this file.

## 7. Snippets

Run this from zsh, because the script installs for the shell it is started from:

```zsh
curl -fsSL https://raw.githubusercontent.com/encoding-hun/snippets/main/update_snippets.sh | bash
exec zsh
```

It saves the snippets to `~/.zsh_snippets` and adds the `source` line to `~/.zshrc`.

## Updating

```zsh
omz update       # Oh My Zsh
update_p10k      # Powerlevel10k
update_snippets  # snippets
```
