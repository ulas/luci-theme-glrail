#!/bin/sh
# luci-theme-glrail kurulum betiği
# hx21-panel düzeninde LuCI teması (ucode + CSS + vanilla JS)
#
#   wget -qO- https://raw.githubusercontent.com/ulas/luci-theme-glrail/main/install.sh | sh
#   sh install.sh [seçenekler]        (depo/arşiv klasörü içinden: internet gerekmez)
#
# Seçenekler (ya da aynı adlı ortam değişkenleri):
#   --no-default     Temayı yalnız listeye ekle, varsayılan yapma        (GLRAIL_NO_DEFAULT=1)
#   --no-sysupgrade  Dosyaları /etc/sysupgrade.conf'a ekleme              (GLRAIL_NO_SYSUPGRADE=1)
#   --repo URL       Dosyaların indirileceği adres                       (GLRAIL_REPO=URL)
#   --dry-run        Hiçbir şeyi değiştirme, yapılacakları yaz            (GLRAIL_DRYRUN=1)
#   -h, --help       Bu yardımı göster
#
# Ne yapar:
#   1. Ön kontroller: OpenWrt, root, ucode tabanlı LuCI (luci-base 23.05+), boş alan
#   2. Dosyaları yerel klasörden alır ya da GitHub'dan indirir (9 dosya, ~190 KB)
#   3. Kopyalar:  /www/luci-static/glrail/, /www/luci-static/resources/menu-glrail.js,
#                 /usr/share/ucode/luci/template/themes/glrail/
#   4. Önceki temayı /etc/glrail.prev dosyasına yazar (kaldırınca geri yüklenir)
#   5. Temayı "GLRail" adıyla tanıtır ve varsayılan yapar
#   6. Firmware yükseltmesinde silinmesin diye /etc/sysupgrade.conf'a ekler
#   7. LuCI önbelleğini temizler ve kurulumu doğrular
# Paketlere, ağ / kablosuz / güvenlik duvarı ayarlarına dokunmaz.
set -e

REPO="${GLRAIL_REPO:-https://raw.githubusercontent.com/ulas/luci-theme-glrail/main}"
NO_DEFAULT="${GLRAIL_NO_DEFAULT:-0}"
NO_SYSUPGRADE="${GLRAIL_NO_SYSUPGRADE:-0}"
DRY="${GLRAIL_DRYRUN:-0}"
PREV=/etc/glrail.prev
MEDIA=/luci-static/glrail
VERSION=1.0.0

say()  { echo "[glrail] $*"; }
warn() { echo "[glrail] UYARI: $*" >&2; }
die()  { echo "[glrail] HATA: $*" >&2; exit 1; }
run()  { if [ "$DRY" = 1 ]; then echo "  (deneme) $*"; else "$@"; fi; }

usage() { { [ -f "$0" ] && sed -n '2,24p' "$0" | sed 's/^# \{0,1\}//'; } || echo "Kullanım: sh install.sh [--no-default] [--no-sysupgrade] [--repo URL] [--dry-run]  (ayrıntı: README.md)"; exit 0; }

while [ $# -gt 0 ]; do
	case "$1" in
		--no-default)    NO_DEFAULT=1 ;;
		--no-sysupgrade) NO_SYSUPGRADE=1 ;;
		--repo)          shift; REPO="$1" ;;
		--dry-run)       DRY=1 ;;
		-h|--help)       usage ;;
		*) die "Bilinmeyen seçenek: $1 (yardım için --help)" ;;
	esac
	shift
done

FILES="
htdocs/luci-static/glrail/base.css
htdocs/luci-static/glrail/cascade.css
htdocs/luci-static/glrail/logo.svg
htdocs/luci-static/resources/menu-glrail.js
ucode/template/themes/glrail/header.ut
ucode/template/themes/glrail/footer.ut
root/etc/uci-defaults/30_luci-theme-glrail
"

