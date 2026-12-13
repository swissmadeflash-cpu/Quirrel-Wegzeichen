'use strict';
// Room re-entry must re-create regular enemies, but story bosses stay defeated.
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..','dist');
const context=new Proxy({}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{})},set(t,k,v){t[k]=v;return true}});
function el(){return {style:{setProperty(){}},setAttribute(){},className:'',innerHTML:'',textContent:'',append(){},focus(){},querySelector(){return el()},getContext(){return context}}}
const els={},store={};const box={Image:function(){this.complete=false;this.naturalWidth=0},console,Math,JSON,Set,document:{getElementById:s=>els[s]||(els[s]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},requestAnimationFrame(){},setInterval(){}};
vm.createContext(box);
for(const filename of ['game.js','visuals.js','animation.js','journey.js','wastes.js','title-scene.js','lanterns.js','dash-hit.js','world-polish.js','water-life.js','scroll-swim.js','scene-polish.js'])vm.runInContext(fs.readFileSync(path.join(root,filename),'utf8'),box);
const run=s=>vm.runInContext(s,box);
run('state=fresh();started=true;overlay=null;expFields();');
// Cave enemies: leave and come back.
run('loadRoom(1);room.enemies[0].hp=0;loadRoom(2);loadRoom(1)');
assert(run('room.enemies.length===1&&room.enemies[0].hp===2'));
// Wastes: old saved enemy death records must no longer suppress respawn.
run('state.wastes.dead=["16:4:580","16:9:1010"];loadRoom(16)');
assert(run('room.enemies.length===2&&room.enemies.every(e=>e.hp>0)'));
run('room.enemies[0].hp=0;room.enemies[1].hp=0;loadRoom(15);loadRoom(16)');
assert(run('room.enemies.length===2&&room.enemies.every(e=>e.hp>0)'));
// Enemy hit should award energy while alive; defeat gives no extra energy; revisit resets only enemy health.
run('loadRoom(24);player.x=room.enemies[0].x-50;player.y=room.enemies[0].y;player.attackDir="side";player.face=1;state.energy=0;resolveAttack()');
assert.equal(run('state.energy'),10);
run('const killed=room.enemies[0].id;room.enemies[0].hp=0;loadRoom(25);loadRoom(24)');
assert(run('room.enemies[0].hp===3'));
// Chapter 2 original worm quest: worms respawn but Boon's solved flag stays true.
run('state.journey.boon=true;state.solved[7]=true;loadRoom(7)');
assert(run('room.enemies.length===2&&room.enemies.every(e=>e.hp===2)&&state.solved[7]'));
// Story bosses remain defeated on room re-entry.
run('state.wastes.bosses.push("robot");loadRoom(28)');
assert.equal(run('room.boss'),null);
run('state.journey.hornet=true;loadRoom(8)');
assert.equal(run('room.boss'),null);
// Visual geometry preserves bridge collision positions and target interaction anchors.
run('loadRoom(1)');
assert(run('room.platforms.filter(q=>q.w===95&&q.y===530).length===2'));
assert(run('room.objects.some(o=>o.type==="nest"&&o.x===740)&&room.objects.some(o=>o.type==="paper"&&o.x===675)'));
assert(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('scene-polish.js?v=22'));
for(const name of ['cave-scroll.png','cave-map-piece.png'])assert(fs.existsSync(path.join(root,'assets',name)));
console.log('PASS: normal enemies respawn on return, saved kills ignored, Boon quest remains solved, story bosses stay defeated, art/collision anchors preserved.');
