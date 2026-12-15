'use strict';
'require baseclass';
'require ui';

/*
 * luci-theme-glrail — menü
 * GL.iNet (gl-sdk4) sol menüsü: 225 px, LuCI'nin bölümleri üst öğe, sayfaları yerinde açılan alt menü.
 * İçerik birebir LuCI menü ağacından gelir. 850 px altında başlıktaki menü simgesiyle açılır.
 * Simgeler: Lucide (ISC lisansı).
 */

const ICONS = {
	'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
	'settings': '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
	'server': '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
	'network': '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
	'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
	'chart-line': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
	'hard-drive': '<path d="M10 16h.01"/><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M21.946 12.013H2.054"/><path d="M6 16h.01"/>',
	'box': '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
	'log-out': '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
	'wifi': '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
	'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
	'check': '<path d="M20 6 9 17l-5-5"/>',
	'menu': '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
	'chevron-right': '<path d="m9 18 6-6-6-6"/>',
	'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
	'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
	'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
	'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
	'cpu': '<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
	'radio': '<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
	'router': '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>',
	'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
	'scroll-text': '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
	'route': '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
	'table-2': '<path d="M3 9h18"/><path d="M9 3v18"/><rect x="3" y="3" width="18" height="18" rx="2"/>',
	'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',
	'power': '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
	'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
	'terminal': '<path d="M12 19h8"/><path d="m4 17 6-6-6-6"/>',
	'key-round': '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
	'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
	'calendar-clock': '<path d="M16 2v3"/><path d="M17 15.5v1.7l1 .625"/><path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935"/><path d="M3 9h9.873"/><path d="M8 2v3"/><circle cx="17" cy="17" r="5"/>',
	'circle-arrow-up': '<circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/>',
	'stethoscope': '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
	'ethernet-port': '<path d="M10 8v1"/><path d="M14 8v1"/><path d="M18 8v1"/><path d="M19 17a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z"/><path d="M6 8v1"/>',
	'waypoints': '<path d="m10.586 5.414-5.172 5.172"/><path d="m18.586 13.414-5.172 5.172"/><path d="M6 12h12"/><circle cx="12" cy="20" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="4" cy="12" r="2"/>',
	'gauge': '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
	'cable': '<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/>',
	'earth': '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"/><path d="M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"/><path d="M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/>',
	'gamepad-2': '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>',
	'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
	'plug-zap': '<path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="m2 22 3-3"/><path d="M7.5 13.5 10 11"/><path d="M10.5 16.5 13 14"/><path d="m18 3-4 4h6l-4 4"/>',
	'hard-drive-download': '<path d="M10 18h.01"/><path d="M12 2v8"/><path d="m15 7-3 3-3-3"/><path d="M6 18h.01"/><rect x="2" y="14" width="20" height="8" rx="2"/>',
	'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
	'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
	'circle-dot': '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="10"/>',
	'monitor-smartphone': '<path d="M10 14v4"/><path d="M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7"/><path d="M7 18h4"/><rect x="15" y="9" width="7" height="12" rx="2"/>',
	'file-text': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
	'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
	'link': '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/>',
	'split': '<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',
	'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
	'wifi-off': '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
	'wifi-zero': '<path d="M12 20h.01"/>',
	'wifi-low': '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
	'wifi-high': '<path d="M12 20h.01"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
	'loader-circle': '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
	'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
	'chevron-down': '<path d="m6 9 6 6 6-6"/>',
	'puzzle': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
};

/* LuCI menü adı → simge (bilinmeyenler için yedek simge kullanılır) */
const SECTION_ICONS = {
	status: 'activity', system: 'settings', services: 'server', network: 'network',
	vpn: 'lock', statistics: 'chart-line', nas: 'hard-drive', docker: 'box',
	modem: 'radio', control: 'key-round', ttyd: 'terminal', logout: 'log-out'
};

