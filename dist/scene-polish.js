'use strict';
// Visual refresh: reuse the illustrated prop atlas for world geometry and gates.
// Reading anchors, hitboxes, puzzle solutions and saved data stay unchanged.
const caveScroll=new Image();caveScroll.src='assets/cave-scroll.png';
const caveMapPiece=new Image();caveMapPiece.src='assets/cave-map-piece.png';
function caveArtReady(image){return image.complete&&image.naturalWidth>0;}
const previousCaveObject=drawObject;
drawObject=function(o){
 if(o.type==='note'&&caveArtReady(caveScroll)){
  // The reading object rests on the floor instead of looking like an overlay sticker.
  ctx.save();const bob=Math.sin(clock*1.3+o.x*.02)*.8;
  ellipse(o.x,GROUND+2,27,4,'#040b11a8');glow(o.x,o.y-41,52,'#a8d4c61b');
  ctx.shadowColor='#111e25';ctx.shadowBlur=8;ctx.shadowOffsetY=3;
  ctx.drawImage(caveScroll,o.x-32,o.y-70+bob,64,72);ctx.restore();return;
 }
 if(o.type==='paper'&&caveArtReady(caveMapPiece)){
  ctx.save();ellipse(o.x,GROUND+1,26,4,'#040b11aa');glow(o.x,o.y-20,36,'#b5d9c926');
  ctx.shadowColor='#0b1c24';ctx.shadowBlur=8;ctx.shadowOffsetY=3;
  ctx.drawImage(caveMapPiece,o.x-33,o.y-50,66,52);
  ctx.restore();return;
 }
 if(o.type==='nest'&&state.room===1&&worldProps.complete&&worldProps.naturalWidth){
  // Abandoned chitin husk, using the same painted atlas as the stone scenery.
  const x=o.x,y=o.y;ctx.save();ellipse(x,y-1,49,5,'#030a10b5');
  ctx.filter='brightness(.72) saturate(.63) hue-rotate(8deg)';
  ctx.drawImage(worldProps,...propCrops.shell,x-56,y-55,112,57);
  ctx.filter='none';
  for(let i=0;i<10;i++){
   const dx=(rand(i+62)-.5)*80,ry=y-4-rand(i+63)*7;
   line(x+dx,y-4,x+dx+(rand(i+54)-.5)*14,ry-7-rand(i+73)*9,'#536a65aa',.7);
  }
  glow(x,y-28,36,'#acc4b916');ctx.restore();return;
 }
 return previousCaveObject(o);
};
const previousCavePlatform=drawPlatform;
drawPlatform=function(q){
 if(worldProps.complete&&worldProps.naturalWidth){
  if(state.room===0&&q.w===170&&q.y===460){
   // The bank-room stone dais should read as a grounded ruin, not a floating shelf.
   ctx.save();ellipse(q.x+q.w/2,GROUND+3,q.w*.72,7,'#030911c4');
   propSprite('rock',q.x+q.w/2,GROUND+10,q.w+42,GROUND-q.y+18);
   ctx.restore();return;
  }
  if(state.room===1&&q.w===95&&q.y===530){
   // The collision top stays at 530 for the platforming puzzle.
   // The illustrated rubble supports now run down to the actual floor at 604.
   ctx.save();ellipse(q.x+q.w/2,GROUND+3,q.w*.64,6,'#030911bd');
   propSprite('rock',q.x+q.w/2,GROUND+9,q.w+37,GROUND-q.y+14);
   ctx.restore();return;
  }
  if(state.room===1&&q.w===480&&q.y===526){
   // The central slab now visually sits on the cavern floor instead of hovering.
   ctx.save();ellipse(q.x+q.w/2,GROUND+4,q.w*.47,7,'#030911c2');
   propSprite('rock',q.x+q.w/2,GROUND+10,q.w+34,GROUND-q.y+18);
   ctx.restore();return;
  }
 }
 return previousCavePlatform(q);
};
const previousCaveGate=drawGate;
drawGate=function(){
 if(state.room>4||!worldProps.complete||!worldProps.naturalWidth)return previousCaveGate();
 const x=1205,y=GROUND+10,w=139,h=245;
 ctx.save();
 ellipse(x,GROUND+5,63,8,'#02070da8');
 if(room.gate){
  propSprite('gate',x,y,w,h);
  glow(x,y-h*.49,26,'#ccdeb01b');
 }else{
  // A solved gate retains its carved side posts but leaves a walkable opening.
  const c=propCrops.gate,sx=c[0],sy=c[1],sw=c[2],sh=c[3],postWidth=88,screenW=36;
  ctx.drawImage(worldProps,sx,sy,postWidth,sh,x-w/2,y-h,screenW,h);
  ctx.drawImage(worldProps,sx+sw-postWidth,sy,postWidth,sh,x+w/2-screenW,y-h,screenW,h);
  glow(x,y-h*.55,67,'#b9d6c517');
 }
 ctx.restore();
};
