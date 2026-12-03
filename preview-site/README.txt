ClassiCube 1.4.0, Canvas 2D build with keyboard controls
Deploy only as a separate protected HTTPS preview.
The Join Z800 button sends a user-entered join key for Wanneshey2 to wss://classic-ws.wanneshey.com/ using the standard ClassiCube protocol. No key is bundled, logged, saved to storage or put in a URL. See https://www.classicube.net/api/docs/server for obtaining the server-specific mppass while signed in.
Single-player is also available. See LICENSE.txt and renderer.patch for upstream license and renderer change.

KEYBOARD BUILDING PREVIEW
Keyboard mode is the default. Use arrow keys to aim in fixed 8-degree steps,
or hold Shift for 2-degree steps. WASD still moves; J places, K picks, L removes
the block at the crosshair. Each J/K/L press acts once. The buttons provide the
same actions. Chat and menus retain their normal keys. Capture mouse switches
to the original mouse controls; use keyboard to switch back.
Upload this ZIP as a separate protected Cloudflare Pages preview deployment.
Do not reload the existing multiplayer browser tab.

WIDESCREEN AND PLACEMENT READOUT
Widescreen is the default: the actual render is 800 × 360 (20:9), scaled to
fit the page. Widescreen / Compact view switches to 640 × 400 and back
without reloading. The existing in-game Field of view option still works.
The readout above the game shows the block and face at the crosshair, and the
neighboring cell J will attempt to place into. World rules, server permissions
and player collision still apply. It pauses in menus and while the world loads.