const PAGE_ICONS = {
	overview: 'layout-dashboard', routes: 'route', syslog: 'scroll-text', logs: 'scroll-text',
	dmesg: 'file-text', processes: 'cpu', realtime: 'chart-line', nftables: 'shield',
	iptables: 'shield', channel_analysis: 'radio', system: 'clock', admin: 'key-round',
	package: 'package', 'opkg': 'package', startup: 'power', crontab: 'calendar-clock',
	mounts: 'hard-drive', fstab: 'hard-drive', leds: 'lightbulb', flash: 'circle-arrow-up',
	reboot: 'power', ttyd: 'terminal', terminal: 'terminal', network: 'waypoints',
	wireless: 'wifi', dhcp: 'network', firewall: 'shield', diagnostics: 'stethoscope',
	'switch': 'ethernet-port', hosts: 'monitor-smartphone', sqm: 'gauge', ddns: 'earth',
	upnp: 'gamepad-2', wireguard: 'lock', openvpn: 'cable', usb: 'plug-zap',
	ports: 'ethernet-port', users: 'users', dns: 'globe', interfaces: 'waypoints',
	repokeys: 'key-round', backup: 'hard-drive-download', adblock: 'shield', 'adblock-fast': 'shield',
	banip: 'shield', 'package-manager': 'package', attendedsysupgrade: 'circle-arrow-up', graphs: 'chart-line',
	collectd: 'settings', plugins: 'puzzle', 'https-dns-proxy': 'globe', wol: 'power', nlbw: 'chart-line'
};

/* LuCI'nin kendi ikonları (resources/icons/*.svg) → Lucide + palet rengi */
const LUCI_ICONS = {
	ethernet: 'ethernet-port', bridge: 'network', 'switch': 'router', vlan: 'layers', wifi: 'wifi',
	tunnel: 'waypoints', alias: 'link', vrf: 'split', wireguard: 'shield-check',
	port_up: 'ethernet-port', port_down: 'ethernet-port', port_pse_up: 'plug-zap', port_pse_down: 'plug-zap',
	'signal-none': 'wifi-off', 'signal-000-000': 'wifi-zero', 'signal-000-025': 'wifi-low',
	'signal-025-050': 'wifi-low', 'signal-050-075': 'wifi-high', 'signal-075-100': 'wifi',
	loading: 'loader-circle'
};

/* ikon adı → palet değişkeni */
function iconColorVar(name) {
	/* GL belirteçleri: --icon (gri), --success, --warning, --error, --icon-disabled */
	if (/_disabled$|_down$|^signal-none$/.test(name)) return '--text-disabled';
	if (/^port(_pse)?_up$|^signal-0(50|75)-/.test(name)) return '--success';
	if (/^signal-025-050$/.test(name)) return '--warning';
	if (/^signal-000-0(00|25)$/.test(name)) return '--error';
	return '--icon';
}

const ICON_RE = /\/resources\/icons\/([a-z0-9_-]+)\.svg/i;

function luciIconURI(name) {
	const base = name.replace(/_disabled$/, '');
	const lucide = LUCI_ICONS[base] || LUCI_ICONS[name];

	if (!lucide || !ICONS[lucide])
		return null;

	const color = getComputedStyle(document.documentElement).getPropertyValue(iconColorVar(name)).trim() || '#555557';
	const spin = (name === 'loading')
		? '<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>' : '';

	return 'data:image/svg+xml,' + encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="' + color +
		'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g>' + ICONS[lucide] + spin + '</g></svg>');
}

function fixIcon(img) {
	const src = img.getAttribute('src') || '';
	const m = ICON_RE.exec(src);
	const name = m ? m[1] : img.getAttribute('data-gr-icon');

	if (!name || (!m && src.indexOf('data:') !== 0))
		return;

	const uri = luciIconURI(name);

	if (!uri)
		return;

	img.setAttribute('data-gr-icon', name);

	if (src !== uri)
		img.setAttribute('src', uri);
}

