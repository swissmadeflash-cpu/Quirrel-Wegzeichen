'use strict';
// Optional cinematics. Put intro.mp4 and extro.mp4 next to index.html in dist/.
// Called synchronously by the New Game / final chest user interaction so sound can play.
let cinematicActive = null;
function playOptionalCinematic(filename, finished) {
 const stage = document.getElementById('cinematic');
 const video = document.getElementById('cinematic-video');
 const skip = document.getElementById('cinematic-skip');
 if (!stage || !video || !skip) { finished(); return; }
 if (cinematicActive) cinematicActive.finish();
 const priorOverlay = typeof overlay !== 'undefined' ? overlay : null;
 let closed = false, timer = null, everPlayed = false;
 const cleanups = [];
 const on = (element, event, callback) => {
   element.addEventListener(event, callback);
   cleanups.push(() => element.removeEventListener(event, callback));
 };
 const session = {finish};
 cinematicActive = session;
 function armTimeout() {
   clearTimeout(timer);
   // Local missing files fail quickly; this also handles stalled media connections.
   timer = setTimeout(finish, everPlayed ? 18000 : 9000);
 }
 function finish() {
   if (closed) return;
   closed = true;
   clearTimeout(timer);
   cleanups.forEach(fn => fn());
   skip.onclick = null;
   try { video.pause(); video.removeAttribute('src'); video.load(); } catch (_) {}
   stage.hidden = true;
   if (typeof overlay !== 'undefined' && overlay === 'cinematic') overlay = priorOverlay;
   if (typeof master !== 'undefined' && master?.gain && typeof prefs !== 'undefined') master.gain.value = prefs.volume;
   if (cinematicActive === session) cinematicActive = null;
   finished();
 }
 // Capture keys before game.js interprets Space, Escape, and Enter.
 on(window, 'keydown', onKeysCapture);
 function onKeysCapture(e){
   if (closed) return;
   e.preventDefault();
   e.stopImmediatePropagation?.();
   if (['Escape', 'Space', 'Enter'].includes(e.code)) finish();
 }
 on(video, 'ended', finish);
 on(video, 'error', finish);
 on(video, 'playing', () => { everPlayed = true; armTimeout(); });
 on(video, 'timeupdate', armTimeout);
 on(video, 'stalled', armTimeout);
 skip.onclick = finish;
 stage.hidden = false;
 // Freeze gameplay while a cutscene plays (game update respects overlay).
 if (typeof overlay !== 'undefined') overlay = 'cinematic';
 if (typeof master !== 'undefined' && master?.gain) master.gain.value = 0;
 video.volume = (typeof prefs !== 'undefined' ? prefs.volume : 1);
 video.src = filename;
 armTimeout();
 try {
   const promise = video.play();
   if (promise && typeof promise.catch === 'function') promise.catch(finish);
 } catch (_) { finish(); }
}
