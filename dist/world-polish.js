'use strict';
const worldProps=new Image();worldProps.src='assets/world-props.png';
// Crops are source rectangles in the shared illustrated atlas.
const propCrops={rock:[10,238,490,240],passage:[518,8,502,482],bench:[1054,130,460,340],shell:[14,598,486,380],basin:[524,752,490,224],gate:[1030,478,506,502],chest:[524,752,490,224]};
function propSprite(name,x,bottom,w,h){if(!worldProps.complete||!worldProps.naturalWidth)return false;ctx.drawImage(worldProps,...propCrops[name],x-w/2,bottom-h,w,h);return true;}
const beforePolishObject=drawObject;
drawObject=function(o){
 if(o.type==='passage'&&propSprite('passage',o.x,o.y+12,192,168))return;
 if(o.type==='bench'&&propSprite('bench',o.x,o.y+4,164,92))return;
 if(['shell','expShell'].includes(o.type)){
  const empty=o.item==='Muschelschale';ctx.save();if(empty)ctx.filter='brightness(.65) saturate(.5)';
  const done=propSprite('shell',o.x,o.y+4,empty?46:60,empty?28:40);ctx.restore();if(done)return;
 }
 if(['basin','expBasin','basket'].includes(o.type)&&propSprite('basin',o.x,o.y+4,106,65))return;
 if(o.type==='cornifer'&&[5,18].includes(state.room)){
  const x=o.x,y=o.y;
  ctx.save();
  // small ornate seat so Cornifer no longer floats in Cornifers Zuflucht
  ellipse(x,y+1,42,5,'#00000020');
  const g=ctx.createLinearGradient(x-34,y-38,x+34,y);g.addColorStop(0,'#93a6a1');g.addColorStop(.5,'#4f6668');g.addColorStop(1,'#23353d');
  path([[x-34,y-4],[x-24,y-28],[x+24,y-28],[x+34,y-4],[x+22,y],[x-22,y]],g,'#9db1ae',1.1);
  line(x-22,y-2,x-22,y-31,'#274047',3);line(x+22,y-2,x+22,y-31,'#274047',3);line(x-10,y-2,x-10,y-26,'#274047',2);line(x+10,y-2,x+10,y-26,'#274047',2);
  line(x-22,y-28,x+22,y-28,'#d6dcc8',1.3);
  ctx.restore();
  return beforePolishObject({...o,y:y+4});
 }
 if((o.type==='chest'&&state.room===5)||(o.type==='finalMap'&&state.room===18)){
  const x=o.x,y=o.y;ctx.save();ellipse(x,y+2,46,6,'#00000022');
  const body=ctx.createLinearGradient(x-42,y-42,x+42,y);body.addColorStop(0,'#aeb89a');body.addColorStop(.45,'#6b7965');body.addColorStop(1,'#324348');
  path([[x-42,y],[x-40,y-28],[x+40,y-28],[x+42,y],[x+26,y+3],[x-26,y+3]],body,'#24353d',1.6);
  ctx.beginPath();ctx.ellipse(x,y-28,40,18,0,Math.PI,Math.PI*2);ctx.fillStyle='#8e9a80';ctx.fill();ctx.strokeStyle='#d8ddbe';ctx.lineWidth=1.4;ctx.stroke();
  line(x-39,y-26,x+39,y-26,'#e6e8c6',1.2);line(x-31,y-8,x+31,y-8,'#43544b',1);
  ctx.fillStyle='#e7ddb1';ctx.fillRect(x-5,y-21,10,13);ctx.strokeStyle='#4a5852';ctx.strokeRect(x-5,y-21,10,13);
  if(state.won)glow(x,y-24,88,'#f3e8a84f');ctx.restore();return;
 }
 return beforePolishObject(o);
};
const beforePolishPlatform=drawPlatform;
drawPlatform=function(q){
 if(state.room===14&&q.y===490&&propSprite('rock',q.x+q.w/2,GROUND+12,q.w+28,GROUND-q.y+15))return;
 // The underwater floor is part of the painted pool, not a floating shelf.
 if(room.water&&q.y===room.water.bottom)return;
 return beforePolishPlatform(q);
};
const beforePolishGate=drawGate;
drawGate=function(){
 if(!isExp()||!zone()[3])return beforePolishGate();
 if(gateOpen())return;
 if(!propSprite('gate',1240,GROUND+9,114,228))return beforePolishGate();
};
function drawPool(q){
 const t=clock,top=q.y,bottom=q.bottom;
 ctx.save();
 // A dark bed cuts into the foreground instead of hanging above the bank.
 const bed=ctx.createLinearGradient(0,top,0,bottom+25);bed.addColorStop(0,q.hot?'#292528':'#142c32');bed.addColorStop(1,'#071015');
 ctx.fillStyle=bed;ctx.fillRect(q.x,top,q.w,bottom-top+28);
 const texture=art[q.hot?'belfry':'garden'];if(texture?.complete&&texture.naturalWidth){ctx.save();ctx.globalAlpha=.26;ctx.drawImage(texture,0,texture.height*.82,texture.width,texture.height*.18,q.x,top,q.w,bottom-top+28);ctx.restore();}
 const water=ctx.createLinearGradient(0,top,0,bottom);water.addColorStop(0,q.hot?'#92775b66':'#78a4a35c');water.addColorStop(.2,'#456b7048');water.addColorStop(1,'#0d293a88');ctx.fillStyle=water;ctx.fillRect(q.x+3,top+4,q.w-6,bottom-top-4);
 for(let i=0;i<q.w/24;i++){const x=q.x+i*24;line(x,top+2+Math.sin(t*1.8+i*.7)*1.3,Math.min(q.x+q.w,x+18),top+2+Math.sin(t*1.8+i*.7+.5)*1.3,q.hot?'#bd99765a':'#b3d0ce70',1);}
 for(let i=0;i<12;i++){const x=q.x+20+((i*67)%Math.max(1,q.w-40)),y=top+13+(i*13)%(bottom-top-16);line(x+Math.sin(t+i)*4,y,x+20+Math.sin(t+i)*4,y,'#9cbabc12',1);}
 // Irregular rocky lips and floor anchor water to the existing terrain.
 for(const side of [0,1]){const x=q.x+side*q.w;ctx.save();ctx.filter='brightness(.5) saturate(.4)';propSprite('rock',x,bottom+22,42,bottom-top+28);ctx.restore();}
 for(let i=0;i<q.w/53;i++){const x=q.x+15+i*53;ctx.save();ctx.filter='brightness(.45) saturate(.4)';propSprite('rock',x,bottom+19+Math.sin(i*3)*3,68,24);ctx.restore();}
 ctx.restore();
}
const beforeEnergyHud=updateHud;
updateHud=function(){beforeEnergyHud();const orb=$('energy-orb'),value=Math.round(state.energy);orb.style.setProperty('--energy',value+'%');orb.setAttribute('aria-valuenow',String(value));orb.title='Energie '+value+'% · S halten: 30% pro Maske · Treffer: +10%';$('energy-value').textContent=value+'%';};
updateHud();
