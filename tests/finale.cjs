'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context=new Proxy({},{get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{});},set(t,k,v){t[k]=v;return true;}});
const elements={};
function element(){return {style:{setProperty(){}},className:'',innerHTML:'',textContent:'',children:[],append(v){this.children.push(v)},focus(){},setAttribute(){},addEventListener(){},getContext(){return context},querySelector(){return this.buttons||this}}}
const storage={};
const runtime={Image:function(){this.complete=false},console,Math,JSON,Set,
 document:{getElementById:(id)=>elements[id]||(elements[id]=element()),createElement:()=>element(),addEventListener(){},hidden:false},
 window:{addEventListener(){}},localStorage:{getItem:key=>storage[key]||null,setItem:(key,val)=>{storage[key]=val}},requestAnimationFrame(){},setInterval(){}};
vm.createContext(runtime);
for(const name of ['game.js','visuals.js','animation.js','journey.js','wastes.js'])vm.runInContext(fs.readFileSync(__dirname+'/../dist/'+name,'utf8'),runtime);
const run=s=>vm.runInContext(s,runtime);
// Simulate the real completed boss state and its final room/chest.
run(`started=true;state=fresh();expFields();state.wastes.bosses=['fish','jumper','scorpion','robot'];state.wastes.flags.hornetDefeated=true;state.wastes.flags.hornet=true;state.geo=349;overlay=null;loadRoom(18);`);
assert.strictEqual(run('room.boss'),null);
assert(run("room.objects.some(o=>o.type==='finalMap')"));
run(`var videoCalls=[];var finishVideo;playOptionalCinematic=(name,fn)=>{videoCalls.push(name);finishVideo=fn};`);
run(`player.x=993;player.y=GROUND-player.h;interact();`);
assert.strictEqual(run('state.wastes.flags.complete'),true,'completion is persistent before extro');
assert.deepStrictEqual(Array.from(run('videoCalls')),['extro.mp4']);
assert.notStrictEqual(run('overlay'),'finale','the credits must wait for the movie');
run('finishVideo()');
assert.strictEqual(run('overlay'),'finale','the credits appear after extro');
assert(elements.overlay.innerHTML.includes('Du hast gewonnen!'));
assert(elements.overlay.innerHTML.includes('Danke fürs Spielen'));
const buttons=elements.overlay.children;
assert(buttons.some(b=>b.textContent==='Zurück zu den Höhlen'),'return-to-caves button is present');
assert.strictEqual(run('state.wastes.flags.complete'),true);
run('returnToFinalCavern()');
assert.strictEqual(run('overlay'),null);
assert.strictEqual(run('state.room'),18);
assert.strictEqual(run('player.x'),330);
assert.strictEqual(run('room.boss'),null);
assert(run("room.objects.some(o=>o.type==='expHornet')&&room.objects.some(o=>o.type==='cornifer')&&room.objects.some(o=>o.type==='finalMap')"));
assert.strictEqual(run('state.wastes.flags.complete'),true);
assert.strictEqual(JSON.parse(storage['quirrel-wegzeichen-v1']).state.wastes.flags.complete,true);
// The previously finished game may reopen its final chest without replaying the movie.
run('player.x=993;player.y=GROUND-player.h;interact()');
assert.strictEqual(run('overlay'),'finale');
assert.deepStrictEqual(Array.from(run('videoCalls')),['extro.mp4']);
run('returnToFinalCavern()');
// A missing movie module also leads straight to the credits.
run('delete playOptionalCinematic;state.wastes.flags.complete=false;player.x=993;player.y=GROUND-player.h;interact()');
assert.strictEqual(run('overlay'),'finale');
// Clean game re-entry preserves the completed flag on disk.
assert.strictEqual(JSON.parse(storage['quirrel-wegzeichen-v1']).state.wastes.flags.complete,true);
console.log('PASS: end credits after extro, post-victory free roaming, old saves, no repeated extro, missing-video fallback.');
