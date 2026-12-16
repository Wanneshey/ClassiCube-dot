(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const panel = byId('join-controls');
  const field = byId('server-key');
  const message = byId('join-message');
  const status = byId('result');
  const remember = byId('remember-join');
  const rememberStatus = byId('remember-status');
  const savedControls = byId('saved-join-controls');
  const users = ['Wanneshey2', 'DotBuilder'];
  let user = users[0];
  const host = 'classic-ws.wanneshey.com';
  const slot = () => 'classicube-dot:join:v1:' + user + '@' + host + ':443';
  const keyLabel = panel.querySelector('label[for="server-key"] strong');
  const accountPicker = document.createElement('div');
  accountPicker.className = 'assist';
  accountPicker.setAttribute('role', 'group');
  accountPicker.setAttribute('aria-label', 'Z800 builder account');
  const accountButtons = new Map();
  const https = location.protocol === 'https:';
  const valid = value => typeof value === 'string' && /^[a-f0-9]{32}$/i.test(value);
  let storage = null;
  try { if (https) storage = window.localStorage; } catch {}
  const savedKey = () => {
    try {
      const value = storage?.getItem(slot());
      return valid(value) ? value : null;
    } catch { return null; }
  };
  const showSaved = () => {
    savedControls.hidden = !savedKey();
    if (keyLabel) keyLabel.textContent = user;
    for (const [name, button] of accountButtons) {
      button.setAttribute('aria-pressed', String(name === user));
      button.style.fontWeight = name === user ? '700' : '';
    }
  };
  const start = (args, label) => {
    if (panel.hidden) return;
    if (!https && args.length === 4) {
      message.textContent = 'Online mode requires this preview to be opened over HTTPS.';
      return;
    }
    field.value = '';
    panel.hidden = true;
    Module.arguments = args;
    status.textContent = label;
    const loader = document.createElement('script');
    loader.src = 'ClassiCube.js';
    loader.onerror = () => { status.textContent = 'Could not load ClassiCube. Reload the page to retry.'; };
    document.head.appendChild(loader);
  };
  const connect = (key, label = 'Connecting to Z800…') => start([user, key, host, '443'], label);
  const join = () => {
    if (panel.hidden) return;
    const key = field.value.trim();
    if (!valid(key)) {
      message.textContent = 'Enter the 32-character mppass for ' + user + ' on the Z800.';
      field.focus();
      return;
    }
    let label;
    if (remember.checked && storage) {
      try { storage.setItem(slot(), key); }
      catch { label = 'Connecting to Z800 without saving: this browser refused local storage.'; }
    }
    connect(key, label);
  };
  remember.disabled = !storage;
  rememberStatus.textContent = storage
    ? 'Only on this browser and this site. Use it on a browser you control.'
    : 'This browser cannot remember the join on this page.';
  for (const name of users) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => {
      if (panel.hidden || user === name) return;
      user = name;
      field.value = '';
      remember.checked = false;
      message.textContent = 'Use the Z800 join key for ' + user + '.';
      showSaved();
    });
    accountButtons.set(name, button);
    accountPicker.appendChild(button);
  }
  panel.prepend(accountPicker);
  showSaved();
  byId('join-online').addEventListener('click', join);
  field.addEventListener('keydown', event => { if (event.key === 'Enter') join(); });
  byId('join-saved').addEventListener('click', () => {
    if (panel.hidden) return;
    const key = savedKey();
    if (key) connect(key);
    else {
      showSaved();
      message.textContent = 'The saved join is no longer available.';
    }
  });
  byId('forget-join').addEventListener('click', () => {
    if (panel.hidden) return;
    try {
      storage?.removeItem(slot());
      showSaved();
      message.textContent = 'Saved join for ' + user + ' forgotten on this browser.';
    } catch { message.textContent = 'Could not remove the saved join from this browser.'; }
  });
  byId('join-local').addEventListener('click', () => start(['Dot'], 'Starting single-player…'));
})();
