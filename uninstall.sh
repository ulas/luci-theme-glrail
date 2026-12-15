#!/bin/sh
# luci-theme-glrail kaldırma betiği
#
#   wget -qO- https://raw.githubusercontent.com/ulas/luci-theme-glrail/main/uninstall.sh | sh
#   sh uninstall.sh [--dry-run]
#
# Ne yapar:
#   1. Varsayılan tema GLRail ise kurulumdan önceki temaya döner (/etc/glrail.prev);
#      o yoksa Bootstrap'a, o da yoksa kurulu ilk temaya
#   2. Tema dosyalarını siler, "GLRail" kaydını LuCI'den çıkarır
#   3. /etc/sysupgrade.conf'tan tema satırlarını çıkarır, LuCI önbelleğini temizler
# Paketlere ve diğer ayarlara dokunmaz. Paletiniz tarayıcıda saklanır; bir zararı yoktur.
#
# Seçenekler:  --dry-run  hiçbir şeyi değiştirme, yapılacakları yaz   ·   -h, --help
set -e

PREV=/etc/glrail.prev
MEDIA=/luci-static/glrail
DRY="${GLRAIL_DRYRUN:-0}"

say() { echo "[glrail] $*"; }
die() { echo "[glrail] HATA: $*" >&2; exit 1; }
run() { if [ "$DRY" = 1 ]; then echo "  (deneme) $*"; else "$@"; fi; }

case "$1" in
	--dry-run) DRY=1 ;;
	-h|--help) { [ -f "$0" ] && sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'; } || echo "Kullanım: sh uninstall.sh [--dry-run]  (ayrıntı: README.md)"; exit 0 ;;
	"") ;;
	*) die "Bilinmeyen seçenek: $1" ;;
esac

[ "$(id -u)" = 0 ] || die "root olarak çalıştırın."
command -v uci >/dev/null || die "uci bulunamadı."

# ── 1) varsayılan temayı geri al ──
if [ "$(uci -q get luci.main.mediaurlbase)" = "$MEDIA" ]; then
	back=""
	if [ -f "$PREV" ]; then
		p="$(cat "$PREV")"
		[ -d "/www$p" ] && back="$p"
	fi
	[ -z "$back" ] && [ -d /www/luci-static/bootstrap ] && back=/luci-static/bootstrap
	if [ -z "$back" ]; then
		back="$(uci -q show luci.themes | grep -v '\.GLRail=' | head -n1 | cut -d= -f2 | tr -d "'")"
	fi
	if [ -n "$back" ]; then
		run uci set luci.main.mediaurlbase="$back"
		say "Varsayılan tema geri alındı: $back"
	else
		say "UYARI: başka tema bulunamadı; LuCI'nin açılması için bir tema kurun (ör. luci-theme-bootstrap)"
		run uci -q delete luci.main.mediaurlbase || true
	fi
fi
run uci -q delete luci.themes.GLRail || true
run uci commit luci

# ── 2) dosyalar ──
run rm -rf /www/luci-static/glrail /usr/share/ucode/luci/template/themes/glrail
run rm -f /www/luci-static/resources/menu-glrail.js /etc/uci-defaults/30_luci-theme-glrail "$PREV"
say "Tema dosyaları silindi"

# ── 3) sysupgrade.conf ve önbellek ──
if [ -f /etc/sysupgrade.conf ]; then
	run sed -i -e '\#^/www/luci-static/glrail/$#d' -e '\#^/www/luci-static/resources/menu-glrail.js$#d' \
		-e '\#^/usr/share/ucode/luci/template/themes/glrail/$#d' -e '\#^/etc/glrail.prev$#d' /etc/sysupgrade.conf
fi
run rm -rf /tmp/luci-indexcache /tmp/luci-indexcache.* /tmp/luci-modulecache

say "Kaldırıldı. LuCI'yi tarayıcıda yenileyin (Ctrl+F5)."
