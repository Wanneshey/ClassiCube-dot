(() => {
  'use strict';
  const canvas = document.getElementById('canvas');
  const mouse = document.getElementById('mouse-lock');
  const keyboard = document.getElementById('keyboard-mode');
  const status = document.getElementById('mouse-status');
  const assist = document.getElementById('assist');
  const layout = document.getElementById('view-layout');
  const hit = document.getElementById('target-hit');
  const place = document.getElementById('target-place');
  const result = document.getElementById('result');
  const faces = ['west (−X)', 'east (+X)', 'north (−Z)', 'south (+Z)', 'bottom (−Y)', 'top (+Y)'];
  let wide = true;
  function show(element, message) {
    if (element.textContent !== message) element.textContent = message;
  }
  Module.onBuildTarget = (state, x, y, z, face, px, py, pz, cell) => {
    const valid = state === 2;
    show(hit, valid ? 'Target (K/L): (' + [x,y,z].join(', ') + ') · ' + (faces[face] ?? 'face unknown') :
      state === 1 ? 'No block in reach' : 'Build targeting paused');
    show(place, valid ? 'Place (J): (' + [px,py,pz].join(', ') + ')' +
      (cell === 0 ? ' · outside map' : cell === 2 ? ' · occupied' : '') : '');
    place.classList.toggle('blocked', valid && cell !== 1);
  };
  // Called by ClassiCube on window resizes, including when leaving fullscreen.
  window.resizeGameCanvas = () => {
    if (!document.fullscreenElement) {
      const w = wide ? 800 : 640, h = wide ? 360 : 400;
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
    }
  };
  layout.addEventListener('click', () => {
    const next = !wide;
    if (!Module._WebControls_Resize(Number(next))) return;
    wide = next;
    canvas.dataset.layout = wide ? 'wide' : 'compact';
    layout.setAttribute('aria-pressed', String(wide));
    layout.textContent = wide ? 'Widescreen' : 'Compact view';
    focusGame();
  });
  const keys = new Map([
    ['ArrowLeft',0],['ArrowRight',1],['ArrowUp',2],['ArrowDown',3],
    ['KeyJ',4],['KeyK',5],['KeyL',6],
  ]);
  let mode = false;
  function refresh() {
    const locked = document.pointerLockElement === canvas;
    mouse.textContent = locked ? 'Release mouse' : 'Capture mouse';
    keyboard.setAttribute('aria-pressed', String(mode));
    assist.style.display = mode ? 'flex' : 'none';
    status.textContent = mode ? 'Keyboard mode · no mouse capture' :
      locked ? 'Mouse captured. Press Esc to release.' :
      'Mouse released. Capture it again or switch to keyboard.';
  }
  function focusGame() { canvas.focus({preventScroll:true}); }
  function select(enabled) {
    mode = enabled;
    Module._WebControls_SetKeyboardMode(Number(mode));
    refresh();
    focusGame();
  }
  function onDenied() {
    select(true);
    status.textContent = 'Mouse capture was blocked. Keyboard controls are on.';
  }
  document.addEventListener('pointerlockchange', refresh);
  document.addEventListener('pointerlockerror', () => { if (!mode) onDenied(); });
  mouse.addEventListener('click', () => {
    if (document.pointerLockElement === canvas) {
      select(true);
      return;
    }
    select(false);
    try {
      const result = canvas.requestPointerLock();
      if (result && typeof result.catch === 'function') result.catch(onDenied);
    } catch { onDenied(); }
  });
  keyboard.addEventListener('click', () => select(true));
  window.addEventListener('keydown', (event) => {
    if (!mode || document.activeElement !== canvas || event.isComposing ||
        event.altKey || event.ctrlKey || event.metaKey || !keys.has(event.code)) return;
    const consumed = Module._WebControls_Action(keys.get(event.code),
      Number(event.shiftKey), Number(event.repeat));
    if (!consumed) return; // Normal arrow keys and text editing in chat/menus.
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  assist.addEventListener('click', (event) => {
    const control = event.target.closest('button[data-action]');
    if (!mode || !control) return;
    focusGame();
    Module._WebControls_Action(Number(control.dataset.action), Number(event.shiftKey), 0);
  });
  const ready = setInterval(() => {
    if (!Module.ccSoftImage || typeof Module._WebControls_Action !== 'function') return;
    clearInterval(ready);
    keyboard.disabled = false;
    layout.disabled = false;
    mouse.disabled = typeof canvas.requestPointerLock !== 'function';
    select(true);
    setInterval(() => {
      if (document.hidden) return;
      Module._WebControls_UpdateTarget();
      const f = Module.ccSoftImage;
      if (f) show(result, 'Rendering at ' + f.width + ' × ' + f.height);
    }, 100);
  }, 100);
})();
