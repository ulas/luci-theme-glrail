# luci-theme-glrail

[Türkçe](README.md) · **English**

A **LuCI theme** with the layout and colours of the GL.iNet router UI (firmware 4.x, gl-sdk4), written with ucode
templates, CSS and dependency-free (vanilla) JavaScript. LuCI itself and all of its apps keep working unchanged; only
the look and the menu change.

![Overview](docs/overview.png)

- [Features](#features)
- [Matching the GL.iNet firmware](#matching-the-glinet-firmware)
- [Screenshots](#screenshots)
- [Requirements](#requirements)
- [Installation](#installation) · [Updating](#updating) · [Uninstalling](#uninstalling)
- [Usage](#usage)
- [How the menu is built](#how-the-menu-is-built)
- [Troubleshooting](#troubleshooting)
- [Files](#files) · [Development and testing](#development-and-testing) · [License](#license)

## Features

**Layout: the GL.iNet UI**
- 50 px top bar: logo, divider, device name (16 px) and model (12 px); on the right LuCI status indicators, theme
  picker and log out
- **64 px icon menu** on the left (the firmware's `el-menu--collapse`): each LuCI section is a 24 px icon; hovering
  or clicking opens its pages in a panel to the right (at least 200 px, 40 px rows). The settings area is not
  narrowed; the active section and page are in the accent colour
- Content at most 1300 px wide and centred; settings cards at most 635 px as in GL, pages with tables full width
- Below 850 px the menu hides and slides in from the left as a full list (225 px) via the menu icon in the top bar;
  below 480 px the side margins go away
- System font (the firmware's stack: Helvetica Neue, Helvetica, Arial…); nothing is loaded from outside

**Menu: the OpenWrt/LuCI structure**
- The content is exactly **LuCI's menu tree**: sections (Status, System, Services, Network, VPN, Statistics…) in
  LuCI's order and with LuCI's names; no page is moved, hidden or renamed
- Visibility (ACLs, package dependencies) is entirely up to LuCI; every installed app (AdBlock, SQM, WireGuard,
  DDNS…) appears where LuCI puts it. The only difference: **Log out** is in the top bar, not in the menu
- Level-4 pages (e.g. Realtime Graphs → Load / Traffic) appear as tabs above the page

**Three themes, the same as the firmware**
- *Default* (dark purple menu, blue accent), *Classic* (dark grey menu, teal accent), *Dark*
- The colour tokens are taken one to one from the firmware's `www/theme/base.css` and
  `www/theme/{default,classic,dark}/index.css` (`--primary`, `--secondary`, `--text-*`, `--background-*`, `--icon*`,
  `--border`, `--divider`…)

**No LuCI default colours, icons or graphs**
- LuCI's icons (ethernet, bridge, VLAN, Wi-Fi, signal, port, tunnel…) are replaced with **Lucide** icons in the
  theme's `--icon` colour
- Firewall zone colours and interface boxes become GL badges
- Realtime graphs use GL's `--graph-line1` / `--graph-line2` colours

## Matching the GL.iNet firmware

Sizes and colours were extracted from the UI files of GL.iNet firmware 4.x. No button or component type was made
up; every LuCI element is mapped to its counterpart in the firmware:

| LuCI element | Firmware counterpart | In the theme |
|---|---|---|
| Save & Apply, Save, Add, Start, Action, Log in | `gl-btn primary-type` (235 uses in the firmware: Apply, Next, Update…) | `--primary` fill |
| Reset (revert changes), Cancel, Close, neutral buttons | `gl-btn default-type` (192 uses: Cancel, Close, Back) | Outlined, `--text-weak` |
| Delete, Negative | `gl-btn error-type` / `abort-type` (32 uses: Delete, Disable, Disconnect) | `--error` fill |
| Common | `oval-round` | All 20 px round, 14 px, 36 px high; firmware `*-disabled` colours when disabled |
| Page actions, button groups in fields | `.btns` | Page actions centred, 20 px apart; groups 10 px apart; buttons at least 124 px |
| Section card | `gl-card` | 5 px radius, 60 px header (`--background-title`, 18 px), 20 px padding, shadow |
| Form row | settings list `li` | Label (`--text-weak`) in a fixed column, control right next to it; `--divider` between rows |
| Input, dropdown | `el-input`, `el-select` | 35 px, 4 px radius, `--primary` border on focus; selected item `--secondary` |
| Multi-select, dynamic list | `el-tag` | `--secondary-background`, 5 px |
| On/off (Flag) | `gl-switch is-small` | 36 × 22 px; `--success` when on |
| Checkbox / radio | `el-checkbox`, `gl-radio` | 16 px; `--secondary` when checked |
| Tabs | `el-tabs` | Underlined; active tab and bar `--secondary` |
| Table | `el-table` | Header `--text-subtitle`, lines `--divider` |
| Row actions | frameless icon; only those the firmware has: edit (icon-edit), delete (icon-delete), add (icon-plus), clone (icon-copy), restart (icon-reboot), on/off (icon-power-switch), scan (icon-search) | 18 px, `--icon`; `--icon-hover` on hover. "Disconnect", which has no icon in the firmware, is a red text button (`abort-type`) |
| Table rows | `el-table` (`stripe` used 0 times in the firmware) | No zebra stripes; `--background-title` on mouse hover (not on touch) |
| Warning / error / success / info boxes | `gl-tips` | 14/15 px padding, 5 px radius, colour dot; `--*-background` / `--*` |
| Modal | `el-dialog` | 60 px header and footer (`--background-title`), buttons centred, `--mask` overlay |
| Badge | `.badge` | `--background-badge`, 12 px, 5 px radius |
| Progress bar | progress | 6 px, `--background-subtitle` |
| Login page | — | Plain: content background, centred card, stacked fields |

An automated check confirms it: all 118 size/colour checks match the firmware values in all three themes (see
[Development and testing](#development-and-testing)).

## Screenshots

| | |
|---|---|
| ![Main menu](docs/menu.png) **Left menu:** icons and page panel | ![Theme picker](docs/palette.png) **Theme picker** |
| ![Form](docs/system.png) **Form page:** card, tabs, switch | ![Classic](docs/theme-classic.png) **Classic** |
| ![Dark](docs/theme-dark.png) **Dark** | ![Interfaces](docs/interfaces.png) **Interfaces:** frameless row icons |
| ![Interfaces classic](docs/interfaces-classic.png) **Interfaces** (Classic) | ![Interfaces dark](docs/interfaces-dark.png) **Interfaces** (Dark) |
| ![Wireless](docs/wireless.png) **Wireless** | ![Firewall](docs/firewall.png) **Firewall** |
| ![Modal](docs/modal.png) **Modal** (el-dialog) | ![AdBlock Fast](docs/adblock.png) **App page** (AdBlock Fast) |
| ![Graph](docs/graph.png) **Realtime graph** | ![Graph dark](docs/graph-dark.png) **Realtime graph** (Dark) |
| ![Login](docs/login.png) **Login** | ![Mobile](docs/mobile.png) **Mobile** · ![Mobile menu](docs/mobile-menu.png) |

> Screenshots are from the test environment (see below), without translation packages, so names are in English and
> the footer shows a different distribution name.

## Requirements

- OpenWrt **23.05 or later** (ucode-based LuCI; 24.10 and 25.12 included)
- `luci-base` installed (the `luci` package pulls it in)
- About 400 KB of free space
- For installing from the internet: `uclient-fetch` or `wget` with HTTPS (default on OpenWrt)

## Installation

### One line (from the internet)

SSH into the router:

```sh
wget -qO- https://raw.githubusercontent.com/ulas/luci-theme-glrail/main/install.sh | sh
```

Then reload LuCI in the browser (<kbd>Ctrl</kbd>+<kbd>F5</kbd>).

### Offline (copy from your computer)

Download the repository, copy it to the router and run the script from inside the folder:

```sh
scp -O -r luci-theme-glrail root@192.168.1.1:/tmp/
ssh root@192.168.1.1 'sh /tmp/luci-theme-glrail/install.sh'
```

### Options

```sh
sh install.sh --help
```

| Option | Environment variable | Effect |
|---|---|---|
| `--no-default` | `GLRAIL_NO_DEFAULT=1` | Registers the theme without making it the default |
| `--no-sysupgrade` | `GLRAIL_NO_SYSUPGRADE=1` | Does not add the files to `/etc/sysupgrade.conf` |
| `--repo URL` | `GLRAIL_REPO=URL` | Downloads the files from another address (e.g. your fork) |
| `--dry-run` | `GLRAIL_DRYRUN=1` | Changes nothing, prints what it would do |

To pass options to the one-line install: `wget -qO- …/install.sh | sh -s -- --no-default`

### What the installer does

1. Checks: OpenWrt, root, ucode-based LuCI, `/etc/config/luci`, free space
2. Takes the 7 files from the local folder or downloads them from GitHub (bypassing GitHub's cache); stops on an
   empty or broken file
3. Saves the theme that was active before to `/etc/glrail.prev` (uninstalling returns to it)
4. Copies the files, registers the theme as **GLRail** and makes it the default
5. Adds the files to `/etc/sysupgrade.conf`, so a firmware upgrade that keeps settings keeps the theme
6. Clears the LuCI cache and verifies the installation

It does not install or remove packages and does not touch network, wireless or firewall settings.

### As an OpenWrt package

Put the folder into the LuCI feed as `themes/luci-theme-glrail`, then:

```sh
make package/luci-theme-glrail/compile
```

When the package is installed, `uci-defaults` registers the theme and makes it the default on first install.

## Updating

Run the install command again; files are overwritten, your settings and the saved previous theme are kept.

## Uninstalling

```sh
wget -qO- https://raw.githubusercontent.com/ulas/luci-theme-glrail/main/uninstall.sh | sh
```

1. If GLRail is the default theme, switches back to **the theme used before installation** (`/etc/glrail.prev`);
   if that is gone, to Bootstrap, otherwise to the first installed theme
2. Deletes the theme files and removes the GLRail entry from LuCI
3. Removes only the theme's lines from `/etc/sysupgrade.conf` and clears the LuCI cache

To see what it would do first: `sh uninstall.sh --dry-run`

## Usage

- **Theme:** the palette icon in the top bar switches between *Default*, *Classic* and *Dark*. The choice is stored
  in the browser (each browser remembers its own) and applied without flicker when a page opens
- **Menu:** hover or click a section icon to open its pages on the right (keyboard: <kbd>→</kbd> opens, <kbd>Esc</kbd> closes).
  On narrow screens clicking a section opens its pages below it
- **Switching themes:** *System → System → Language and Style*
- **Log out:** the icon at the right of the top bar

## How the menu is built

The theme does not define a menu of its own; it draws the tree LuCI returns from `ui.menu.load()`, just like the
Bootstrap theme:

| LuCI menu level | Example | In the theme |
|---|---|---|
| 1 | `admin` | (usually only one; if more, a switcher in the footer) |
| 2 | `admin/services` → **Services** | Icon in the left menu; a direct link if it has no pages |
| 3 | `admin/services/adblock-fast` → **AdBlock Fast** | Link in the page panel |
| 4+ | `admin/status/realtime/load` → **Load** | Tabs above the page |

- Whether a page is shown is decided by LuCI (ACLs and the package/file/uci conditions in `depends`); the theme
  filters nothing
- Section and page names are LuCI's translations
- Icons are picked from Lucide by section/page name; an unknown app still appears, with a generic icon

## Troubleshooting

| Symptom | Fix |
|---|---|
| Old look or broken layout | <kbd>Ctrl</kbd>+<kbd>F5</kbd> in the browser. If it persists, `rm -rf /tmp/luci-*` on the router |
| A newly installed app is missing from the menu | `rm -rf /tmp/luci-indexcache*` and reload |
| The installer says "İndirilemedi" (download failed) | Check the internet connection and the **date/time** (a wrong clock breaks HTTPS). Use the offline install |
| I pushed a new version but get the old file | The script already bypasses the cache; wait 5 minutes or pass a commit URL with `--repo` |
| The theme is listed but selecting it gives a blank page | `ls /usr/share/ucode/luci/template/themes/glrail/` should show two `.ut` files; run the installer again |
| An installed app is missing from the menu | If Bootstrap doesn't show it either, the cause is the package itself (ACL/dependency); if Bootstrap shows it and this theme doesn't, open an issue |
| Emergency switch back | `uci set luci.main.mediaurlbase=/luci-static/bootstrap; uci commit luci` |

The installer's messages are in Turkish.

## Files

| File | Location on the router | Purpose |
|---|---|---|
| `ucode/template/themes/glrail/header.ut` | `/usr/share/ucode/luci/template/themes/glrail/` | Layout: top bar, left menu, content, theme preload |
| `ucode/template/themes/glrail/footer.ut` | same | Closing markup, loads the `menu-glrail` module |
| `htdocs/luci-static/resources/menu-glrail.js` | `/www/luci-static/resources/` | Menu (left menu from LuCI's tree, tabs), theme picker, LuCI → Lucide icon replacement, row icons |
| `htdocs/luci-static/glrail/base.css` | `/www/luci-static/glrail/` | LuCI component base (from the Bootstrap theme, without its top bar, menu and footer) |
| `htdocs/luci-static/glrail/cascade.css` | same | Look: GL tokens (three themes), layout, GL components, graphs, mobile |
| `root/etc/uci-defaults/30_luci-theme-glrail` | `/etc/uci-defaults/` | Registers the theme when installed as a package |
| `install.sh`, `uninstall.sh` | — | Install / uninstall |
| `Makefile` | — | LuCI feed package (`luci.mk`) |

## Development and testing

The theme was tested on real LuCI (luci-base master, ucode) in hx21-panel's `test/` setup: libubox, ubus, uci,
ucode, rpcd, uhttpd (with ucode support), lucihttp and luci-base's `core.so` built from source, with system objects
such as netifd and hostapd mocked. Covered:

- Login, Overview, System form (tabs, dropdown, checkbox), Interfaces, the Add interface modal, Processes
- Menu: compared one by one with the Bootstrap theme (sections, order, pages) using real app menus (AdBlock,
  AdBlock Fast, banIP, SQM, DDNS, UPnP, Firewall, package manager, Attended Sysupgrade, Statistics)
- Realtime graph (LuCI's own SVG template with sample data)
- The test environment serves realistic device data (interfaces, 2 radios with 5 associated clients, AdBlock Fast's real backend, graph data).
- Three themes, 1366 px desktop (39 pages, 7 edit dialogs) and 390 px mobile (32 pages); every page and tab in the menu was crawled automatically (no
  off-palette colour, over-long field, centred cell, overflow, truncation, framed row button or LuCI icon left)
- Firmware comparison: 118 size/colour checks for the top bar, menu, card, form row, input, switch, tabs, button
  types, table, row icons, badge, progress bar, modal and notice boxes; 118/118 in all three themes.
  Every text button visible on every page was also checked to look exactly like the GL type its LuCI class maps to (primary / default / error)
- `install.sh` (real install, saving the previous theme, verification) and `uninstall.sh --dry-run`

It has not been tried on a real device yet; please open an issue if something looks wrong.

## License

Apache-2.0 (the component base is derived from the LuCI Bootstrap theme).
Lucide icons: ISC. The colour tokens come from the GL.iNet firmware's UI theme; the GL.iNet logo and brand are not
used.
