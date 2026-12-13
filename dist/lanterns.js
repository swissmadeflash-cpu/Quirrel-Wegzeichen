'use strict';
// One illustrated design shared by all four lantern interaction types.
function lanternLit(o){
 if(o.type==='expLamp')return !!(o.correct&&state.wastes?.flags.lantern);
 if(o.type==='windlamp')return o.id==='near'&&!!state.solved[6];
 if(o.type==='sporelamp')return !!state.journey?.['lamp_'+o.id];
 return o.id==='near'&&!!state.lamp;
}
const ironLantern=new Image();ironLantern.src='assets/iron-lantern.png';
function drawWorldLantern(o){
 if(!ironLantern.complete||!ironLantern.naturalWidth)return;
 const lit=lanternLit(o),height=182,width=height*1024/1450;
 const t=player?.animTime||clock;
 ctx.save();
 // Darkened glass while closed; opening reveals the two pearly light sources.
 if(!lit)ctx.filter='brightness(.38) saturate(.4)';
 ctx.drawImage(ironLantern,0,40,1024,1450,o.x-width/2,o.y-height,width,height);
 ctx.restore();
 if(lit){ctx.save();ctx.globalAlpha=.8+.1*Math.sin(t*2.6+o.x);
  for(const d of [-1,1])glow(o.x+d*28.2,o.y-125,43,o.type==='sporelamp'?'#d5eacb2a':'#e7edff2a');
  ctx.restore();}
}
const beforeLanternObject=drawObject;
drawObject=function(o){if(['lamp','windlamp','sporelamp','expLamp'].includes(o.type))return drawWorldLantern(o);return beforeLanternObject(o);};
