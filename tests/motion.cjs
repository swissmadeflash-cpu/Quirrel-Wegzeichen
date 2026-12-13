'use strict';
const vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('path');
const drawCalls=[],angles=[];
const ctx=new Proxy({globalAlpha:1,
 drawImage(...a){drawCalls.push({sx:a[1],sy:a[2],alpha:this.globalAlpha});},
 rotate(a){angles.push(a);},
 createLinearGradient(){return {addColorStop(){}}},createRadialGradient(){return {addColorStop(){}}},
 save(){},restore(){},}, {get(t,k){return k in t?t[k]:(()=>{});}});
function el(){return {style:{setProperty(){}},setAttribute(){},className:'',innerHTML:'',textContent:'',append(){},focus(){},querySelector(){return el()},getContext(){return ctx}}}
const els={},store={},sandbox={Image:function(){this.complete=true;this.naturalWidth=1774;this.naturalHeight=887},console,Math,JSON,Set,
 document:{getElementById:id=>els[id]||(els[id]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},requestAnimationFrame(){},setInterval(){},SpeechSynthesisUtterance:function(){}};
vm.createContext(sandbox);
for(const file of ['game.js','visuals.js','animation.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist',file),'utf8'),sandbox);
const run=src=>vm.runInContext(src,sandbox);
run('started=true;overlay=null;loadRoom(0);player.onGround=true;player.vx=0;player.animTime=0;');
run('drawQuirrel(player.x+17,player.y+2,1,player.face)');
assert.equal(run('player.visualMotion.pose.kind'),'idle');
assert(drawCalls.length>1,'idle sprite must actually be drawn');
// Run frame interpolation uses both neighboring frames briefly, without replacing the 8 unique poses.
drawCalls.length=0;
run('player.vx=260;player.runTime=(3+.12)/14;player.animTime=.05;drawQuirrel(player.x+17,player.y+2,1,player.face)');
assert.equal(run('animationPose(player).kind'),'run');
assert.equal(run('player.visualMotion.old.kind'),'idle');
run('player.animTime=.2;drawQuirrel(player.x+17,player.y+2,1,player.face)');
drawCalls.length=0;
run('player.runTime=(3+.12)/14;player.animTime=.21;drawQuirrel(player.x+17,player.y+2,1,player.face)');
assert(drawCalls.some(v=>v.sx===895)&&drawCalls.some(v=>v.sx===1337), 'running should blend adjacent atlas frames');
// Jump/landing and roll transitions use timed fades without touching collisions.
run('player.onGround=false;player.vy=-320;player.animTime=.24;drawQuirrel(player.x+17,player.y+2,1,player.face)');
assert.equal(run('player.visualMotion.old.kind'),'run');
const p=run('player');
const oldX=p.x,oldY=p.y;
angles.length=0;
run('player.onGround=true;player.roll=.17;player.animTime=.30;drawQuirrel(player.x+17,player.y+2,1,player.face)');
assert(angles.some(x=>Math.abs(x+Math.PI)<1e-8),'roll should rotate smoothly through half a turn');
assert.equal(p.x,oldX);assert.equal(p.y,oldY);
run('overlay="pause";player.animTime=.40;drawQuirrel(player.x+17,player.y+2,1,player.face)');
const frozen=run('player.visualMotion.time');
run('update(.1)');assert.equal(run('player.animTime'),.4);assert.equal(run('player.visualMotion.time'),frozen);
console.log('PASS: smooth run frames, action transitions, full backward tumble, pause freeze, unchanged collision coordinates.');
