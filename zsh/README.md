# zsh

[Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) + [Powerlevel10k](https://github.com/romkatv/powerlevel10k) (rainbow, slanted, two lines) + [encoding-hun snippets](https://github.com/encoding-hun/snippets), on Fedora under WSL.

## 1. Font

The prompt needs a [Nerd Font](https://www.nerdfonts.com/font-downloads) **v3**. Install it on Windows and select it in the terminal.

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

Run `exec zsh`. The wizard starts by itself when there is no `~/.p10k.zsh`; otherwise run `p10k configure`.

Answer the font questions according to what you see. With a Nerd Font v3, the diamond, lock and arrow should all display correctly. Then:

| Question | Answer |
| --- | --- |
| Icons fit between the crosses | Yes |
| Prompt Style | Rainbow |
| Character Set | Unicode |
| Show current time | 24-hour format |
| Prompt Separators | Slanted |
| Prompt Heads | Slanted |
| Prompt Tails | Flat |
| Prompt Height | Two lines |
| Prompt Connection | Solid |
| Prompt Frame | No frame |
| Connection Color | Darkest |
| Prompt Spacing | Compact |
| Icons | Many icons |
| Prompt Flow | Fluent |
| Transient Prompt | No |
| Instant Prompt Mode | Verbose |

There are no manual edits in `~/.p10k.zsh`; the wizard generates all of it.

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
