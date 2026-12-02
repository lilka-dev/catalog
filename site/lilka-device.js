// "My Lilka": install, run and remove catalog items on a Lilka in the same network.
//
// This site is https and Lilka serves plain http on the local network, so the page
// can't call Lilka directly (browsers block mixed content). Instead it opens Lilka's
// own /bridge page in a popup and talks to it with postMessage. The bridge makes the
// API calls with a token that stays on Lilka's origin: this page never sees it.
// Pairing is confirmed on Lilka itself by pressing the button combo shown here.
//
// Everything that comes from the device is put into the page as text, never as HTML.
'use strict';

const DEVICE_STRINGS = {
  uk: {
    'button': 'Моя Лілка',
    'title': 'Моя Лілка',
    'address': 'Адреса Лілки',
    'address-hint': 'lilka.local або IP з екрана Лілки (Налаштування → Сервіси → Веб → Веб-доступ)',
    'connect': 'Підключитися',
    'connecting': 'Відкриваю міст на Лілці…',
    'popup-note': 'Відкриється маленьке вікно від Лілки. Не закривайте його, поки працюєте з каталогом.',
    'disconnect': "Від'єднатися",
    'pair': 'Підключити цей браузер',
    'pair-step': 'На Лілці відкрийте Налаштування → Сервіси → Веб → Веб-доступ і натисніть:',
    'pair-failed': 'Не вдалося підключити: {reason}',
    'unpair': 'Забути цей браузер',
    'not-paired': 'Лілка знайдена, але цей браузер ще не підключено.',
    'installed': 'Встановлено на Лілці',
    'nothing-installed': 'З каталогу ще нічого не встановлено',
    'install': 'Встановити на Лілку',
    'reinstall': 'Перевстановити',
    'run': 'Запустити',
    'wallpaper': 'На шпалери',
    'remove': 'Видалити з Лілки',
    'installing': 'Встановлення… {progress}',
    'running': 'Запускаю…',
    'started': 'Запущено на Лілці',
    'done': 'Готово',
    'failed': 'Помилка: {reason}',
    'confirm-remove': 'Видалити «{name}» з Лілки?',
    'resume': 'Коли Лілку буде підключено, «{name}» відкриється знову.',
    'on-lilka': 'На Лілці',
    'err-bad_address': 'Це не адреса Лілки. Введіть lilka.local або IP, наприклад 192.168.1.58.',
    'err-popup_blocked': 'Браузер заблокував вікно. Дозвольте спливаючі вікна для цього сайту.',
    'err-no_answer': 'Лілка не відповіла. Перевірте адресу, WiFi і що Веб увімкнено на Лілці.',
    'err-no_answer-local': 'Лілка не відповіла. Для локального каталогу увімкніть на Лілці Налаштування → Сервіси → Веб → Режим розробника.',
    'err-closed': 'Вікно мосту закрито',
    'update': 'Оновити до {version}',
    'update-all': 'Оновити все ({count})',
    'updating': 'Оновлення {name}…',
    'open-bridge': 'Відкрити вікно Лілки',
    'blocked-hint': 'Браузер не дав відкрити вікно сам. Натисніть кнопку вище, щоб відкрити його.',
  },
  en: {
    'button': 'My Lilka',
    'title': 'My Lilka',
    'address': 'Lilka address',
    'address-hint': 'lilka.local or the IP from Lilka\'s screen (Settings → Services → Web → Web access)',
    'connect': 'Connect',
    'connecting': 'Opening the bridge on Lilka…',
    'popup-note': 'A small window from Lilka opens. Keep it open while you use the catalog.',
    'disconnect': 'Disconnect',
    'pair': 'Pair this browser',
    'pair-step': 'On Lilka open Settings → Services → Web → Web access, then press:',
    'pair-failed': 'Pairing failed: {reason}',
    'unpair': 'Forget this browser',
    'not-paired': 'Lilka found, but this browser isn\'t paired yet.',
    'installed': 'Installed on Lilka',
    'nothing-installed': 'Nothing installed from the catalog yet',
    'install': 'Install on Lilka',
    'reinstall': 'Reinstall',
    'run': 'Run',
    'wallpaper': 'Set as wallpaper',
    'remove': 'Remove from Lilka',
    'installing': 'Installing… {progress}',
    'running': 'Starting…',
    'started': 'Started on Lilka',
    'done': 'Done',
    'failed': 'Failed: {reason}',
    'confirm-remove': 'Remove "{name}" from Lilka?',
    'resume': 'Once your Lilka is connected, "{name}" opens again.',
    'on-lilka': 'On Lilka',
    'err-bad_address': "That isn't a Lilka address. Enter lilka.local or an IP like 192.168.1.58.",
    'err-popup_blocked': 'The browser blocked the window. Allow popups for this site.',
    'err-no_answer': 'Lilka didn\'t answer. Check the address, WiFi, and that Web is on in Lilka\'s settings.',
    'err-no_answer-local': 'Lilka didn\'t answer. For a local catalog turn on Settings → Services → Web → Developer mode on Lilka.',
    'err-closed': 'The bridge window was closed',
    'update': 'Update to {version}',
    'update-all': 'Update all ({count})',
    'updating': 'Updating {name}…',
    'open-bridge': 'Open Lilka window',
    'blocked-hint': "The browser didn't let the page open the window. Click the button above to open it.",
  },
};

