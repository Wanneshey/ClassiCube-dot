ClassiCube Dot: remember the Z800 join

This ZIP is a patch, not a complete site. Overlay index.html and join.js at
the root of the folder you already deploy to the renderer-test branch of
classicube-dot, then redeploy the whole folder as usual. Keep controls.js,
ClassiCube files, and all textures and other existing assets in that folder.

Use https://renderer-test.classicube-dot.pages.dev/ after deploying. The
remembered join belongs to that browser profile and exact host, not to the
version-specific preview domain. Use the existing tab in the Dot browser,
tick Remember the join on this browser, enter the current server join key,
and click Join Z800. This is the game server's mppass, not the ClassiCube
account password. Enter it only in that tab.

After a page reload or reopening the tab, Rejoin Z800 with saved key is
available on the same origin. It uses the original, fixed Z800 destination.
It does not join automatically just because the page loads. Forget saved
join removes it; use that before leaving a shared browser. If the key changes,
forget it and save the current one. Clearing site data also removes it.

The credential is stored as site data in this browser (localStorage), not
encrypted by this app or synced into other profiles. Scripts served by this
same origin can access it. Only enable it on the controlled Dot profile for
this game account and keep untrusted scripts off the renderer origin. No
credential is included in this archive, sent to Pages, or put in a schedule.
