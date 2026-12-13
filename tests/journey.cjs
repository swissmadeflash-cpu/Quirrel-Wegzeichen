const vm=require('vm'),fs=require('fs'),assert=require('assert');
const context=new Proxy({}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{})},set(t,k,v){t[k]=v;return true}});
function el(){return {style:{setProperty(){}},setAttribute(){},className:'',innerHTML:'',textContent:'',append(){},focus(){},querySelector(){return el()},getContext(){return context}}}
const els={};const store={};const box={Image:function(){this.complete=false},console,Math,JSON,Set,document:{getElementById:s=>els[s]||(els[s]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},requestAnimationFrame(){},setInterval(){},SpeechSynthesisUtterance:function(){}};
vm.createContext(box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/game.js','utf8'),box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/visuals.js','utf8'),box);vm.runInContext(fs.readFileSync(__dirname+'/../dist/animation.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/journey.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/wastes.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/title-scene.js','utf8'),box);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/lanterns.js','utf8'),box);
for(const mod of ['dash-hit.js','world-polish.js','water-life.js','scroll-swim.js','scene-polish.js'])vm.runInContext(fs.readFileSync(__dirname+'/../dist/'+mod,'utf8'),box);
function run(s){return vm.runInContext(s,box)}
run(`started=true;state=fresh();overlay=null;loadRoom(0);`);
function interact(type,id){run(`player.x=room.objects.find(o=>o.type===${JSON.stringify(type)}${id?`&&o.id===${JSON.stringify(id)}`:''}).x-17;player.y=room.objects.find(o=>o.type===${JSON.stringify(type)}${id?`&&o.id===${JSON.stringify(id)}`:''}).y-player.h;interact();overlay=null;`)}
interact('lamp','above');assert(!run('state.solved[0]'));interact('lamp','near');assert(run('state.solved[0]'));
run('loadRoom(1)');interact('paper');assert(run('state.solved[1]&&state.inventory.includes("Cornifers Kartenstück")'));
run('loadRoom(2)');interact('stone');interact('basket');assert(!run('state.solved[2]'));interact('mushroom');interact('basket');assert(run('state.solved[2]'));
run('loadRoom(3)');interact('bell','right');interact('lever');assert(!run('state.solved[3]'));interact('bell','left');interact('bell','right');interact('lever');assert(run('state.solved[3]'));
run('loadRoom(4);player.x=room.boss.x-60;player.y=GROUND-60;player.face=1;attack()');assert.equal(run('room.boss.hp'),4);
run('room.boss.phase="tired";for(let i=0;i<4;i++){player.attackCD=0;attack();update(.13)}');assert(run('state.guardian&&state.solved[4]'));
run('loadRoom(5)');interact('chest');assert(!run('state.won'));interact('cornifer');interact('chest');assert(run('state.won&&state.solved.slice(0,6).every(Boolean)'));
run('overlay=null;loadRoom(0);keys[prefs.keys.jump]=true;player.jumpBuffer=.13;update(.016)');assert(run('player.vy<0'));
run('keys={};for(let i=0;i<240;i++)update(1/60)');assert(run('player.onGround&&player.y+player.h===GROUND'));
run('prefs.combat="ruhig";damage()');assert.equal(run('state.health'),5);
run('prefs.combat="abenteuer";player.inv=0;damage()');assert.equal(run('state.health'),4);
for(let n=0;n<6;n++)run(`loadRoom(${n});render()`);
assert(JSON.parse(store['quirrel-wegzeichen-v1']).state.won);
console.log('PASS: six-room progression, wrong choices, word selection, bell order, boss vulnerability, chest/key, jump/landing, combat settings, save, all room render paths.');
run('overlay=null;loadRoom(0);player.vx=260;player.onGround=true');
assert.equal(new Set(Array.from({length:8},(_,i)=>run(`player.runTime=${(i+.1)/14};animationPose(player).frame`))).size,8);
run('player.vx=0;player.onGround=false;player.vy=-300');assert.equal(run('animationPose(player).frame'),1);
run('player.vy=0');assert.equal(run('animationPose(player).frame'),2);
run('player.vy=300');assert.equal(run('animationPose(player).frame'),3);
run('overlay="pause";player.animTime=2;update(.1)');assert.equal(run('player.animTime'),2);
run('overlay=null;state=fresh();loadRoom(4);room.boss.phase="tired";room.boss.t=3;player.x=room.boss.x-60;player.face=1;attack()');assert.equal(run('room.boss.hp'),4);run('update(.13)');assert.equal(run('room.boss.hp'),3);
console.log('PASS: eight run frames, jump phases, paused animation clock, delayed strike during active animation.');