const DEVICE_KEYS = {up: '↑', down: '↓', left: '←', right: '→', a: 'A', c: 'C', d: 'D'};

// Same rules as the API's compareVersions: 1.10 > 1.9 > 1.9-beta. Null when either isn't a dotted version
function compareDeviceVersions(a, b) {
  const parse = (v) => {
    const m = /^v?(\d+(?:\.\d+)*)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/i.exec(String(v || ''));
    return m ? {n: m[1].split('.').map(Number), pre: m[2] ? m[2].split('.') : null} : null;
  };
  const x = parse(a);
  const y = parse(b);
  if (!x || !y) return null;
  for (let i = 0; i < Math.max(x.n.length, y.n.length); i++) {
    const d = (x.n[i] || 0) - (y.n[i] || 0);
    if (d) return Math.sign(d);
  }
  if (!x.pre || !y.pre) return !x.pre && !y.pre ? 0 : x.pre ? -1 : 1;
  for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
    const p = x.pre[i];
    const q = y.pre[i];
    if (p === undefined) return -1;
    if (q === undefined) return 1;
    const pn = /^\d+$/.test(p);
    const qn = /^\d+$/.test(q);
    if (pn && qn && Number(p) !== Number(q)) return Math.sign(Number(p) - Number(q));
    if (pn !== qn) return pn ? -1 : 1;
    if (p !== q) return p < q ? -1 : 1;
  }
  return 0;
}

// Newer catalog version for an item installed on Lilka (GET /apps), '' if none or unknown.
// item is its entry in listing.json
function availableDeviceUpdate(app, item) {
  if (!item || !item.version) return '';
  if (app.version) {
    const c = compareDeviceVersions(item.version, app.version);
    return (c === null ? item.version !== app.version : c > 0) ? item.version : '';
  }
  // Installed before Lilka recorded versions: newer if the catalog changed after the install.
  // The margin covers the SD card clock being in local time
  const updated = Date.parse(String(item.updated || '').replace(' ', 'T') + 'Z') / 1000;
  return app.installed_at && updated > app.installed_at + 6 * 3600 ? item.version : '';
}

// Talks to Lilka's /bridge page in a popup
class LilkaBridgeClient {
  constructor(host) {
    this.host = host;
    this.origin = 'http://' + host;
    this.win = null;
    this.device = null;
    this.paired = false;
    this.pending = new Map();
    this.nextId = 1;
    this.handlers = {};
    this.onMessage = this.onMessage.bind(this);
    window.addEventListener('message', this.onMessage);
  }

  on(type, fn) {
    this.handlers[type] = fn;
  }

  emit(type, data) {
    if (this.handlers[type]) this.handlers[type](data);
  }

  bridgeUrl() {
    return this.origin + '/bridge';
  }