function fixIcons(root) {
	if (root.nodeType !== 1)
		return;

	if (root.tagName === 'IMG')
		fixIcon(root);
	else
		root.querySelectorAll('img[src*="/resources/icons/"], img[data-gr-icon]').forEach(fixIcon);
}

/*
 * Tablo satırı düğmeleri → hx21-panel simge düğmeleri.
 * Simge LuCI'nin sınıflarından (ve gerektiğinde yanındaki düğmeden) seçilir; yazı gizlenir ama
 * ipucu (title) ve ekran okuyucu için kalır. Tanınmayan düğme yazılı, gri bir küçük düğme olarak kalır.
 */
function rowButtonKind(b) {
	const c = b.classList, next = b.nextElementSibling, nc = next ? next.classList : null;

	if (c.contains('cbi-dropdown'))
		return null;
	if (c.contains('drag-handle')) return 'drag';
	if (b.getAttribute('class') === 'btn cbi-button cbi-button-neutral' && b.closest('.cbi-section-actions')) return 'clone';
	if (c.contains('cbi-button-edit')) return 'edit';
	if (c.contains('enable-disable') || c.contains('down')) return 'power';
	if (c.contains('reconnect')) return 'restart';
	/* GL'de "bağlantıyı kes" simgesi yok; firmware'deki gibi yazılı abort-type düğme kalır */
	if ((c.contains('cbi-button-remove') || c.contains('cbi-button-negative')) && b.closest('.assoclist, #wifi_assoclist_table')) return null;
	if (c.contains('cbi-button-remove') || c.contains('cbi-button-negative')) return 'remove';
	if (c.contains('cbi-button-add')) return 'add';
	if (c.contains('cbi-button-action') && nc) {
		if (nc.contains('cbi-button-add')) return 'scan';
		if (nc.contains('remove') || nc.contains('cbi-button-remove') || nc.contains('cbi-button-negative')) return 'edit';
	}
	if (c.contains('cbi-button-neutral') && nc && nc.contains('cbi-button-action') &&
	    next.nextElementSibling && next.nextElementSibling.classList.contains('cbi-button-add')) return 'restart';
	return null;
}

function fixRowButtons(root) {
	if (root.nodeType !== 1)
		return;

	const list = root.matches && root.matches('.td') ? [ root ] : root.querySelectorAll ? root.querySelectorAll('.table .td') : [];

	(root.closest && root.closest('.table .td') ? [ root.closest('.table .td') ] : list).forEach((td) => {
		/* yalnız veri tabloları (LuCI bölüm tablosu ya da başlık satırı olan tablo);
		   form düzeni için kullanılan tablolar (ör. Tanılama) hariç */
		const tbl = td.closest('.table');
		if (!tbl || !(tbl.classList.contains('cbi-section-table') || tbl.querySelector('.th')))
			return;

		td.querySelectorAll('button.cbi-button, .btn.cbi-button, button.btn').forEach((b) => {
			if (b.closest('.cbi-dropdown'))	/* birleşik düğmenin içi */
				return;

			const kind = rowButtonKind(b);

			b.classList.forEach((k) => { if (/^gr-ib/.test(k)) b.classList.remove(k); });

			if (kind) {
				b.classList.add('gr-ib', 'gr-ib-' + kind);
				if (!b.getAttribute('title') && b.textContent.trim())
					b.setAttribute('title', b.textContent.trim());
				if (!b.getAttribute('aria-label') && b.textContent.trim())
					b.setAttribute('aria-label', b.textContent.trim());
			}
		});
	});
}

const THEMES = [ 'default', 'classic', 'dark' ];
const STORE = 'glrail-theme';

function svg(name) {
	const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	el.setAttribute('viewBox', '0 0 24 24');
	el.setAttribute('aria-hidden', 'true');
	el.innerHTML = ICONS[name] || ICONS['circle-dot'];
	return el;
}