run('state=fresh();journeyFields();overlay=null;loadRoom(6)');
interact('windlamp','above');assert(!run('state.solved[6]'));interact('windlamp','near');assert(run('state.solved[6]'));
run('loadRoom(7)');interact('boon');assert(!run('state.solved[7]'));
run('room.enemies.forEach(e=>e.hp=0)');interact('boon');assert(run('state.journey.boon&&state.solved[7]'));
run('loadRoom(8);player.x=room.boss.x-50;player.y=room.boss.y+30;player.face=1;player.attackDir="side";resolveAttack()');assert.equal(run('room.boss.hp'),5);
run('room.boss.phase="tired";room.boss.t=5;for(let i=0;i<5;i++){player.attackCD=0;attack();update(.13)}');assert(run('state.journey.hornet&&state.solved[8]'));
run('overlay=null;loadRoom(9);player.x=773;player.y=415;player.attackDir="side";resolveAttack()');assert(!run('state.solved[9]'));run('player.attackDir="up";resolveAttack()');assert(run('state.solved[9]'));
run('loadRoom(10);player.x=600;player.y=605;keys[prefs.keys.down]=true;update(.016)');assert(run('player.swimming&&player.vy>0'));run('keys={};keys[prefs.keys.up]=true;update(.016)');assert(run('player.vy<0'));
run('keys={};player.x=748;player.y=600;interact();player.x=988;player.y=544;interact();overlay=null');assert(!run('state.solved[10]'));
run('player.x=548;player.y=600;interact();player.x=988;player.y=544;interact()');assert(run('state.solved[10]'));
run('loadRoom(11)');interact('sporelamp','left');interact('journeylever');assert(!run('state.solved[11]'));interact('sporelamp','right');interact('journeylever');assert(run('state.solved[11]'));
run('loadRoom(12);player.x=630;player.y=450;player.onGround=false;player.attackDir="down";resolveAttack()');assert(run('player.vy===-670'));
run('prefs.combat="abenteuer";state.health=5;player.x=600;player.y=544;player.vy=0;player.inv=0;update(.016)');assert(run('state.health===4&&player.x===330'));
interact('seal');assert(run('state.solved[12]'));
run('loadRoom(13)');interact('journeychest');assert(!run('state.journey.complete'));interact('cornifer');interact('journeychest');assert(run('state.journey.complete'));
for(const n of [6,7,9]){run(`loadRoom(${n})`);interact('shard');}assert(run('state.maxHealth===6&&state.health===6&&state.maskPieces===0'));
run('loadRoom(6)');assert(!run('room.objects.some(o=>o.type==="shard")'));
for(let n=0;n<14;n++)run(`overlay=null;loadRoom(${n});render()`);
run('state.health=5;state.energy=30;keys={[prefs.keys.heal]:true};for(let i=0;i<75;i++)update(1/60)');assert(run('state.health===6'));
run('keys={};overlay="pause";const frozen=player.y;update(.1);if(player.y!==frozen)throw Error("pause");');
console.log('PASS: new journey gates, Boon rescue, Hornet timed strike, directional bell, swimming/diving, similar-word puzzle, plural puzzle, pogo, lava, final key, permanent mask upgrades, all 14 render paths, healing and pause.');
run('overlay=null;loadRoom(0);player.x=80;player.y=544;player.swimming=false');
const grounded=run('groundShadow()');run('player.y=390');const airborne=run('groundShadow()');assert.equal(grounded.y,airborne.y);assert(airborne.rx<grounded.rx&&airborne.alpha<grounded.alpha);
run('player.x=300;player.y=330');assert.equal(run('groundShadow().y'),462);
run('loadRoom(10);player.x=600;player.swimming=true');assert.equal(run('groundShadow()'),null);
console.log('PASS: world-space shadow remains on floor, fades with altitude, lands on platform, hidden in water.');
run('loadRoom(12);player.onGround=false;player.attackDir="down"');
for(const [t,f] of [[.36,0],[.25,1],[.15,2],[.04,3]]){run(`player.attack=${t}`);assert.equal(run('animationPose(player).kind'),'pogo');assert.equal(run('animationPose(player).frame'),f);}
run('player.attackDir="side";player.attack=.25');assert.equal(run('animationPose(player).kind'),'action');
console.log('PASS: four dedicated downward pogo frames; side attack remains separate.');
run('overlay=null;loadRoom(0);player.x=80;keys={};player.jumpBuffer=.13;player.attack=0;');
const initialY=run('player.y');let peak=initialY;for(let i=0;i<240;i++){run('update(1/240)');peak=Math.min(peak,run('player.y'));}
const expected=620*620/(2*1550)*1.3;assert(Math.abs(initialY-peak-expected)<3);
console.log('PASS: increased full-jump apex matches +30% height within integration tolerance.');

