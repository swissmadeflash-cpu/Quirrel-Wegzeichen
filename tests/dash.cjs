const vm=require('vm'),fs=require('fs'),assert=require('assert');
const context=new Proxy({}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{})},set(t,k,v){t[k]=v;return true}});
function el(){return {style:{},className:'',innerHTML:'',textContent:'',append(){},focus(){},querySelector(){return el()},getContext(){return context}}}
const els={};const store={};const box={Image:function(){this.complete=false},console,Math,JSON,Set,document:{getElementById:s=>els[s]||(els[s]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},requestAnimationFrame(){},setInterval(){},SpeechSynthesisUtterance:function(){}};
vm.createContext(box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/game.js','utf8'),box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/visuals.js','utf8'),box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/animation.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/journey.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/wastes.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/title-scene.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/lanterns.js','utf8'),box);
function run(s){return vm.runInContext(s,box)}
vm.runInContext(fs.readFileSync(__dirname+'/../dist/water-life.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/dash-hit.js','utf8'),box);
run('started=true;state=fresh();expFields();prefs.combat="ruhig";overlay=null;loadRoom(24);player.x=650;player.face=1;state.energy=100;abilityTime=0');
run('useAbility();for(let i=0;i<16;i++)update(1/60)');
assert.equal(run('room.enemies[0].hp'),2);assert(run('player.x>800'));
run('loadRoom(24);player.x=650;player.face=1;player.dash=.23;for(let i=0;i<16;i++)update(1/60)');assert.equal(run('room.enemies[0].hp'),3);
for(const phase of ['rest','wire']){run(`loadRoom(28);room.boss.phase='${phase}';room.boss.t=10;player.x=760;player.face=1;state.energy=100;abilityTime=0;useAbility();for(let i=0;i<16;i++)update(1/60)`);assert.equal(run('room.boss.hp'),phase==='wire'?7:8);}
run('loadRoom(24);state.energy=0;abilityTime=0;useAbility()');assert.equal(run('player.dash'),0);
run('loadRoom(24);state.energy=100;abilityTime=0;useAbility();overlay="pause";const at=player.x;update(.1);if(player.x!==at)throw Error("paused dash moved")');
console.log('PASS: E moves forward and hits once; W does no damage; boss armor respected; energy and pause respected.');
