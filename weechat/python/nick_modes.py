"""Bar item "nick_modes": counts of nicks per channel mode in the current
channel, for example "(op: 3, halfop: 1, voice: 12)". Modes without anyone
are left out; the item is empty outside channels."""
import weechat

NAME = 'nick_modes'
NAMES = {'q': 'owner', 'a': 'admin', 'o': 'op', 'h': 'halfop', 'v': 'voice'}
pending = False


def prefix_modes(server):
    """'(qaohv)~&@%+' -> [('q', '~'), ('a', '&'), ...] in rank order."""
    isupport = weechat.info_get('irc_server_isupport_value', server + ',PREFIX') or '(ov)@+'
    if not isupport.startswith('(') or ')' not in isupport:
        return [('o', '@'), ('v', '+')]
    modes, chars = isupport[1:].split(')', 1)
    return list(zip(modes, chars))


def item_cb(data, item, window, buffer, extra_info):
    if weechat.buffer_get_string(buffer, 'plugin') != 'irc' or \
            weechat.buffer_get_string(buffer, 'localvar_type') != 'channel':
        return ''
    server = weechat.buffer_get_string(buffer, 'localvar_server')
    channel = weechat.buffer_get_string(buffer, 'localvar_channel')
    counts = {}
    infolist = weechat.infolist_get('irc_nick', '', server + ',' + channel)
    if infolist:
        while weechat.infolist_next(infolist):
            p = weechat.infolist_string(infolist, 'prefix').strip()
            if p:
                counts[p] = counts.get(p, 0) + 1
        weechat.infolist_free(infolist)
    parts = ['%s: %d' % (NAMES.get(mode, mode), counts[char])
             for mode, char in prefix_modes(server) if counts.get(char)]
    if not parts:
        return ''
    delim, fg = weechat.color('bar_delim'), weechat.color('bar_fg')
    return delim + '(' + fg + (delim + ', ' + fg).join(parts) + delim + ')'


def refresh_now(data, remaining):
    global pending
    pending = False
    weechat.bar_item_update(NAME)
    return weechat.WEECHAT_RC_OK


def refresh_cb(data, signal, signal_data):
    """Coalesce bursts (joins, netsplits, mass mode changes) into one redraw."""
    global pending
    if not pending:
        pending = True
        weechat.hook_timer(200, 0, 1, 'refresh_now', '')
    return weechat.WEECHAT_RC_OK


if weechat.register(NAME, 'pc', '1.0', 'MIT', 'Bar item with nick counts per channel mode', '', ''):
    weechat.bar_item_new('(extra)' + NAME, 'item_cb', '')
    for sig in ('nicklist_nick_added', 'nicklist_nick_removed', 'nicklist_nick_changed',
                'nicklist_group_changed', 'buffer_switch', 'window_switch'):
        weechat.hook_signal(sig, 'refresh_cb', '')