function sectionIcon(name) {
	return SECTION_ICONS[name] || (ICONS[name] ? name : 'layout-grid');
}

function pageIcon(name) {
	return PAGE_ICONS[name] || (ICONS[name] ? name : 'circle-dot');
}

return baseclass.extend({
	__init__() {
		this.initPalette();
		this.initAside();
		this.initIcons();
		this.initHeaderShadow();

		ui.menu.load().then((tree) => this.render(tree));
	},

	/* ── tema: GL'deki üç tema (default / classic / dark), tarayıcıda saklanır ── */
	currentTheme() {
		const t = document.documentElement.getAttribute('data-theme');
		return THEMES.indexOf(t) >= 0 ? t : 'default';
	},

	setTheme(t) {
		document.documentElement.setAttribute('data-theme', t);
		try { localStorage.setItem(STORE, t); } catch (e) {}
		this.syncPalette();
		fixIcons(document.body);
	},

	syncPalette() {
		const cur = this.currentTheme();
		document.querySelectorAll('#gr-pmenu [data-pal]').forEach((b) => {
			const on = b.getAttribute('data-pal') === cur;
			b.setAttribute('aria-checked', on ? 'true' : 'false');
			b.classList.toggle('is-active', on);
		});
	},

	initPalette() {
		const btn = document.getElementById('gr-pal');
		const menu = document.getElementById('gr-pmenu');
		const wrap = document.getElementById('gr-pref');

		if (!btn || !menu)
			return;

		const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };

		this.syncPalette();

		btn.addEventListener('click', () => {
			menu.hidden = !menu.hidden;
			btn.setAttribute('aria-expanded', menu.hidden ? 'false' : 'true');
		});

		menu.querySelectorAll('[data-pal]').forEach((b) => {
			b.addEventListener('click', () => { this.setTheme(b.getAttribute('data-pal')); close(); btn.focus(); });
		});

		document.addEventListener('mousedown', (ev) => { if (!wrap.contains(ev.target)) close(); });
		document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
	},

	/* ── 850 px altında: başlıktaki menü simgesi sol menüyü açar/kapatır (GL "menu-control") ── */
	initAside() {
		const ctl = document.getElementById('gr-control');
		const aside = document.getElementById('gr-aside');

		if (!ctl || !aside)
			return;

		const set = (on) => {
			aside.classList.toggle('is-show', on);
			ctl.setAttribute('aria-expanded', on ? 'true' : 'false');
		};

		ctl.addEventListener('click', () => set(!aside.classList.contains('is-show')));
		document.addEventListener('mousedown', (ev) => {
			if (aside.classList.contains('is-show') && !aside.contains(ev.target) && !ctl.contains(ev.target))
				set(false);
		});
		document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && aside.classList.contains('is-show')) { set(false); ctl.focus(); } });
		window.addEventListener('resize', () => { if (window.innerWidth > 850) set(false); });
	},

	/* GL: içerik kayınca başlığa gölge */
	initHeaderShadow() {
		const hd = document.getElementById('gr-hd');
		const main = document.getElementById('gr-main');

		if (!hd)
			return;

		const upd = () => hd.classList.toggle('is-shadow', window.scrollY > 0 || (main && main.scrollTop > 0));
		window.addEventListener('scroll', upd, { passive: true });
		if (main) main.addEventListener('scroll', upd, { passive: true });
		upd();
	},

	/* LuCI ikonlarını ve tablo satırı düğmelerini dönüştür (sonradan çizilenler dahil) */
	initIcons() {
		fixIcons(document.body);
		fixRowButtons(document.body);

		/* LuCI satırları parça parça (ve her yenilemede yeniden) çizer: bir değişiklik dalgası
		   bitince bütün tablolar bir kez daha sınıflanır, böylece komşusuna bakan düğmeler de doğru olur */
		let pending = false;
		const settle = () => {
			if (pending) return;
			pending = true;
			requestAnimationFrame(() => { pending = false; fixRowButtons(document.body); });
		};

		new MutationObserver((list) => {
			list.forEach((m) => {
				if (m.type === 'attributes')
					fixIcon(m.target);
				else
					m.addedNodes.forEach((n) => { fixIcons(n); fixRowButtons(n); });
			});
			settle();
		}).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: [ 'src' ] });
	},

	/* ── menü ── */
	render(tree) {
		const mode = this.renderModeMenu(tree);

		if (!mode)
			return;

		const items = this.buildItems(mode);
		const dp = L.env.dispatchpath || [];

		this.renderAside(items);

		const closeAll = () => document.querySelectorAll('.gr-menu-sub.is-pop').forEach((o) => this.closePop(o));
		document.addEventListener('mousedown', (ev) => { if (!ev.target.closest('.gr-menu-sub')) closeAll(); });
		window.addEventListener('resize', closeAll);
		document.getElementById('gr-aside')?.addEventListener('scroll', closeAll, { passive: true });

		/* 4. ve sonraki seviyeler: sayfa içi sekmeler (LuCI Bootstrap davranışı) */
		if (dp.length >= 3) {
			let node = tree, url = '';

			for (let i = 0; i < 3 && node; i++) {
				node = node.children[dp[i]];
				url = url + (url ? '/' : '') + dp[i];
			}

			if (node)
				this.renderTabMenu(node, url);
		}
	},

	/*
	 * Menü birebir LuCI'nin menü ağacından gelir (OpenWrt'nin çalışma biçimi):
	 * 2. seviye bölümler üst öğe, 3. seviye sayfalar alt menü. Hiçbir sayfa taşınmaz, gizlenmez,
	 * yeniden adlandırılmaz; görünürlük (ACL, bağımlılıklar) LuCI'ye aittir. "Çıkış" başlıkta durur.
	 */
	buildItems(mode) {
		const dp = L.env.dispatchpath || [];

		return ui.menu.getChildren(mode.node).filter((s) => s.name !== 'logout').map((s) => {
			const pages = ui.menu.getChildren(s);

			return {
				name: s.name,
				icon: sectionIcon(s.name),
				title: _(s.title),
				url: L.url(mode.name, s.name),
				single: pages.length === 0,
				active: s.name === dp[1],
				pages: pages.map((p) => ({
					name: p.name,
					title: _(p.title),
					url: L.url(mode.name, s.name, p.name),
					active: s.name === dp[1] && p.name === dp[2]
				}))
			};
		});
	},

	renderAside(items) {
		const ul = document.getElementById('topmenu');

		if (!ul)
			return;

		items.forEach((it) => {
			let li;

			if (it.single) {
				li = E('li', { 'class': 'gr-menu-item' + (it.active ? ' is-active' : '') }, [
					E('a', { 'href': it.url, 'title': it.title }, [ svg(it.icon), E('span', { 'class': 'gr-menu-title' }, [ it.title ]) ])
				]);
			}
			else {
				const sub = E('ul', { 'class': 'gr-submenu', 'role': 'menu', 'aria-label': it.title }, it.pages.map((p) =>
					E('li', { 'class': 'gr-submenu-item' + (p.active ? ' is-active' : '') }, [
						E('a', { 'href': p.url, 'role': 'menuitem' }, [ E('span', { 'class': 'gr-menu-title' }, [ p.title ]) ])
					])
				));

				const title = E('button', {
					'type': 'button',
					'class': 'gr-submenu-title',
					'title': it.title,
					'aria-expanded': it.active ? 'true' : 'false'
				}, [ svg(it.icon), E('span', { 'class': 'gr-menu-title' }, [ it.title ]), E('span', { 'class': 'gr-arrow' }, [ svg('chevron-right') ]) ]);

				li = E('li', { 'class': 'gr-menu-sub' + (it.active ? ' is-active is-opened' : '') }, [ title, sub ]);
				title.setAttribute('aria-haspopup', 'menu');

				/* masaüstü (el-menu--collapse): 64 px simge çubuğu, sayfalar sağda açılır panelde;
				   dar ekran: yerinde açılan alt menü */
				title.addEventListener('click', () => {
					if (this.isRail()) {
						this.isPopOpen(li) ? this.closePop(li) : this.openPop(li);
						return;
					}
					const open = !li.classList.contains('is-opened');
					li.classList.toggle('is-opened', open);
					title.setAttribute('aria-expanded', open ? 'true' : 'false');
				});
				li.addEventListener('mouseenter', () => { if (this.isRail()) this.openPop(li); });
				li.addEventListener('mouseleave', () => { if (this.isRail()) this.closePopSoon(li); });
				li.addEventListener('keydown', (ev) => {
					if (ev.key === 'Escape' && this.isPopOpen(li)) { this.closePop(li); title.focus(); }
					if ((ev.key === 'ArrowRight' || ev.key === 'ArrowDown') && ev.target === title && this.isRail()) {
						ev.preventDefault(); this.openPop(li);
						const a = sub.querySelector('a'); if (a) a.focus();
					}
				});
			}

			ul.appendChild(li);
		});
	},

	isRail() {
		return window.matchMedia('(min-width: 851px)').matches;
	},

	isPopOpen(li) {
		return li.classList.contains('is-pop');
	},

	openPop(li) {
		clearTimeout(this._popTimer);
		document.querySelectorAll('.gr-menu-sub.is-pop').forEach((o) => { if (o !== li) this.closePop(o); });

		const title = li.querySelector('.gr-submenu-title');
		const sub = li.querySelector('.gr-submenu');
		const r = title.getBoundingClientRect();

		li.classList.add('is-pop');
		title.setAttribute('aria-expanded', 'true');
		sub.style.top = '0px';
		sub.style.left = (r.right + 5) + 'px';
		/* ekranın altına taşmasın */
		const h = sub.offsetHeight;
		sub.style.top = Math.max(55, Math.min(r.top, window.innerHeight - h - 10)) + 'px';
	},

	closePop(li) {
		li.classList.remove('is-pop');
		const title = li.querySelector('.gr-submenu-title');
		if (title) title.setAttribute('aria-expanded', 'false');
	},

	closePopSoon(li) {
		clearTimeout(this._popTimer);
		this._popTimer = setTimeout(() => this.closePop(li), 200);
	},

	renderModeMenu(tree) {
		const ul = document.querySelector('#modemenu');
		const children = ui.menu.getChildren(tree);
		let active = null;

		children.forEach((child, index) => {
			const isActive = L.env.requestpath.length
				? child.name === L.env.requestpath[0]
				: index === 0;

			if (ul)
				ul.appendChild(E('li', { 'class': isActive ? 'active' : '' }, [
					E('a', { 'href': L.url(child.name) }, [ _(child.title) ])
				]));

			if (isActive)
				active = { name: child.name, node: child };
		});

		if (ul && ul.children.length > 1)
			ul.style.display = '';

		return active;
	},

	renderTabMenu(tree, url, level) {
		const container = document.querySelector('#tabmenu');
		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		let activeNode = null;

		children.forEach((child) => {
			const isActive = (L.env.dispatchpath[3 + (level || 0)] == child.name);
			const className = 'tabmenu-item-%s %s'.format(child.name, isActive ? 'active' : '');

			ul.appendChild(E('li', { 'class': className }, [
				E('a', { 'href': L.url(url, child.name) }, [ _(child.title) ])
			]));

			if (isActive)
				activeNode = child;
		});

		if (ul.children.length == 0)
			return E([]);

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode)
			this.renderTabMenu(activeNode, url + '/' + activeNode.name, (level || 0) + 1);

		return ul;
	}
});