# depo yolu → router yolu
dest() {
	case "$1" in
		htdocs/*) echo "/www/${1#htdocs/}" ;;
		ucode/*)  echo "/usr/share/ucode/luci/${1#ucode/}" ;;
		root/*)   echo "/${1#root/}" ;;
	esac
}
fetch() { uclient-fetch -qO "$2" "$1" 2>/dev/null || wget -qO "$2" "$1" 2>/dev/null; }

# ── 1) ön kontroller ──
say "luci-theme-glrail $VERSION kuruluyor"
[ -f /etc/openwrt_release ] || die "Bu betik OpenWrt üzerinde çalışır."
[ "$(id -u)" = 0 ] || die "root olarak çalıştırın."
command -v uci >/dev/null || die "uci bulunamadı."
[ -f /usr/share/ucode/luci/dispatcher.uc ] || die "ucode tabanlı LuCI bulunamadı. luci-base (OpenWrt 23.05 ve sonrası) gerekir:
         apk add luci    ya da    opkg update && opkg install luci"
uci -q get luci.main >/dev/null || die "/etc/config/luci yok ya da bozuk."
free_kb="$(df -k /overlay 2>/dev/null | awk 'NR==2 {print $4}')"
[ -z "$free_kb" ] || [ "$free_kb" -ge 400 ] || die "Yetersiz alan: /overlay'de ${free_kb} KB boş, en az 400 KB gerekir."

# ── 2) dosyaları al ──
SELF="$(cd "$(dirname "$0")" 2>/dev/null && pwd || true)"
TMP="$(mktemp -d /tmp/glrail.XXXXXX)"
trap 'rm -rf "$TMP"' EXIT INT TERM

if [ -n "$SELF" ] && [ -f "$SELF/ucode/template/themes/glrail/header.ut" ]; then
	say "Yerel dosyalar kullanılıyor: $SELF"
	SRC="$SELF"
else
	say "GitHub'dan indiriliyor: $REPO"
	n=0
	for f in $FILES; do
		mkdir -p "$TMP/$(dirname "$f")"
		# ?<zaman>: GitHub önbelleğindeki eski dosyayı atla
		fetch "$REPO/$f?$(date +%s)" "$TMP/$f" || die "İndirilemedi: $f
         İnternet bağlantısını ve tarih/saati kontrol edin (HTTPS için ca-bundle gerekir)."
		n=$((n + 1))
	done
	say "  $n dosya indirildi"
	SRC="$TMP"
fi

for f in $FILES; do
	[ -s "$SRC/$f" ] || die "Eksik ya da boş dosya: $f"
done
grep -q "menu-glrail" "$SRC/ucode/template/themes/glrail/footer.ut" || die "footer.ut beklenen içerikte değil (indirme bozuk olabilir)."

# ── 3) önceki temayı hatırla ──
cur="$(uci -q get luci.main.mediaurlbase || true)"
if [ -n "$cur" ] && [ "$cur" != "$MEDIA" ] && [ ! -f "$PREV" ]; then
	say "Önceki tema kaydedildi: $cur"
	if [ "$DRY" = 1 ]; then echo "  (deneme) echo $cur > $PREV"; else echo "$cur" > "$PREV"; fi
fi

# ── 4) kopyala ──
for f in $FILES; do
	d="$(dest "$f")"
	run mkdir -p "$(dirname "$d")"
	run cp "$SRC/$f" "$d"
	case "$d" in /etc/uci-defaults/*) run chmod 755 "$d" ;; *) run chmod 644 "$d" ;; esac
done
# 1.0.0'dan kalan yazı tipi klasörü (artık sistem yazı tipi kullanılıyor)
[ -d /www/luci-static/glrail/fonts ] && run rm -r /www/luci-static/glrail/fonts
say "Dosyalar kopyalandı"

# ── 5) LuCI'ye tanıt ──
run uci set luci.themes.GLRail="$MEDIA"
if [ "$NO_DEFAULT" = 1 ]; then
	say "Varsayılan tema değiştirilmedi (--no-default)"
else
	run uci set luci.main.mediaurlbase="$MEDIA"
	say "Varsayılan tema: GLRail"
fi
run uci commit luci
# uci-defaults betiği paket kurulumu içindir; burada işi yapıldı
run rm -f /etc/uci-defaults/30_luci-theme-glrail

# ── 6) firmware yükseltmesinde korunsun ──
if [ "$NO_SYSUPGRADE" = 1 ]; then
	say "/etc/sysupgrade.conf'a eklenmedi (--no-sysupgrade)"
else
	for p in /www/luci-static/glrail/ /www/luci-static/resources/menu-glrail.js /usr/share/ucode/luci/template/themes/glrail/ $PREV; do
		grep -qxF "$p" /etc/sysupgrade.conf 2>/dev/null || run sh -c "echo '$p' >> /etc/sysupgrade.conf"
	done
	say "Firmware yükseltmesinde korunacak (/etc/sysupgrade.conf)"
fi

# ── 7) önbellek ve doğrulama ──
run rm -rf /tmp/luci-indexcache /tmp/luci-indexcache.* /tmp/luci-modulecache

if [ "$DRY" != 1 ]; then
	for f in $FILES; do
		case "$f" in root/*) continue ;; esac
		[ -s "$(dest "$f")" ] || die "Doğrulama başarısız: $(dest "$f") yok"
	done
	[ "$(uci -q get luci.themes.GLRail)" = "$MEDIA" ] || die "Doğrulama başarısız: luci.themes.GLRail ayarlanamadı"
fi

ip="$(uci -q get network.lan.ipaddr | cut -d/ -f1)"
say "Kurulum tamam."
say "  Adres:    http://${ip:-192.168.1.1}/cgi-bin/luci/   (açıksa Ctrl+F5 ile yenileyin)"
say "  Palet:    üst çubuktaki palet simgesinden Varsayılan / Klasik"
say "  Tema:     System → System → Language and Style"
say "  Kaldırma: wget -qO- $REPO/uninstall.sh | sh"
