'use strict';
// Water belongs to the pool interior, not the bank touched by a single foot.
function inWater(p){const q=room?.water;return !!(q&&p.x+p.w/2>q.x&&p.x+p.w/2<q.x+q.w&&p.y+p.h>q.y+8&&p.y<q.bottom);}
function blockPoolBanks(p,oldX){const q=room.water;if(!q||p.y+p.h<=GROUND+4)return;const oldCentre=oldX+p.w/2;if(oldCentre>=q.x&&oldCentre<=q.x+q.w){p.x=Math.max(q.x,Math.min(q.x+q.w-p.w,p.x));}}

// Cache small, scaled props: repeated filtering of the full atlas caused slow pools.
const propTiles=new Map();
propSprite=function(name,x,bottom,w,h){if(!worldProps.complete||!worldProps.naturalWidth)return false;const key=name+':'+Math.round(w)+':'+Math.round(h);let tile=propTiles.get(key);if(!tile){tile=document.createElement('canvas');tile.width=Math.ceil(w);tile.height=Math.ceil(h);tile.getContext('2d').drawImage(worldProps,...propCrops[name],0,0,tile.width,tile.height);propTiles.set(key,tile);}ctx.drawImage(tile,x-w/2,bottom-h,w,h);return true;};
const lifePlatform=drawPlatform;
drawPlatform=function(q){if(room.water&&q.y===room.water.bottom)return;if(state.room===14&&q.y===490)return lifePlatform(q);const h=q.h>35?64:Math.max(38,Math.min(65,q.w*.27));if(!propSprite('rock',q.x+q.w/2,q.y+h-5,q.w+14,h))lifePlatform(q);};
const lifeObject=drawObject;
drawObject=function(o){if(!['shard','expShard'].includes(o.type))return lifeObject(o);const t=player?.animTime||clock;ctx.save();ctx.translate(o.x,o.y-23+Math.sin(t*2)*3);ctx.rotate(-.12);glow(0,0,32,'#cadfd326');const g=ctx.createLinearGradient(-12,-20,12,20);g.addColorStop(0,'#f6f1d8');g.addColorStop(.5,'#b9c4b9');g.addColorStop(1,'#667b7d');ctx.fillStyle=g;ctx.strokeStyle='#33494f';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-13,-17);ctx.quadraticCurveTo(-7,-12,-2,-16);ctx.lineTo(4,-23);ctx.quadraticCurveTo(10,-18,14,-14);ctx.lineTo(10,7);ctx.lineTo(4,11);ctx.lineTo(1,19);ctx.quadraticCurveTo(-13,9,-13,-17);ctx.fill();ctx.stroke();ellipse(-5,-3,3,6,'#10252a');ellipse(6,-4,2.5,5,'#14282e');line(3,-20,0,-11,'#f4f4dc',.8);line(0,-11,3,-7,'#465a60',.8);line(-10,-12,-10,1,'#f4f4dc',.7);ctx.restore();};

const landQuirrel=drawQuirrel;
drawQuirrel=function(x,y,scale=1,face=1){const p=player;if(!started||!p?.swimming||p.attack>0||!loaded('quirrel-run'))return landQuirrel(x,y,scale,face);const t=p.animTime||clock,stroke=Math.sin(t*6);ctx.save();ctx.translate(x,y+35);ctx.scale(scale*face,scale);ctx.rotate(.82+stroke*.07+(keys[prefs.keys.down]?.25:0));ctx.translate(0,36);spriteStrips(art['quirrel-run'],runRects[Math.floor(t*7)%8],.25,2.2,t);ctx.restore();ctx.save();ctx.strokeStyle='#c3e2de55';ctx.lineWidth=1;for(let i=0;i<3;i++){const phase=(t*.6+i*.31)%1;ctx.beginPath();ctx.arc(x-face*(24+phase*23),y+25-phase*24,1.5+phase*2,0,Math.PI*2);ctx.stroke();}ctx.restore();};

function drawLivingFish(name,r,x,y,w,h,face){const b=room.boss,t=b.swimTime||0,leaping=b.phase==='leap',landed=b.phase==='landed';if(!leaping&&!landed){y+=h-68;x+=(w-125)/2;w=125;h=68;}let angle=leaping?Math.max(-.55,Math.min(.65,b.vy/850))*(face===1?1:-1):landed?Math.sin(t*13)*.07:Math.sin(t*3)*.035;ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(angle);ctx.scale(1+Math.sin(t*(landed?10:3))*.025,1+Math.sin(t*3+1)*.025);ctx.translate(-w/2,-h/2);atlasSprite(name,r,0,0,w,h,face,0,0);
 // Tail and fins sweep around their attachment points, separate from the torso.
 ctx.save();ctx.translate(w/2,h);ctx.scale(face===1?-1:1,1);ctx.beginPath();[[0,95],[620,95],[620,400],[525,435],[525,724],[0,724]].forEach(([px,py],i)=>ctx[i?'lineTo':'moveTo'](-w/2+(px-r[0])/r[2]*w,-h+(py-r[1])/r[3]*h));ctx.closePath();ctx.clip();const tailX=w*.2,tailY=-h*.5;ctx.translate(tailX,tailY);ctx.rotate(Math.sin(t*(leaping?13:7))*.16);ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(w*.29,-h*.32);ctx.lineTo(w*.27,h*.22);ctx.closePath();ctx.clip();ctx.drawImage(art[name],...r,-w/2-tailX,-h-tailY,w,h);ctx.restore();ctx.restore();
 if(['rest','spit','return'].includes(b.phase)){ctx.save();ctx.strokeStyle='#badedb66';for(let i=0;i<4;i++){const phase=(t*.45+i*.24)%1;ctx.beginPath();ctx.arc(b.x+b.w/2+Math.sin(i*4)*25,b.y+35-phase*60,2+phase*2,0,Math.PI*2);ctx.stroke();}ctx.restore();}
}
