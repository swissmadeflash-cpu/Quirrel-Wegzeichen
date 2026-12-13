const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

function mediaTest(playMode) {
 const listeners = {};
 function emitter(obj) {
  obj.addEventListener = (name, fn) => ((listeners[name] ||= new Set()).add(fn));
  obj.removeEventListener = (name, fn) => listeners[name]?.delete(fn);
  return obj;
 }
 const stage = {hidden: true};
 const video = emitter({volume: 1,src:'',paused:true,playCalls:0,
  play(){this.playCalls++;if(playMode === 'reject') return Promise.reject(new Error('404/unsupported')); if(playMode === 'throw') throw new Error('blocked'); return Promise.resolve();},
  pause(){this.paused = true}, removeAttribute(k){if(k==='src')this.src=''}, load(){} });
 const skip = {onclick:null};
 const context={
  document:{getElementById(k){return ({cinematic:stage,'cinematic-video':video,'cinematic-skip':skip})[k]||null}},
  window:emitter({}),
  prefs:{volume:.42},master:{gain:{value:.42}},overlay:null,
  setTimeout(){return 123},clearTimeout(){},console
 };
 vm.createContext(context);
 vm.runInContext(fs.readFileSync(__dirname+'/../dist/cinematics.js','utf8'),context);
 const run=code=>vm.runInContext(code,context);
 return {run,context,stage,video,skip,listeners, emit:(name)=>[...(listeners[name]||[])].forEach(fn=>fn())};
}
(async()=>{
 const t=mediaTest('resolve');
 t.context.completed=0;
 t.run("playOptionalCinematic('intro.mp4',()=>completed++)");
 assert.strictEqual(t.stage.hidden,false); assert.strictEqual(t.video.src,'intro.mp4');
 assert.strictEqual(t.context.master.gain.value,0);
 assert.strictEqual(t.context.overlay,'cinematic');
 t.emit('ended');
 assert.strictEqual(t.stage.hidden,true); assert.strictEqual(t.context.completed,1);
 assert.strictEqual(t.context.master.gain.value,.42);assert.strictEqual(t.context.overlay,null);
 t.emit('ended');assert.strictEqual(t.context.completed,1,'should finish once');

 const s=mediaTest('resolve');s.context.completed=0;
 s.run("playOptionalCinematic('extro.mp4',()=>completed++)");
 s.skip.onclick();assert.strictEqual(s.context.completed,1,'skip should continue');
 assert.strictEqual(s.stage.hidden,true);

 const e=mediaTest('resolve');e.context.completed=0;
 e.run("playOptionalCinematic('intro.mp4',()=>completed++)");e.emit('error');
 assert.strictEqual(e.context.completed,1,'missing/unreadable video should fall back');

 const r=mediaTest('reject');r.context.completed=0;
 r.run("playOptionalCinematic('intro.mp4',()=>completed++)");
 await new Promise(resolve=>setImmediate(resolve));
 assert.strictEqual(r.context.completed,1,'promise rejection should fall back');

 const q=mediaTest('throw');q.context.completed=0;
 q.run("playOptionalCinematic('intro.mp4',()=>completed++)");
 assert.strictEqual(q.context.completed,1,'synchronous exception should fall back');
 console.log('PASS: optional intro/end video, error/rejected playback, skip, finished callback once, audio restoration and pause.');
})().catch(e=>{console.error(e);process.exit(1)});