  // Must be called from a click, browsers block popups otherwise.
  // If the popup is blocked anyway, onBlocked() is called and the bridge can still be opened
  // with a link to bridgeUrl() targeting the "lilka-bridge" window: we pick it up when it says ready
  open(onBlocked) {
    this.win = window.open(this.bridgeUrl(), 'lilka-bridge', 'popup,width=460,height=680');
    if (!this.win && onBlocked) onBlocked();
    return new Promise((resolve, reject) => {
      this.waiter = {resolve, reject};
      // The bridge says lilka:ready once loaded; asking again covers a missed message
      this.connectTimer = setInterval(() => this.post({type: 'lilka:connect'}), 700);
      // Opening by link needs the user to click, give them time
      this.connectTimeout = setTimeout(() => {
        this.stopConnecting();
        if (this.waiter) this.waiter.reject(new Error('no_answer'));
        this.waiter = null;
      }, this.win ? 15000 : 90000);
      // Notice when the user closes the bridge window
      this.closedTimer = setInterval(() => {
        if (this.win && this.win.closed) {
          clearInterval(this.closedTimer);
          this.stopConnecting();
          this.device = null;
          this.emit('closed');
        }
      }, 1000);
    });
  }

  stopConnecting() {
    clearInterval(this.connectTimer);
    clearTimeout(this.connectTimeout);
  }

  post(msg) {
    // Only to Lilka's exact origin
    if (this.win && !this.win.closed) this.win.postMessage(msg, this.origin);
  }

  onMessage(ev) {
    if (ev.origin !== this.origin) return;
    const msg = ev.data;
    if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;
    // Bridge opened by link: adopt the window that says ready from Lilka's exact origin
    if (!this.win && this.waiter && msg.type === 'lilka:ready' && ev.source) this.win = ev.source;
    if (ev.source !== this.win) return;
    switch (msg.type) {
      case 'lilka:ready':
        this.post({type: 'lilka:connect'});
        break;
      case 'lilka:hello':
        this.stopConnecting();
        this.device = msg.device;
        this.paired = !!msg.paired;
        if (this.waiter) this.waiter.resolve(msg);
        this.waiter = null;
        this.emit('change');
        break;
      case 'lilka:res': {
        const done = this.pending.get(msg.id);
        if (done) {
          this.pending.delete(msg.id);
          done({status: msg.status, ok: msg.status >= 200 && msg.status < 300, data: msg.data});
        }
        break;
      }
      case 'lilka:pair-combo':
        this.emit('combo', msg);
        break;
      case 'lilka:paired':
        this.paired = true;
        this.emit('paired');
        break;
      case 'lilka:pair-failed':
        this.emit('pair-failed', String(msg.reason || ''));
        break;
      case 'lilka:unpaired':
        this.paired = false;
        this.emit('change');
        break;
    }
  }

  connected() {
    return !!(this.win && !this.win.closed && this.device);
  }

  request(method, path, body) {
    if (!this.connected()) return Promise.resolve({status: 0, ok: false, data: {error: {code: 'not_connected'}}});
    const id = this.nextId++;
    this.post({type: 'lilka:req', id, method, path: '/api/v1' + path, body});
    return new Promise((resolve) => {
      this.pending.set(id, resolve);
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          resolve({status: 0, ok: false, data: {error: {code: 'timeout'}}});
        }
      }, 30000);
    });
  }

  // Lilka shows the combo through lilka:pair-combo; the token stays in the bridge
  pair(client) {
    this.post({type: 'lilka:pair', client});
  }

  unpair() {
    this.post({type: 'lilka:unpair'});
  }

  async waitJob(id, onProgress) {
    for (;;) {
      const res = await this.request('GET', '/jobs/' + id);
      if (!res.ok) return {state: 'failed', message: 'job lost'};
      if (onProgress) onProgress(res.data);
      if (res.data.state === 'done' || res.data.state === 'failed') return res.data;
      await new Promise(r => setTimeout(r, 700));
    }
  }

  close() {
    if (this.win && !this.win.closed) this.win.close();
    this.device = null;
    this.paired = false;
  }
}

