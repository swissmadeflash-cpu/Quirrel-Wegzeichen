const vm=require('vm'),fs=require('fs'),assert=require('assert');
const context=new Proxy({}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{})},set(t,k,v){t[k]=v;return true}});
function el(){return {style:{setProperty(){}},setAttribute(){},className:'',innerHTML:'',textContent:'',append(){},focus(){},querySelector(){return el()},getContext(){return context}}}
const els={};const store={};const box={Image:function(){this.complete=false},console,Math,JSON,Set,document:{getElementById:s=>els[s]||(els[s]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},requestAnimationFrame(){},setInterval(){},SpeechSynthesisUtterance:function(){}};
vm.createContext(box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/game.js','utf8'),box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/visuals.js','utf8'),box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/animation.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/journey.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/wastes.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/title-scene.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/lanterns.js','utf8'),box);
function run(s){return vm.runInContext(s,box)}
vm.runInContext(fs.readFileSync(__dirname+'/../dist/dash-hit.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/world-polish.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/water-life.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/scroll-swim.js','utf8'),box);
run('started=true;state=fresh();expFields();prefs.combat="ruhig";overlay=null;loadRoom(24);room.enemies=[];player.x=110;state.health=3');
assert.equal(run('prefs.keys.heal'),'KeyS');assert.equal(run('prefs.keys.tool'),'KeyE');assert.equal(run('prefs.keys.roll'),'KeyR');
run('keys.KeyS=true;state.energy=29;for(let i=0;i<90;i++)update(1/60)');assert.equal(run('state.health'),3);assert.equal(run('state.energy'),29);
run('state.energy=30;for(let i=0;i<65;i++)update(1/60)');assert.equal(run('state.health'),4);assert.equal(run('state.energy'),0);
run('state.energy=60;keys.KeyS=false;update(.01);keys.KeyS=true;for(let i=0;i<20;i++)update(1/60);keys.KeyS=false;update(.01)');assert.equal(run('state.health'),4);assert.equal(run('state.energy'),60);
run('state.health=state.maxHealth;keys.KeyS=true;for(let i=0;i<90;i++)update(1/60)');assert.equal(run('state.energy'),60);
run('keys={};loadRoom(24);state.energy=0;player.x=room.enemies[0].x-35;player.y=room.enemies[0].y;player.face=1;player.attackDir="side";resolveAttack()');assert.equal(run('state.energy'),10);
run('room.enemies[0].hp=1;resolveAttack()');assert.equal(run('state.energy'),20);run('resolveAttack()');assert.equal(run('state.energy'),20);
for(const n of [2,10,24]){
 run(`keys={};loadRoom(${n});room.enemies=[{x:240,y:GROUND-60,w:44,h:60,hp:3,hit:0,kind:'custom',type:1,id:'test'}];room.boss=null;player.x=190;player.y=GROUND-60;player.face=1;player.attackDir='side';state.energy=0;resolveAttack()`);
 assert.equal(run('state.energy'),10,`energy on damaging hit in room ${n}`);
}
run('loadRoom(24);room.enemies=[];room.boss=boss("robot",400,GROUND-90,124,90,4);room.boss.phase="wire";player.x=330;player.y=GROUND-60;player.face=1;player.attackDir="side";state.energy=0;resolveAttack()');
assert.equal(run('state.energy'),10,'exposed boss hit restores energy');
run('room.boss.phase="rest";resolveAttack()');assert.equal(run('state.energy'),10,'armored boss hit gives no energy');
run('state.energy=95;gainEnergy()');assert.equal(run('state.energy'),100);
for(const n of [10,20,21,25]){run(`loadRoom(${n});room.enemies=[];room.boss=null;player.x=room.water.x+room.water.w-20;player.y=room.water.bottom-player.h;keys={ArrowRight:true,Space:true};for(let i=0;i<100;i++)update(1/60)`);assert(run('player.y+player.h<=GROUND+1'),'must leave pool '+n);}
console.log('PASS: S healing costs 30%, cancellation/full health safe, successful hits +10% even before defeat, misses give none, cap 100%, pool exits accessible.');
for(const n of [10,20,21,25])for(const right of [false,true]){
 run(`loadRoom(${n});room.enemies=[];room.boss=null;player.x=room.water.x+room.water.w/2;player.y=room.water.bottom-player.h;keys={${right?'ArrowRight':'ArrowLeft'}:true,ArrowDown:true};for(let i=0;i<240;i++)update(1/60)`);
 assert(run('player.x>=room.water.x&&player.x+player.w<=room.water.x+room.water.w'),'pool side wall '+n);
 assert(run('player.y+player.h<=room.water.bottom+1'),'pool floor '+n);
 run('player.x=100;player.y=GROUND-player.h;keys={ArrowRight:true};update(1/60)');assert.equal(run('player.vx'),260);assert.equal(run('player.swimming'),false);
}
for(const [kind,amount] of [['fish',1],['robot',2],['jumper',2],['scorpion',2]]){
 run(`loadRoom(21);prefs.combat='normal';state.health=5;room.boss=boss('${kind}',400,GROUND-80,124,80,6);player.x=420;player.y=GROUND-60;player.inv=0;room.boss.phase='landed';room.boss.t=5;bossStep(room.boss,.01)`);assert.equal(run('state.health'),5-amount,kind);
}
run('loadRoom(24);state.health=5;player.inv=0;damage(2);damage(2)');assert.equal(run('state.health'),3);
for(const phase of ['slam','throw']){
 run(`loadRoom(24);prefs.combat='normal';state.health=5;room.boss=boss('robot',400,GROUND-90,124,90,6);room.boss.phase='${phase}';room.boss.t=.3;room.boss.dir=-1;player.inv=0;player.y=GROUND-60;player.x=335;if('${phase}'==='throw')room.boss.club={x:350,y:GROUND-31,vx:0,vy:0,t:0,returning:false};bossStep(room.boss,.01)`);
 assert.equal(run('state.health'),3,`robot ${phase} deals 2 masks`);
}
run('loadRoom(24);prefs.combat="normal";state.health=5;room.enemies=[];room.boss=null;player.x=330;player.y=GROUND-60;player.inv=0;room.shots=[{x:347,y:GROUND-30,vx:0,vy:0,kind:"wave",life:1,r:7}];update(.01)');
assert.equal(run('state.health'),3,'club-boss ground shockwave deals 2 masks');
run('loadRoom(19)');assert(run('room.objects.find(o=>o.type==="passage").x<player.x'));
console.log('PASS: both banks and floor in all pools; full land speed; boss damage exceptions; invulnerability; entrance behind spawn.');
for(const n of [2,24]){
 run(`loadRoom(${n});prefs.combat='normal';room.enemies=[];room.boss=null;keys={};overlay=null;player.face=1;player.x=600;player.y=GROUND-60;player.onGround=true;player.swimming=false;keydown({target:{tagName:'BODY'},code:'KeyR',repeat:false,preventDefault(){}})`);
 assert(run('player.roll>0'),`roll activates in room ${n}`);
 assert(run('player.inv>=.35'),`roll grants dodge invulnerability in room ${n}`);
 run('update(.05)');assert(run('player.x<600'),`roll moves against facing in room ${n}`);
 run('player.roll=0;player.onGround=true;keydown({target:{tagName:"BODY"},code:"KeyR",repeat:false,preventDefault(){}})');
 assert.equal(run('player.roll'),0,`roll cooldown in room ${n}`);
}
console.log('PASS: R backward roll in both movement engines, dodge window and cooldown.');
run('loadRoom(20);room.enemies=[];room.boss=null;overlay=null;keys={ArrowRight:true};player.x=100;last=0;const realRender=render;render=()=>{};for(let i=1;i<=20;i++)loop(i*50);render=realRender');
assert(Math.abs(run('player.x')-360)<.1,'20 FPS must still move 260 pixels per second');
console.log('PASS: movement keeps real-time speed at 20 FPS.');
