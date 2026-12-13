'use strict';
// Title-only landscape; game rooms keep their own scenery and animation.
const titleLandscape=new Image();titleLandscape.src='assets/hallownest-title.png';
const titleReduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function titleMist(t){
 for(let layer=0;layer<3;layer++){
  const speed=[11,19,32][layer],base=[420,515,635][layer];
  for(let i=0;i<9;i++){
   const span=1840,x=((i*213+t*speed+layer*177)%span)-280;
   const y=base+Math.sin(i*2.7+layer)*27+Math.sin(t*.12+i)*7;
   ctx.save();ctx.translate(x,y);ctx.scale(3.5,1);
   const g=ctx.createRadialGradient(0,0,0,0,0,75);
   g.addColorStop(0,`rgba(191,212,219,${[.16,.18,.19][layer]})`);
   g.addColorStop(.45,`rgba(164,194,206,${[.075,.09,.09][layer]})`);
   g.addColorStop(1,'rgba(164,194,206,0)');
   ctx.fillStyle=g;ctx.fillRect(-75,-75,150,150);ctx.restore();
  }
 }
}
// Delicate seed stems in the foreground bend under recurring gusts.
const titleHash=n=>{const v=Math.sin(n*127.1+4.73)*43758.5453;return v-Math.floor(v);};
const titlePlants=Array.from({length:46},(_,i)=>{
 const left=i<27,n=left?i:i-27;
 return {
  x:left?9+titleHash(n+9)*285:1010+titleHash(n+53)*275,
  base:625+titleHash(i+89)*105,
  height:25+titleHash(i+162)*(left?85:70),
  phase:titleHash(i+229)*Math.PI*2,
  width:.65+titleHash(i+319)*.75,
  flower:titleHash(i+413)>.33
 };
});
function titleWindPlants(t){
 ctx.save();ctx.lineCap='round';
 for(let i=0;i<titlePlants.length;i++){
  const p=titlePlants[i],gust=Math.sin(t*1.2+p.phase)*.65+Math.sin(t*.49+p.phase*.53)*.5;
  const sway=(gust+.4)*p.height*.13;
  const topX=p.x+sway,topY=p.base-p.height,midX=p.x+sway*.32,midY=p.base-p.height*.56;
  ctx.lineWidth=p.width;
  ctx.strokeStyle=i%3===0?'rgba(205,212,204,.56)':'rgba(150,169,170,.44)';
  ctx.beginPath();ctx.moveTo(p.x,p.base);
  ctx.bezierCurveTo(p.x-2,p.base-p.height*.35,midX,midY,topX,topY);
  ctx.stroke();
  if(p.flower){
   const side=i%2?-1:1;
   ctx.beginPath();ctx.moveTo(midX,midY);
   ctx.quadraticCurveTo(midX+side*10,midY-8,midX+side*13+sway*.16,midY-15);
   ctx.stroke();
   ctx.fillStyle='rgba(210,217,207,.56)';
   ctx.beginPath();ctx.ellipse(midX+side*13+sway*.16,midY-15,1.9,2.7,.35,0,Math.PI*2);ctx.fill();
  }
  ctx.fillStyle=p.flower?'rgba(222,224,212,.7)':'rgba(160,179,174,.48)';
  ctx.beginPath();ctx.ellipse(topX,topY,1.8+p.width*.4,3.3,-gust*.15,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
}
// Wind pushes wisps across the road; grains curl upwards in small dust devils.
function titleDust(t){
 ctx.save();ctx.lineCap='round';
 for(let i=0;i<5;i++){
  const x=((t*(61+i*9)+i*349)%(W+420))-280;
  const y=555+i*26+Math.sin(t*.67+i*1.7)*13;
  ctx.strokeStyle='rgba(207,204,192,'+(.09+Math.sin(t*.41+i)**2*.07)+')';
  ctx.lineWidth=.7+i*.19;
  ctx.beginPath();ctx.moveTo(x,y+8);ctx.bezierCurveTo(x+42,y-13,x+89,y+14,x+156,y-8);ctx.stroke();
 }
 for(let v=0;v<3;v++){
  const cx=((t*(36+v*8)+v*493)%(W+360))-170;
  const cy=594+v*34+Math.sin(t*.67+v)*8;
  for(let i=0;i<32;i++){
   const a=(i/32+t*.19+v*.26)%1;
   const theta=a*Math.PI*4.6+t*.88+i*.7;
   const radius=5+a*38;
   const x=cx+Math.cos(theta)*radius+a*35;
   const y=cy-a*95+Math.sin(theta)*radius*.32;
   const fade=Math.sin(Math.PI*a);
   ctx.fillStyle='rgba(216,207,190,'+(.24*fade)+')';
   const size=.7+titleHash(i+v*41)*1.3;
   ctx.fillRect(x,y,size,size*.7);
  }
 }
 for(let i=0;i<72;i++){
  const x=((titleHash(i+505)*W+t*(17+titleHash(i+617)*37))%(W+50))-25;
  const y=507+titleHash(i+729)*192+Math.sin(t*1.04+i*2.3)*9;
  ctx.fillStyle='rgba(213,218,212,'+(.08+titleHash(i+811)*.16)+')';
  const s=.6+titleHash(i+911)*1.15;
  ctx.fillRect(x,y,s,s*.75);
 }
 ctx.restore();
}
const gameSceneRender=render;
render=function(){
 if(started||!titleLandscape.complete||!titleLandscape.naturalWidth)return gameSceneRender();
 ctx.clearRect(0,0,W,H);
 const scale=Math.max(W/titleLandscape.naturalWidth,H/titleLandscape.naturalHeight);
 const width=titleLandscape.naturalWidth*scale,height=titleLandscape.naturalHeight*scale;
 ctx.drawImage(titleLandscape,(W-width)/2,(H-height)/2,width,height);
 const t=titleReduceMotion?.matches?0:clock;
 titleMist(t);
 titleDust(t);
 titleWindPlants(t);
 const shade=ctx.createLinearGradient(0,0,0,H);
 shade.addColorStop(0,'#03101a24');shade.addColorStop(.5,'#06121d0a');shade.addColorStop(1,'#020a1459');
 ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
};
