'use strict';
// Small regular enemies inflict one mask; big enemies and bosses retain higher damage.
// Boss arenas have no benches, while non-boss rest points and existing checkpoints survive.
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..','dist');
const context=new Proxy({}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{});},set(t,k,v){t[k]=v;return true;}});
function el(){return {style:{setProperty(){}},setAttribute(){},className:'',innerHTML:'',textContent:'',append(){},focus(){},querySelector(){return el()},getContext(){return context}};}
const els={},store={};const box={Image:function(){this.complete=false;this.naturalWidth=0},console,Math,JSON,Set,document:{getElementById:k=>els[k]||(els[k]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},requestAnimationFrame(){},setInterval(){}};
vm.createContext(box);
for(const filename of ['game.js','visuals.js','animation.js','journey.js','wastes.js','title-scene.js','lanterns.js','dash-hit.js','world-polish.js','water-life.js','scroll-swim.js','scene-polish.js','cinematics.js'])vm.runInContext(fs.readFileSync(path.join(root,filename),'utf8'),box);
const run=s=>vm.runInContext(s,box);
run('state=fresh();started=true;overlay=null;expFields();prefs.combat="abenteuer";keys={};');
// Caves – ordinary beetle.
run('loadRoom(2);state.health=5;player.inv=0;player.x=room.enemies[0].x;player.y=room.enemies[0].y;update(.001)');
assert.equal(run('state.health'),4,'Cave beetle should deal one mask');
// Original journey – small worms.
run('loadRoom(7);state.health=5;player.inv=0;player.x=room.enemies[0].x;player.y=room.enemies[0].y;update(.001)');
assert.equal(run('state.health'),4,'Small sandworm should deal one mask');
// New journey types: position an enemy on the player so collision is deterministic.
for(const [type,expected] of [[1,4],[2,4],[4,4],[7,4],[3,3],[5,3],[6,3],[8,3],[9,3],[10,3]]){
 run(`loadRoom(16);state.health=5;player.inv=0;player.x=640;player.y=GROUND-60;var creature=enemy(${type},640,GROUND);creature.x=640;creature.y=GROUND-creature.h;creature.homeY=creature.y;creature.homeX=640;creature.timer=99;creature.phase='idle';creature.angry=${type===7};updateEnemy(creature,.000001);`);
 assert.equal(run('state.health'),expected,`Enemy type ${type} caused incorrect damage`);
}
for(const n of [4,8,18,21,26,28,30]){
 run(`loadRoom(${n})`);
 assert.equal(run('room.objects.filter(o=>o.type==="bench").length'),0,`Boss room ${n} contains a bench`);
}
for(const n of [0,5,7,13,14,16,17,23]){
 run(`loadRoom(${n})`);
 assert(run('room.objects.some(o=>o.type==="bench")'),`Non-boss rest area ${n} lost its bench`);
}
// Defeating a boss still records a checkpoint as it did before.
run('loadRoom(26);state.wastes.checkpoint=24;room.boss.phase="tired";room.boss.hp=1;player.x=room.boss.x-50;player.y=room.boss.y;player.face=1;player.attackDir="side";resolveAttack()');
assert.equal(run('state.wastes.checkpoint'),26,'Boss victory checkpoint unexpectedly changed');
console.log('PASS: tiny creatures deal 1 damage; big creatures deal 2; all boss arenas have no benches; other benches and checkpoint logic preserved.');
