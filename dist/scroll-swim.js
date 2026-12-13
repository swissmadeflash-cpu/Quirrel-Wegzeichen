'use strict';
// The pool geometry and tinted rocks never change. Only the surface ripples move.
const poolImages=new WeakMap(),paintPool=drawPool;
drawPool=function(q){
 let cached=poolImages.get(q);
 if(!cached){paintPool(q);if(!worldProps.complete||!loaded(q.hot?'belfry':'garden'))return;
  const x=Math.max(0,q.x-36),y=q.y-8,w=Math.min(W-x,q.w+72),h=Math.min(H-y,q.bottom-q.y+42);
  const tile=document.createElement('canvas');tile.width=w;tile.height=h;tile.getContext('2d').drawImage(canvas,x,y,w,h,0,0,w,h);cached={tile,x,y};poolImages.set(q,cached);
 }else ctx.drawImage(cached.tile,cached.x,cached.y);
 ctx.save();ctx.strokeStyle=q.hot?'#c6a17c55':'#badedb55';ctx.lineWidth=1;
 for(let i=0;i<q.w/44;i++){const x=q.x+10+i*44,y=q.y+3+Math.sin(clock*1.8+i)*1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+12,y+1.3,Math.min(x+27,q.x+q.w-8),y);ctx.stroke();}ctx.restore();
};

const beforeScrollObject=drawObject;
drawObject=function(o){if(o.type!=='note')return beforeScrollObject(o);
 const t=player?.animTime||clock;ctx.save();ctx.translate(o.x,o.y-29+Math.sin(t*2)*1.5);ctx.rotate(-.09);
 glow(0,0,39,'#d7eac32c');
 const paper=ctx.createLinearGradient(-19,0,19,0);paper.addColorStop(0,'#7e7053');paper.addColorStop(.18,'#c2b792');paper.addColorStop(.55,'#e2d8b7');paper.addColorStop(.88,'#b8aa83');paper.addColorStop(1,'#756247');
 ctx.fillStyle=paper;ctx.strokeStyle='#d7e2bb';ctx.lineWidth=.8;ctx.shadowColor='#d9edc1';ctx.shadowBlur=4;
 ctx.beginPath();ctx.moveTo(-18,-22);ctx.quadraticCurveTo(0,-18,18,-22);ctx.lineTo(17,0);ctx.lineTo(19,7);ctx.lineTo(17,22);ctx.quadraticCurveTo(0,19,-18,22);ctx.lineTo(-17,8);ctx.lineTo(-19,-3);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 for(const y of [-22,22]){const roll=ctx.createLinearGradient(0,y-5,0,y+5);roll.addColorStop(0,'#746247');roll.addColorStop(.35,'#e6d9b2');roll.addColorStop(.7,'#b4a47e');roll.addColorStop(1,'#61513e');ctx.fillStyle=roll;ctx.beginPath();ctx.roundRect(-22,y-5,44,10,4);ctx.fill();ctx.strokeStyle='#b6bc97';ctx.stroke();ellipse(-22,y,3,5,'#76664d','#c9c6a0');ellipse(22,y,3,5,'#8b7958','#c9c6a0');ellipse(22,y,1,2.5,'#443f31');}
 for(let i=0;i<4;i++)line(-10,-10+i*6,9-(i%2)*5,-10+i*6,'#68674f99',.9);
 ctx.strokeStyle='#85765066';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-14,-15);ctx.quadraticCurveTo(-9,-18,-7,-14);ctx.moveTo(13,15);ctx.quadraticCurveTo(8,19,5,15);ctx.stroke();ctx.restore();
};

// Use the forward-reaching torso, keeping the head upright and the wet cloak compact.
drawQuirrel=function(x,y,scale=1,face=1){const p=player;if(!started||!p?.swimming||p.attack>0||!loaded('quirrel'))return landQuirrel(x,y,scale,face);
 const t=p.animTime||clock,kick=Math.sin(t*7);ctx.save();ctx.translate(x,y+31);ctx.scale(scale*face,scale);ctx.rotate(keys[prefs.keys.down]?.10:keys[prefs.keys.up]?-.10:0);
 ctx.lineCap='round';
 for(const sign of [-1,1]){const k=kick*sign;line(-20,8,-39,10+k*4,'#09171d',6);line(-39,10+k*4,-53,7+k*6,'#10252c',4);line(-53,7+k*6,-59,6+k*6,'#8b9990',1);}
 // Source ends at the hand: the attack blade is excluded from the swimming pose.
 ctx.drawImage(art.quirrel,1465,244,465,310,-60,-25,100,48);
 ctx.restore();ctx.save();ctx.strokeStyle='#c3e2de55';ctx.lineWidth=1;for(let i=0;i<3;i++){const phase=(t*.6+i*.31)%1;ctx.beginPath();ctx.arc(x-face*(39+phase*21),y+36-phase*20,1.2+phase*1.7,0,Math.PI*2);ctx.stroke();}ctx.restore();
};
