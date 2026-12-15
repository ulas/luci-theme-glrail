#
# luci-theme-glrail — hx21-panel düzeninde LuCI teması
# LuCI feed'inde themes/luci-theme-glrail olarak derlenir:
#   make package/luci-theme-glrail/compile
#
# Licensed under the Apache License, Version 2.0
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=GL Rail Theme (GL.iNet 4.x layout and colours)
LUCI_DEPENDS:=+luci-base
PKG_VERSION:=2.0.0
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0
PKG_MAINTAINER:=Sekonic <github.com/ulas>

define Package/luci-theme-glrail/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	uci -q delete luci.themes.GLRail
	[ "$$(uci -q get luci.main.mediaurlbase)" = /luci-static/glrail ] && \
		uci set luci.main.mediaurlbase=/luci-static/bootstrap
	uci commit luci
}
endef

include ../../luci.mk

# call BuildPackage - OpenWrt buildroot signature