// Header button, the "My Lilka" panel and the buttons in an item window
class LilkaDeviceUI {
  constructor(repo) {
    this.repo = repo;
    this.client = null;
    this.state = 'idle'; // idle | connecting | connected
    this.error = '';
    this.combo = null;
    this.installed = new Map(); // "<kind>/<id>" -> app from GET /apps
    this.host = this.loadHost();

    this.mountHeader();
    // A QR code on Lilka opens the catalog with #lilka=<ip>
    const fromHash = this.hostFromHash();
    if (fromHash) {
      this.setHost(fromHash);
      history.replaceState(null, '', location.pathname + location.search);
      this.togglePanel(true);
    }
  }

  t(key, vars = {}) {
    const lang = DEVICE_STRINGS[this.repo.currentLang] ? this.repo.currentLang : 'en';
    let s = DEVICE_STRINGS[lang][key] || DEVICE_STRINGS.en[key] || key;
    for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
    return s;
  }

  static validHost(host) {
    return /^[a-zA-Z0-9.-]{1,253}(:\d{1,5})?$/.test(host);
  }

  hostFromHash() {
    const m = location.hash.match(/(?:^#|&)lilka=([^&]+)/);
    if (!m) return '';
    const host = decodeURIComponent(m[1]);
    return LilkaDeviceUI.validHost(host) ? host : '';
  }

  loadHost() {
    try {
      const host = localStorage.getItem('lilka-device-host');
      if (host && LilkaDeviceUI.validHost(host)) return host;
    } catch (e) {
      // Private mode
    }
    return 'lilka.local';
  }

  setHost(host) {
    this.host = host;
    try {
      localStorage.setItem('lilka-device-host', host);
    } catch (e) {
      // Private mode
    }
  }

  el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'onclick') node.addEventListener('click', attrs[k]);
      else if (k === 'class') node.className = attrs[k];
      else if (attrs[k] !== false && attrs[k] !== null) node.setAttribute(k, attrs[k]);
    }
    for (const c of children) if (c !== null && c !== undefined && c !== false) node.append(c);
    return node;
  }

  comboElement(combo) {
    return this.el('div', {class: 'lilka-combo'}, ...combo.map(k => this.el('span', {class: 'lilka-key'}, DEVICE_KEYS[k] || k)));
  }

  //==========================================================================
  // Header and panel
  //==========================================================================

  mountHeader() {
    const actions = document.querySelector('.header-actions');
    if (!actions) return;
    this.button = this.el('button', {class: 'lilka-device-btn', type: 'button', 'aria-expanded': 'false'});
    this.button.addEventListener('click', () => this.togglePanel());
    actions.insertBefore(this.button, actions.querySelector('.lang-switcher'));

    this.panel = this.el('div', {class: 'lilka-panel', hidden: ''});
    document.querySelector('.site-header').append(this.panel);
    this.render();

    // Esc hides the panel. An open item window is on top, so Esc closes that first (script.js)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || this.panel.hidden) return;
      if (document.getElementById('modal')?.style.display === 'block') return;
      const focused = this.panel.contains(document.activeElement);
      this.togglePanel(false);
      if (focused) this.button.focus();
    });
  }

  togglePanel(open) {
    const show = open === undefined ? this.panel.hidden : open;
    this.panel.hidden = !show;
    this.button.setAttribute('aria-expanded', String(show));
    if (show) this.render();
    // Closing the panel drops the item window waiting to be reopened
    else this.resume = null;
  }

  render() {
    if (!this.button) return;
    const ready = this.client && this.client.connected() && this.client.paired;
    this.button.replaceChildren(
        this.el('span', {class: 'lilka-dot' + (ready ? ' on' : this.client && this.client.connected() ? ' half' : '')}),
        ready && this.client.device ? this.client.device.name : this.t('button'));

    const body = [this.el('h3', {}, this.t('title'))];
    const connected = this.client && this.client.connected();

    if (!connected) {
      // A rejected address stays in the field so it can be corrected
      const value = this.hostDraft === undefined ? this.host : this.hostDraft;
      const input = this.el('input', {type: 'text', value, spellcheck: 'false', autocomplete: 'off', 'aria-label': this.t('address')});
      const connect = this.el('button', {class: 'lilka-btn primary', type: 'button'}, this.t('connect'));
      connect.disabled = this.state === 'connecting';
      connect.addEventListener('click', () => this.connect(input.value.trim()));
      input.addEventListener('keydown', (e) => e.key === 'Enter' && connect.click());
      body.push(
          this.el('label', {class: 'lilka-field'}, this.el('span', {}, this.t('address')), input),
          this.el('p', {class: 'lilka-hint'}, this.t('address-hint')),
          this.el('div', {class: 'lilka-row'}, connect));
      if (this.state === 'connecting' && this.blocked) {
        // A link click always opens a window; the bridge then reports in by itself
        body.push(
            this.el('div', {class: 'lilka-row'},
                this.el('a', {class: 'lilka-btn primary', href: this.client.bridgeUrl(), target: 'lilka-bridge'}, this.t('open-bridge'))),
            this.el('p', {class: 'lilka-hint'}, this.t('blocked-hint')));
      } else {
        body.push(this.el('p', {class: 'lilka-hint'}, this.state === 'connecting' ? this.t('connecting') : this.t('popup-note')));
      }
    } else {
      const d = this.client.device;
      body.push(this.el('p', {class: 'lilka-device'}, this.el('b', {}, d.name), ' · ', d.model, ' · ', d.keira, ' · ', this.host));
      if (!this.client.paired) {
        body.push(this.el('p', {}, this.t('not-paired')));
        if (this.combo) {
          body.push(this.el('p', {}, this.t('pair-step')), this.comboElement(this.combo));
        } else {
          const pair = this.el('button', {class: 'lilka-btn primary', type: 'button'}, this.t('pair'));
          pair.addEventListener('click', () => this.pair());
          body.push(this.el('div', {class: 'lilka-row'}, pair));
        }
      } else {
        body.push(this.el('h4', {}, this.t('installed')));
        const list = this.el('ul', {class: 'lilka-list'});
        if (!this.installed.size) list.append(this.el('li', {class: 'lilka-hint'}, this.t('nothing-installed')));
        const updates = this.updates || new Map();
        if (updates.size) {
          const all = this.el('button', {class: 'lilka-btn primary', type: 'button'}, '⬆ ' + this.t('update-all', {count: updates.size}));
          all.addEventListener('click', () => this.updateAll());
          body.push(this.el('div', {class: 'lilka-row'}, all));
        }
        if (this.status) body.push(this.el('p', {class: 'lilka-hint'}, this.status));
        for (const app of this.installed.values()) {
          const actions = this.el('span', {class: 'lilka-actions'});
          const newer = updates.get(app.kind + '/' + app.id);
          if (newer) {
            const up = this.el('button', {class: 'lilka-btn primary', type: 'button', title: this.t('update', {version: newer})}, '⬆ ' + newer);
            up.addEventListener('click', () => this.install(app.kind, app.id, () => {}));
            actions.append(up);
          }
          if (app.kind === 'apps') actions.append(this.actionButton(this.t('run'), () => this.run(app.kind, app.id)));
          if (app.kind === 'wallpapers') {
            actions.append(this.actionButton(this.t('wallpaper'), () => this.wallpaper(app.kind, app.id)));
          }
          actions.append(this.actionButton('✕', () => this.remove(app.kind, app.id, app.name), this.t('remove')));
          list.append(this.el('li', {}, this.el('span', {class: 'lilka-name'}, app.name || app.id), actions));
        }
        body.push(list);
      }
      const footer = this.el('div', {class: 'lilka-row'});
      if (this.client.paired) footer.append(this.actionButton(this.t('unpair'), () => this.unpair()));
      footer.append(this.actionButton(this.t('disconnect'), () => this.disconnect()));
      body.push(footer);
    }
    if (this.resume) {
      const {manifest, path} = this.resume;
      body.push(this.el('p', {class: 'lilka-hint'}, this.t('resume', {name: this.repo.localized(manifest, 'name') || path})));
    }
    if (this.error) body.push(this.el('p', {class: 'lilka-error'}, this.error));
    this.panel.replaceChildren(...body);
  }

  actionButton(label, fn, title) {
    const b = this.el('button', {class: 'lilka-btn', type: 'button', title: title || false}, label);
    b.addEventListener('click', fn);
    return b;
  }

  //==========================================================================
  // Device actions
  //==========================================================================

  async connect(typed) {
    // A pasted URL works too: http://192.168.1.58/bridge → 192.168.1.58
    const host = typed.replace(/^[a-z]+:\/\//i, '').replace(/\/.*$/, '');
    if (!LilkaDeviceUI.validHost(host)) {
      this.hostDraft = typed;
      this.error = this.t('err-bad_address');
      this.render();
      return;
    }
    this.hostDraft = undefined;
    this.setHost(host);
    if (this.client) this.client.close();
    this.client = new LilkaBridgeClient(host);
    this.client.on('change', () => this.afterChange());
    this.client.on('combo', (msg) => {
      this.combo = msg.combo;
      this.render();
    });
    this.client.on('paired', () => {
      this.combo = null;
      this.afterChange();
    });
    this.client.on('pair-failed', (reason) => {
      this.combo = null;
      this.error = this.t('pair-failed', {reason});
      this.render();
    });
    this.client.on('closed', () => {
      this.state = 'idle';
      this.error = this.t('err-closed');
      this.installed.clear();
      this.render();
      this.refreshModal();
    });

    this.state = 'connecting';
    this.blocked = false;
    this.error = '';
    this.render();
    try {
      await this.client.open(() => {
        this.blocked = true;
        this.render();
      });
      this.state = 'connected';
    } catch (e) {
      this.state = 'idle';
      const local = location.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
      this.error = this.t('err-' + e.message + (e.message === 'no_answer' && local ? '-local' : ''));
      this.client.close();
    }
    this.render();
  }

  async afterChange() {
    if (this.client && this.client.paired) await this.loadInstalled();
    else this.installed.clear();
    this.render();
    this.refreshModal();
    // Back to the item window that sent the user here to connect
    if (this.resume && this.ready()) {
      const {type, path, manifest} = this.resume;
      this.togglePanel(false);
      this.repo.showModal(manifest, path, type);
      if (this.repo.currentType === type) this.repo.updateURL(type, null, path);
    }
  }

  async loadInstalled() {
    const res = await this.client.request('GET', '/apps');
    this.installed.clear();
    this.updates = new Map();
    if (!res.ok) return;
    for (const app of res.data.apps) this.installed.set(app.kind + '/' + app.id, app);
    // listing.json is already loaded for the list on the page, or fetched once
    for (const kind of ['apps', 'wallpapers']) {
      const listing = (await this.repo.loadListing(kind)) || [];
      for (const app of res.data.apps) {
        if (app.kind !== kind) continue;
        const version = availableDeviceUpdate(app, listing.find((i) => i.path === app.id));
        if (version) this.updates.set(kind + '/' + app.id, version);
      }
    }
  }

  async updateAll() {
    const keys = [...this.updates.keys()];
    for (const key of keys) {
      const app = this.installed.get(key);
      this.error = '';
      this.status = this.t('updating', {name: app.name || app.id});
      this.render();
      await this.install(app.kind, app.id, (text, bad) => {
        if (bad) this.error = text;
      });
      if (this.error) break;
    }
    this.status = '';
    this.render();
  }

  pair() {
    this.error = '';
    this.client.pair();
  }

  unpair() {
    this.client.unpair();
  }

  disconnect() {
    this.client.close();
    this.state = 'idle';
    this.installed.clear();
    this.render();
    this.refreshModal();
  }

  ready() {
    return !!(this.client && this.client.connected() && this.client.paired);
  }

  errorOf(res, job) {
    if (job) return job.message || job.state;
    const e = res && res.data && res.data.error;
    return e ? (e.message || e.code) : 'HTTP ' + (res ? res.status : 0);
  }

  async install(kind, id, status) {
    status(this.t('installing', {progress: ''}));
    const res = await this.client.request('POST', '/apps/install', {kind, id});
    if (!res.ok) return status(this.t('failed', {reason: this.errorOf(res)}), true);
    const job = await this.client.waitJob(res.data.job, (j) => {
      status(this.t('installing', {progress: j.progress >= 0 ? j.progress + '%' : ''}));
    });
    if (job.state !== 'done') return status(this.t('failed', {reason: this.errorOf(null, job)}), true);
    await this.loadInstalled();
    status(this.t('done'));
    this.render();
    this.refreshModal();
  }

  async run(kind, id, status = () => {}) {
    status(this.t('running'));
    const res = await this.client.request('POST', '/apps/' + kind + '/' + encodeURIComponent(id) + '/run');
    if (!res.ok) return status(this.t('failed', {reason: this.errorOf(res)}), true);
    const job = await this.client.waitJob(res.data.job);
    job.state === 'done' ? status(this.t('started')) : status(this.t('failed', {reason: this.errorOf(null, job)}), true);
  }

  async wallpaper(kind, id, status = () => {}) {
    const res = await this.client.request('POST', '/wallpaper', {kind, id});
    res.ok ? status(this.t('done')) : status(this.t('failed', {reason: this.errorOf(res)}), true);
  }

  async remove(kind, id, name, status = () => {}) {
    if (!confirm(this.t('confirm-remove', {name: name || id}))) return;
    const res = await this.client.request('DELETE', '/apps/' + kind + '/' + encodeURIComponent(id));
    if (!res.ok) return status(this.t('failed', {reason: this.errorOf(res)}), true);
    await this.loadInstalled();
    this.render();
    this.refreshModal();
  }

  //==========================================================================
  // Item window
  //==========================================================================

  // Called by showModal: adds the Lilka buttons for apps and wallpapers
  mountItem(modalBody, type, path, manifest) {
    if (type !== 'apps' && type !== 'wallpapers') return;
    this.modalItem = {modalBody, type, path, manifest};
    const box = this.el('div', {class: 'lilka-item'});
    const header = modalBody.querySelector('.modal-header');
    if (header) header.after(box);
    else modalBody.prepend(box);
    this.renderItem(box);
  }

  refreshModal() {
    if (!this.modalItem) return;
    const box = this.modalItem.modalBody.querySelector('.lilka-item');
    if (box) this.renderItem(box);
  }

  renderItem(box) {
    const {type, path, manifest} = this.modalItem;
    const line = this.el('span', {class: 'lilka-status'});
    const status = (text, bad) => {
      line.textContent = text;
      line.classList.toggle('bad', !!bad);
    };
    const children = [this.el('span', {class: 'lilka-item-label'}, '📟 ', this.t('on-lilka'))];

    if (!this.ready()) {
      // The panel is in the header, under the item window: close the window and
      // reopen it once this browser is paired with a Lilka (afterChange)
      children.push(this.actionButton(this.t('install'), () => {
        const item = this.modalItem;
        this.repo.closeModal();
        this.togglePanel(true);
        this.resume = item;
        this.render();
        window.scrollTo({top: 0, behavior: 'smooth'});
      }));
    } else {
      const installed = this.installed.get(type + '/' + path);
      if (!installed) {
        const b = this.el('button', {class: 'lilka-btn primary', type: 'button'}, '⬇ ' + this.t('install'));
        b.addEventListener('click', () => this.install(type, path, status));
        children.push(b);
      } else {
        const newer = (this.updates || new Map()).get(type + '/' + path);
        if (newer) {
          const up = this.el('button', {class: 'lilka-btn primary', type: 'button'}, '⬆ ' + this.t('update', {version: newer}));
          up.addEventListener('click', () => this.install(type, path, status));
          children.push(up);
        }
        if (type === 'apps') {
          const run = this.el('button', {class: 'lilka-btn' + (newer ? '' : ' primary'), type: 'button'}, '▶ ' + this.t('run'));
          run.addEventListener('click', () => this.run(type, path, status));
          children.push(run);
        }
        if (type === 'wallpapers') {
          children.push(this.actionButton('🖼 ' + this.t('wallpaper'), () => this.wallpaper(type, path, status)));
        }
        if (!newer) children.push(this.actionButton('↻ ' + this.t('reinstall'), () => this.install(type, path, status)));
        children.push(this.actionButton('✕ ' + this.t('remove'), () => this.remove(type, path, manifest.name, status)));
      }
    }
    children.push(line);
    box.replaceChildren(...children);
  }
}
