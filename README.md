# luci-theme-glrail

**Türkçe** · [English](README.en.md)

GL.iNet router arayüzünün (firmware 4.x, gl-sdk4) düzeni ve renkleriyle bir **LuCI teması**. ucode şablonları,
CSS ve bağımlılıksız (vanilla) JavaScript ile yazıldı. LuCI'nin kendisi ve tüm uygulamaları aynen çalışır; yalnız
görünüm ve menü değişir.

![Genel bakış](docs/overview.png)

- [Özellikler](#özellikler)
- [GL.iNet firmware ile uyum](#glinet-firmware-ile-uyum)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Gereksinimler](#gereksinimler)
- [Kurulum](#kurulum) · [Güncelleme](#güncelleme) · [Kaldırma](#kaldırma)
- [Kullanım](#kullanım)
- [Menü nasıl oluşur](#menü-nasıl-oluşur)
- [Sorun giderme](#sorun-giderme)
- [Dosyalar](#dosyalar) · [Geliştirme ve test](#geliştirme-ve-test) · [Lisans](#lisans)

## Özellikler

**Düzen: GL.iNet arayüzü**
- 50 px üst çubuk: logo, ayraç, cihaz adı (16 px) ve model (12 px); sağda LuCI durum göstergeleri, tema seçici, çıkış
- **64 px simgeli sol menü** (firmware'deki `el-menu--collapse`): her LuCI bölümü 24 px'lik bir simge; üzerine
  gelince ya da tıklayınca sayfaları sağda açılan panelde (en az 200 px, 40 px satırlar). Ayar alanı daralmaz;
  etkin bölüm ve sayfa vurgu renginde
- İçerik en fazla 1300 px, ortada; ayar kartları GL'deki gibi en fazla 635 px, tablolu sayfalar tam genişlik
- 850 px altında menü gizlenir, üst çubuktaki menü simgesiyle soldan tam liste (225 px) olarak açılır; 480 px altında
  kenar boşluğu kalkar
- Sistem yazı tipi (firmware ile aynı yığın: Helvetica Neue, Helvetica, Arial…); dışarıdan hiçbir şey yüklenmez

**Menü: OpenWrt/LuCI yapısı**
- İçerik birebir **LuCI'nin menü ağacı**: bölümler (Durum, Sistem, Servisler, Ağ, VPN, İstatistikler…) LuCI'deki
  sırası ve adıyla; hiçbir sayfa taşınmaz, gizlenmez, yeniden adlandırılmaz
- Görünürlük (ACL, paket bağımlılıkları) tamamen LuCI'ye aittir; kurulan her uygulama (AdBlock, SQM, WireGuard,
  DDNS…) LuCI'de nerede duruyorsa orada görünür. Tek fark: **Çıkış** menüde değil, üst çubukta
- 4. seviye sayfalar (ör. Gerçek Zamanlı Grafikler → Yük / Trafik) sayfa üstünde sekme olarak

**Üç tema, firmware ile aynı**
- *Default* (koyu mor menü, mavi vurgu), *Classic* (koyu gri menü, turkuaz vurgu), *Dark*
- Renk belirteçleri firmware'in `www/theme/base.css` ve `www/theme/{default,classic,dark}/index.css` dosyalarından
  birebir alındı (`--primary`, `--secondary`, `--text-*`, `--background-*`, `--icon*`, `--border`, `--divider`…)

**LuCI'nin varsayılan renk, ikon ve grafikleri yok**
- LuCI ikonları (ethernet, köprü, VLAN, Wi-Fi, sinyal, port, tünel…) otomatik olarak **Lucide** ikonlarına çevrilir
  ve temanın `--icon` rengini alır
- Güvenlik duvarı bölge renkleri ve arabirim kutuları GL rozetine dönüşür
- Gerçek zamanlı grafikler GL'nin `--graph-line1` / `--graph-line2` renkleriyle

## GL.iNet firmware ile uyum

Ölçüler ve renkler GL.iNet firmware 4.x'in arayüz dosyalarından çıkarıldı. Hiçbir düğme ya da bileşen türü
uydurulmadı; her LuCI öğesi firmware'deki karşılığına eşlendi:

| LuCI öğesi | Firmware karşılığı | Temada |
|---|---|---|
| Kaydet ve Uygula, Kaydet, Ekle, Başlat, Eylem, Giriş | `gl-btn primary-type` (firmware'de 235 kullanım: Uygula, İleri, Güncelle…) | `--primary` dolgu |
| Sıfırla (değişiklikleri geri al), İptal, Kapat, nötr düğmeler | `gl-btn default-type` (192 kullanım: İptal, Kapat, Geri) | Çerçeveli, `--text-weak` |
| Sil, Olumsuz | `gl-btn error-type` / `abort-type` (32 kullanım: Sil, Devre dışı bırak, Bağlantıyı kes) | `--error` dolgu |
| Ortak | `oval-round` | Hepsi 20 px yuvarlak, 14 px, 36 px yükseklik; pasifte firmware'in `*-disabled` renkleri |
| Sayfa işlemleri, alandaki düğme grupları | `.btns` | Sayfa işlemleri ortada, 20 px arayla; gruplar 10 px arayla; düğme en az 124 px |
| Bölüm kartı | `gl-card` | 5 px köşe, 60 px başlık (`--background-title`, 18 px), 20 px iç boşluk, gölge |
| Form satırı | ayar listesi `li` | Etiket (`--text-weak`) sabit sütunda, denetim hemen yanında; satırlar arası `--divider` |
| Giriş alanı, açılır liste | `el-input`, `el-select` | 35 px, 4 px köşe, odakta `--primary` kenar; seçili öğe `--secondary` |
| Çoklu seçim, dinamik liste | `el-tag` | `--secondary-background`, 5 px |
| Açık/kapalı (Flag) | `gl-switch is-small` | 36 × 22 px; açıkken `--success` |
| Onay kutusu / radyo | `el-checkbox`, `gl-radio` | 16 px; seçiliyken `--secondary` |
| Sekmeler | `el-tabs` | Alt çizgili; etkin sekme ve çizgi `--secondary` |
| Tablo | `el-table` | Başlık `--text-subtitle`, çizgiler `--divider` |
| Tablo satırı işlemleri | çerçevesiz ikon; yalnız firmware'de karşılığı olanlar: düzenle (icon-edit), sil (icon-delete), ekle (icon-plus), kopyala (icon-copy), yeniden başlat (icon-reboot), aç/kapat (icon-power-switch), tara (icon-search) | 18 px, `--icon`; üzerine gelince `--icon-hover`. Firmware'de simgesi olmayan "Bağlantıyı kes" yazılı kırmızı düğme (`abort-type`) |
| Tablo satırları | `el-table` (firmware'de `stripe` kullanımı 0) | Çizgili (zebra) satır yok; fareyle üzerine gelince `--background-title` (dokunmatikte yok) |
| Uyarı / hata / başarı / bilgi kutuları | `gl-tips` | 14/15 px iç boşluk, 5 px köşe, renk noktası; `--*-background` / `--*` |
| Modal | `el-dialog` | 60 px başlık ve alt şerit (`--background-title`), düğmeler ortada, `--mask` örtü |
| Rozet | `.badge` | `--background-badge`, 12 px, 5 px köşe |
| İlerleme çubuğu | progress | 6 px, `--background-subtitle` |
| Giriş sayfası | — | Sade: içerik zemini, ortada kart, alanlar alt alta |

Uyum otomatik bir denetimle doğrulandı: 118 ölçü/renk denetiminin tamamı üç temada da firmware değerleriyle aynı
(bkz. [Geliştirme ve test](#geliştirme-ve-test)).

## Ekran görüntüleri

| | |
|---|---|
| ![Ana menü](docs/menu.png) **Sol menü:** simgeler ve sayfa paneli | ![Tema seçici](docs/palette.png) **Tema seçici** |
| ![Form](docs/system.png) **Form sayfası:** kart, sekmeler, anahtar | ![Classic](docs/theme-classic.png) **Classic** |
| ![Dark](docs/theme-dark.png) **Dark** | ![Arabirimler](docs/interfaces.png) **Arabirimler:** çerçevesiz satır simgeleri |
| ![Arabirimler classic](docs/interfaces-classic.png) **Arabirimler** (Classic) | ![Arabirimler dark](docs/interfaces-dark.png) **Arabirimler** (Dark) |
| ![Kablosuz](docs/wireless.png) **Kablosuz** | ![Güvenlik duvarı](docs/firewall.png) **Güvenlik duvarı** |
| ![Modal](docs/modal.png) **Modal** (el-dialog) | ![AdBlock Fast](docs/adblock.png) **Uygulama sayfası** (AdBlock Fast) |
| ![Grafik](docs/graph.png) **Gerçek zamanlı grafik** | ![Grafik dark](docs/graph-dark.png) **Gerçek zamanlı grafik** (Dark) |
| ![Giriş](docs/login.png) **Giriş** | ![Mobil](docs/mobile.png) **Mobil** · ![Mobil menü](docs/mobile-menu.png) |

> Görüntüler test ortamından alındı (aşağıya bakın); orada Türkçe çeviri paketi olmadığı için adlar İngilizce,
> altbilgide dağıtım adı farklı. Router'da `luci-i18n-*-tr` paketleri kuruluysa menü ve sayfalar Türkçe görünür.

## Gereksinimler

- OpenWrt **23.05 veya sonrası** (ucode tabanlı LuCI; 24.10 ve 25.12 dahil)
- `luci-base` kurulu (`luci` paketi bunu getirir)
- ~400 KB boş alan
- İnternetten kurulum için HTTPS destekli `uclient-fetch` ya da `wget` (OpenWrt'de varsayılan)

## Kurulum

### Tek satır (internetten)

Router'a SSH ile bağlanın:

```sh
wget -qO- https://raw.githubusercontent.com/ulas/luci-theme-glrail/main/install.sh | sh
```

Sonra tarayıcıda LuCI'yi yenileyin (<kbd>Ctrl</kbd>+<kbd>F5</kbd>).

### İnternetsiz (bilgisayardan kopyalayarak)

Depoyu indirip router'a kopyalayın ve klasörün içinden çalıştırın:

```sh
scp -O -r luci-theme-glrail root@192.168.1.1:/tmp/
ssh root@192.168.1.1 'sh /tmp/luci-theme-glrail/install.sh'
```

### Seçenekler

```sh
sh install.sh --help
```

| Seçenek | Ortam değişkeni | Etkisi |
|---|---|---|
| `--no-default` | `GLRAIL_NO_DEFAULT=1` | Temayı listeye ekler ama varsayılan yapmaz |
| `--no-sysupgrade` | `GLRAIL_NO_SYSUPGRADE=1` | Dosyaları `/etc/sysupgrade.conf`'a eklemez |
| `--repo URL` | `GLRAIL_REPO=URL` | Dosyaları başka bir adresten (ör. kendi çatalınız) indirir |
| `--dry-run` | `GLRAIL_DRYRUN=1` | Hiçbir şeyi değiştirmez, yapılacakları yazar |

Tek satırlık kurulumda seçenek vermek için: `wget -qO- …/install.sh | sh -s -- --no-default`

### Kurulum betiği ne yapar

1. Ön kontroller: OpenWrt, root, ucode tabanlı LuCI, `/etc/config/luci`, boş alan
2. 7 dosyayı yerel klasörden alır ya da GitHub'dan indirir (GitHub önbelleğini atlayarak); boş/bozuk dosya varsa durur
3. Kurulumdan önceki temayı `/etc/glrail.prev` dosyasına yazar (kaldırınca bu temaya döner)
4. Dosyaları kopyalar, temayı **GLRail** adıyla tanıtır ve varsayılan yapar
5. Dosyaları `/etc/sysupgrade.conf`'a ekler: ayarlar korunarak yapılan firmware yükseltmesinde tema silinmez
6. LuCI önbelleğini temizler ve kurulumu doğrular

Paket kurmaz/kaldırmaz; ağ, kablosuz ve güvenlik duvarı ayarlarına dokunmaz.

### OpenWrt paketi olarak

Klasörü LuCI feed'ine `themes/luci-theme-glrail` olarak koyup:

```sh
make package/luci-theme-glrail/compile
```

Paket kurulunca tema `uci-defaults` ile tanıtılır; ilk kurulumda varsayılan yapılır.

## Güncelleme

Kurulum komutunu yeniden çalıştırın; dosyalar üzerine yazılır, ayarlarınız ve önceki tema kaydı korunur.

## Kaldırma

```sh
wget -qO- https://raw.githubusercontent.com/ulas/luci-theme-glrail/main/uninstall.sh | sh
```

1. Varsayılan tema GLRail ise **kurulumdan önceki temaya** döner (`/etc/glrail.prev`); o yoksa Bootstrap'a,
   o da yoksa kurulu ilk temaya
2. Tema dosyalarını siler, GLRail kaydını LuCI'den çıkarır
3. `/etc/sysupgrade.conf`'tan yalnız temanın satırlarını çıkarır, LuCI önbelleğini temizler

Önce ne yapacağını görmek için: `sh uninstall.sh --dry-run`

## Kullanım

- **Tema:** üst çubuktaki palet simgesinden *Default*, *Classic* ya da *Dark*. Seçim tarayıcıda saklanır
  (her tarayıcı kendi seçimini hatırlar) ve sayfa açılırken titreme olmadan uygulanır
- **Menü:** bölüm simgesinin üzerine gelin ya da tıklayın, sayfaları sağda açılır (klavye: <kbd>→</kbd> açar, <kbd>Esc</kbd> kapatır).
  Dar ekranda bölüm adına tıklayınca sayfaları altında açılır
- **Tema değiştirme:** *System → System → Language and Style*
- **Çıkış:** üst çubuğun sağındaki simge

## Menü nasıl oluşur

Tema menüyü kendisi tanımlamaz; LuCI'nin `ui.menu.load()` ile verdiği ağacı çizer (Bootstrap teması da aynısını yapar):

| LuCI menü seviyesi | Örnek | Temada |
|---|---|---|
| 1 | `admin` | (çoğu kurulumda tek; birden fazlaysa altbilgide seçici) |
| 2 | `admin/services` → **Servisler** | Sol menüdeki simge; alt sayfası yoksa doğrudan bağlantı |
| 3 | `admin/services/adblock-fast` → **AdBlock Fast** | Açılır sayfa panelindeki bağlantı |
| 4+ | `admin/status/realtime/load` → **Yük** | Sayfa üstündeki sekmeler |

- Bir sayfanın görünüp görünmemesine LuCI karar verir (ACL, `depends` içindeki paket/dosya/uci koşulları);
  tema hiçbir şeyi süzmez
- Bölüm ve sayfa adları LuCI'nin çevirileridir; Türkçe için `luci-i18n-base-tr` ve uygulamaların `-tr` paketleri
- Simgeler bölüm/sayfa adına göre Lucide'den seçilir; tanınmayan uygulama yine görünür, genel bir simgeyle

## Sorun giderme

| Belirti | Çözüm |
|---|---|
| Eski görünüm ya da bozuk düzen | Tarayıcıda <kbd>Ctrl</kbd>+<kbd>F5</kbd>. Sürmezse router'da `rm -rf /tmp/luci-*` |
| Yeni kurulan uygulama menüde yok | `rm -rf /tmp/luci-indexcache*` ve sayfayı yenileyin |
| Kurulum "İndirilemedi" diyor | İnternet bağlantısı ve **tarih/saat** (yanlış saat HTTPS'i bozar). İnternetsiz kurulumu kullanın |
| GitHub'a yeni sürüm attım, eski dosya geliyor | Betik zaten önbelleği atlar; yine de 5 dk bekleyin ya da `--repo` ile commit adresini verin |
| Tema listede ama seçilince boş sayfa | `ls /usr/share/ucode/luci/template/themes/glrail/` iki `.ut` dosyasını göstermeli; kurulumu tekrarlayın |
| Kurulu bir uygulama menüde yok | Bootstrap'ta da yoksa sorun paketin kendisinde (ACL/bağımlılık); Bootstrap'ta var burada yoksa issue açın |
| Eski temaya acil dönüş | `uci set luci.main.mediaurlbase=/luci-static/bootstrap; uci commit luci` |

## Dosyalar

| Dosya | Router'daki yeri | Görevi |
|---|---|---|
| `ucode/template/themes/glrail/header.ut` | `/usr/share/ucode/luci/template/themes/glrail/` | Yerleşim: üst çubuk, sol menü, içerik, tema ön yükleme |
| `ucode/template/themes/glrail/footer.ut` | aynı | Kapanış, `menu-glrail` modülünü yükler |
| `htdocs/luci-static/resources/menu-glrail.js` | `/www/luci-static/resources/` | Menü (LuCI ağacından sol menü, sekmeler), tema seçici, LuCI → Lucide ikon çevirici, satır simgeleri |
| `htdocs/luci-static/glrail/base.css` | `/www/luci-static/glrail/` | LuCI bileşen tabanı (Bootstrap temasından; üst bar, menü ve altbilgi çıkarıldı) |
| `htdocs/luci-static/glrail/cascade.css` | aynı | Görünüm: GL belirteçleri (üç tema), yerleşim, GL bileşenleri, grafikler, mobil |
| `root/etc/uci-defaults/30_luci-theme-glrail` | `/etc/uci-defaults/` | Paket kurulumunda temayı tanıtır |
| `install.sh`, `uninstall.sh` | — | Kurulum / kaldırma |
| `Makefile` | — | LuCI feed paketi (`luci.mk`) |

## Geliştirme ve test

Tema, gerçek LuCI (luci-base master, ucode) üzerinde denendi. Test ortamı hx21-panel'in `test/` düzeneğidir:
libubox, ubus, uci, ucode, rpcd, uhttpd (ucode destekli), lucihttp ve luci-base'in `core.so` modülü kaynaktan
derlendi; netifd ve hostapd gibi sistem nesneleri taklit edildi. Denenenler:

- Giriş, Genel Bakış, Sistem formu (sekmeler, açılır liste, onay kutusu), Arabirimler, Yeni arabirim modalı, İşlemler
- Menü: gerçek uygulama menüleriyle (AdBlock, AdBlock Fast, banIP, SQM, DDNS, UPnP, Firewall, paket yöneticisi,
  Attended Sysupgrade, İstatistikler) Bootstrap temasıyla bölüm, sıra ve sayfa bazında birebir karşılaştırma
- Gerçek zamanlı grafik (LuCI'nin kendi SVG şablonu, örnek veriyle)
- Test ortamı gerçek cihaz verisi verir (arabirimler, 2 radyo ve 5 bağlı istemci, AdBlock Fast'ın gerçek arka ucu, grafik verisi).
- Üç tema, 1366 px masaüstü (39 sayfa, 7 düzenleme penceresi) ve 390 px mobil (32 sayfa); menüdeki her sayfa ve sekme otomatik tarandı (palet dışı renk,
  aşırı uzun alan, ortalanmış hücre, taşma, kırpılma, çerçeveli satır düğmesi, LuCI ikonu kalmadı)
- Firmware karşılaştırması: üst çubuk, menü, kart, form satırı, giriş alanı, anahtar, sekme, düğme türleri, tablo,
  satır simgeleri, rozet, ilerleme çubuğu, modal, bildirim kutuları için 118 ölçü/renk; üç temada 118/118.
  Ayrıca her sayfada görünen her yazılı düğmenin, LuCI sınıfından çıkan GL tipiyle (primary / default / error) birebir aynı göründüğü denetlendi
- `install.sh` (gerçek kurulum, önceki temanın kaydı, doğrulama) ve `uninstall.sh --dry-run`

Henüz gerçek bir cihazda denenmedi; sorun görürseniz issue açın.

## Lisans

Apache-2.0 (bileşen tabanı LuCI Bootstrap temasından türetildi).
Lucide simgeleri: ISC. Renk belirteçleri GL.iNet firmware'inin arayüz temasından alınmıştır; GL.iNet logosu ve
markası kullanılmaz.
