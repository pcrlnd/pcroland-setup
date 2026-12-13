# WeeChat

The look and behavior of my [WeeChat](https://weechat.org/) 4.10. Servers, accounts and passwords are not included.

| File | Contents |
| --- | --- |
| `weechat.conf` | Mouse on, bar colors, sizes and status bar items |
| `buflist.conf` | Buffer list layout: tree, folding, hotlist on the right |
| `trigger.conf` | Triggers for the buffer list, regaining my nick and the user count |
| `plugins.conf` | Buffer list options |
| `python/nick_modes.py` | Status bar item with the number of ops, voices etc. in a channel |

The buffer list is based on [pascalpoitras' config](https://gist.github.com/pascalpoitras/8406501).

## Setup

Quit WeeChat first, because it overwrites its config files when it exits. The `cp` replaces these four files, so back up yours if you have any. Run from this folder:

```sh
sudo dnf install weechat
mkdir -p ~/.config/weechat ~/.local/share/weechat/python/autoload
cp *.conf ~/.config/weechat/
cp python/nick_modes.py ~/.local/share/weechat/python/
ln -s ../nick_modes.py ~/.local/share/weechat/python/autoload/
```

Then in WeeChat:

```
/set irc.look.server_buffer independent
/set irc.look.new_channel_position near_server
/set irc.look.new_pv_position near_server
/set weechat.look.highlight "word1,word2"
/save
```

Add your own servers with `/server add`, and keep passwords in `/secure`.

## Buffer list

- Click the arrow next to a server to fold or unfold its channels.
- `Alt+wheel` resizes the sections, `Alt+Ctrl+wheel` scrolls within a server. In tmux this needs the wheel bindings from [`.tmux.conf`](../tmux/.tmux.conf).
- `/help buflist_tools` lists the other options.