run('state=fresh();expFields();overlay=null;prefs.combat="ruhig";keys={};loadRoom(14)');
run('player.x=543;player.y=430;interact();overlay=null');assert(!run('gateOpen()'));
run('player.x=368;player.y=GROUND-60;interact();overlay=null');assert(run('gateOpen()'));
run('player.x=1240;update(.016)');assert.equal(run('state.room'),15);
interact('passage');assert.equal(run('state.room'),19);interact('passage');assert.equal(run('state.room'),15);
run('loadRoom(20);player.x=693;player.y=605;interact();overlay=null');interact('expBasin');assert(!run('gateOpen()'));
run('player.x=513;player.y=605;interact();overlay=null');interact('expBasin');assert(run('gateOpen()'));
run('loadRoom(22)');interact('expLever','rootHigh');assert(!run('gateOpen()'));interact('expLever','rootLow');assert(!run('gateOpen()'));interact('expLever','rootHigh');assert(run('gateOpen()'));
run('loadRoom(25)');interact('valve','valveL');interact('expLever');assert(!run('gateOpen()'));interact('valve','valveR');interact('expLever');assert(run('gateOpen()'));
run('loadRoom(32)');interact('passage','forgeDoor');assert.equal(run('state.room'),32);interact('expLever','ashRoute');interact('passage','forgeDoor');assert.equal(run('state.room'),27);
run('loadRoom(27)');interact('expBell','left');interact('expLever');assert(!run('gateOpen()'));interact('expBell','right');interact('expBell','left');interact('expLever');assert(run('gateOpen()'));
run('loadRoom(17)');assert(!run('gateOpen()'));
run('loadRoom(21);player.x=300');let landed=false;
for(let i=0;i<600;i++){run('bossStep(room.boss,1/60)');if(run('room.boss.phase==="landed"')){landed=true;break;}}
assert(landed,'Fish must land when lured to shore');
run('player.x=room.boss.x-50;player.y=room.boss.y;player.face=1;player.attackDir="side";resolveAttack()');assert.equal(run('room.boss.hp'),5);
run('loadRoom(30);player.x=300');let tired=false;
for(let i=0;i<400;i++){run('bossStep(room.boss,1/60)');if(run('room.boss.phase==="tired"')){tired=true;break;}}assert(tired);
run('loadRoom(26);player.x=200');for(let i=0;i<150;i++)run('bossStep(room.boss,1/60)');assert.equal(run('room.shots.length'),3);
run('loadRoom(28);player.x=300');const phases=new Set();let outbound=false,returning=false,caught=false;
for(let i=0;i<600;i++){run('bossStep(room.boss,1/60)');phases.add(run('room.boss.phase'));outbound ||= run('!!room.boss.club&&!room.boss.club.returning');returning ||= run('!!room.boss.club?.returning');if(returning&&run('!room.boss.club&&room.boss.phase==="wire"')){caught=true;break;}}
assert(phases.has('slam')&&phases.has('throw')&&outbound&&returning&&caught,'Robot alternates slam and returning throw');
for(const n of [21,26,28,30]){run(`loadRoom(${n});room.boss.phase=${JSON.stringify(n===21?'landed':n===28?'wire':'tired')};player.x=room.boss.x-40;player.y=room.boss.y+40;player.face=1;player.attackDir='side';for(let i=0;i<8&&room.boss;i++)resolveAttack()`);assert.equal(run('room.boss'),null);run(`loadRoom(${n})`);assert.equal(run('room.boss'),null);}
run('loadRoom(17)');assert(run('gateOpen()'));
run('loadRoom(25);prefs.combat="abenteuer";state.health=5;player.inv=0;player.x=room.enemies[0].x;player.y=room.enemies[0].y;updateEnemy(room.enemies[0],.016)');assert.equal(run('state.health'),5);assert(!run('room.enemies[0].angry'));
run('player.x=room.enemies[0].x-40;player.y=room.enemies[0].y;player.face=1;resolveAttack()');assert(run('room.enemies[0].angry'));
run('state.wastes.checkpoint=14;state.health=1;player.inv=0;player.x=500;player.y=600;player.heat=1.31;update(.016)');assert.equal(run('state.room'),14);assert.equal(run('state.health'),run('state.maxHealth'));
for(let n=14;n<33;n++)run(`prefs.combat='ruhig';overlay=null;loadRoom(${n});for(let i=0;i<180;i++)update(1/60);render();map();overlay=null;`);
run('loadRoom(17);player.x=1240;overlay=null;update(.016)');
assert.equal(run('state.room'),18,'The four boss signs must lead into the accessible Hornet encounter');
assert.equal(run('room.boss.kind'),'hornet');
assert(!run('room.objects.some(o=>o.type==="finalMap"||o.type==="expHornet")'),'Ending cannot be skipped before combat');
run('prefs.combat="ruhig";player.x=360;room.boss.t=.01');
const encounterPhases=new Set();
for(let i=0;i<400;i++){run('bossStep(room.boss,1/60)');encounterPhases.add(run('room.boss.phase'));if(run('room.boss.phase==="tired"'))break;}
assert(encounterPhases.has('wind')&&encounterPhases.has('jump')&&encounterPhases.has('lunge')&&encounterPhases.has('tired'),'Hornet must jump, lunge and become vulnerable');
run('player.x=room.boss.x-65;player.y=room.boss.y+30;player.face=1;player.attackDir="side";for(let i=0;i<5;i++)resolveAttack()');
assert(!run('room.boss'));
assert(run('state.wastes.flags.hornetDefeated'));
assert.equal(run('state.wastes.bosses.length'),4,'Hornet is the final duel, not a fifth boss sign');
assert(!run('state.wastes.flags.complete'));
interact('expHornet');interact('finalMap');
assert(run('state.wastes.flags.complete'),'The ending now requires battle, conversation and chest');
run('loadRoom(18)');assert.equal(run('room.boss'),null,'Hornet must remain defeated on re-entry');
// Existing v26 saves with an old conversation/ending must still receive their first real Hornet fight.
run('state.wastes.flags={hornet:true,complete:true};loadRoom(18)');assert.equal(run('room.boss.kind'),'hornet');
console.log('PASS: accessible Hornet fight after four bosses, combat phases, no shortcut ending, persistent victory and legacy save migration.');
console.log('PASS: cave routes, new word/order gates, four boss vulnerability cycles, returning club, permanent boss defeat, passive crawler, hot-water death recovery, 16 new room update/render paths, ending.');
