 'use strict';
// Artwork stays unchanged. Only its timing, interpolation and secondary motion are refined.
for(const name of ['quirrel-run','quirrel-actions','quirrel-pogo']){const img=new Image();img.src='assets/'+name+'.png';art[name]=img;}
const animatedBaseUpdate=update;
update=function(dt){
 const p=player,wasGround=p?.onGround,oldVy=p?.vy||0,oldAttack=p?.attack||0;
 animatedBaseUpdate(dt);
 if(overlay||!p||p!==player)return;
 p.animTime=(p.animTime||0)+dt;
 p.runTime=(p.runTime||0)+(p.onGround?Math.abs(p.vx)*dt/260:0);
 p.landTime=Math.max(0,(p.landTime||0)-dt);
 if(!wasGround&&p.onGround&&oldVy>100){p.landTime=.19;p.landStrength=Math.min(1,oldVy/650);for(let i=0;i<6;i++)room.particles.push({x:p.x+17,y:GROUND-2,vx:(i-2.5)*20,vy:-15-Math.random()*25,life:.3});}
 if(p.hitPending&&oldAttack>.28&&p.attack<=.28){p.hitPending=false;resolveAttack();}
 p.lean=(p.lean||0)+((p.vx?Math.sign(p.vx)*.04:0)-(p.lean||0))*Math.min(1,dt*14);
};
function animationPose(p){
 if(!started||!p)return {kind:'idle',frame:0};
 if(p.attack>0&&p.attackDir==='down'){const t=.4-p.attack;return {kind:'pogo',frame:t<.12?0:t<.21?1:t<.31?2:3};}
 if(p.attack>0){const t=.4-p.attack;return {kind:'action',frame:t<.12?4:t<.21?5:t<.31?6:7};}
 if(p.roll>0)return {kind:'roll',frame:0};
 if(p.dash>0)return {kind:'dash',frame:3};
 if(!p.onGround)return {kind:'action',frame:p.vy<-170?1:p.vy<150?2:3};
 if(p.landTime>0&&!Math.abs(p.vx))return {kind:'action',frame:0};
 if(Math.abs(p.vx)>10)return {kind:'run',frame:Math.floor((p.runTime||0)*14)%8};
 return {kind:'idle',frame:0};
}
const poseBeforeAnimation=drawQuirrel;
// Atlas bounds and torso anchors are calibrated to the existing illustrated frames.
const runRects=[
 [8,58,427,382,292,431],[451,64,425,376,759,433],[895,58,426,382,1210,434],[1337,48,430,390,1640,430],
 [12,469,424,383,300,837],[451,475,425,379,759,837],[895,480,432,374,1211,837],[1337,467,430,387,1640,833]
];
const actionRects=[
 [12,195,408,271,293,460],[480,51,371,417,730,459],[912,4,351,409,1150,417],[1370,43,372,420,1621,454],
 [55,478,352,390,300,857],[447,497,574,374,716,858],[936,563,513,307,1225,858],[1445,478,297,390,1625,858]
];
function motionEase(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);}
// Lower draw-call count than the earlier 6px strips, without moving the head or feet.
function spriteStrips(img,r,scale,flutter,t){
 const [sx,sy,sw,sh,anchor,base]=r,dx=(sx-anchor)*scale,dy=(sy-base)*scale;
 const split=Math.max(0,Math.min(sw,(anchor-sx)-35));
 if(split<=0||flutter<=.05||ctx.globalAlpha<.14){ctx.drawImage(img,sx,sy,sw,sh,dx,dy,sw*scale,sh*scale);return;}
 const strip=16;
 for(let y=0;y<sh;y+=strip){const h=Math.min(strip,sh-y),f=y/sh;
   const wave=Math.sin(t*9+f*5)*flutter*Math.sin(f*Math.PI);
   ctx.drawImage(img,sx,sy+y,split,h,dx+wave,dy+y*scale,split*scale,h*scale+.28);
 }
 ctx.drawImage(img,sx+split,sy,sw-split,sh,dx+split*scale,dy,(sw-split)*scale,sh*scale);
}
function clipAttackFrameFive(r,s){
 const [rx,ry,rw,rh,anchor,base]=r;
 ctx.beginPath();ctx.moveTo((rx-anchor)*s,(ry-base)*s);
 ctx.lineTo((rx+rw-anchor)*s,(ry-base)*s);
 ctx.lineTo((rx+rw-anchor)*s,(558-base)*s);
 ctx.lineTo((889-anchor)*s,(558-base)*s);
 ctx.lineTo((889-anchor)*s,(ry+rh-base)*s);
 ctx.lineTo((rx-anchor)*s,(ry+rh-base)*s);ctx.closePath();ctx.clip();
}
function drawMotionPose(pose,p,t,weight){
 ctx.save();ctx.globalAlpha*=weight;
 const motion=p?.visualMotion||{};
 let sx=1,sy=1,dy=0,angle=0;
 if(pose.kind==='pogo'&&loaded('quirrel-pogo')){
   const f=pose.frame,anchor=[360,835,1390,1940][f];
   ctx.translate(0,-Math.sin((.4-Math.max(0,p?.attack||0))/.4*Math.PI)*1.5);
   spriteStrips(art['quirrel-pogo'],[f*523,0,523,752,anchor,530],.225,1.5,t);
 }else if(pose.kind==='idle'){
   sy=1+Math.sin(t*2.1)*.008;
   sx=1-Math.sin(t*2.1)*.003;
   ctx.scale(sx,sy);
   spriteStrips(art.quirrel,[35,120,345,502,240,614],.208,.9,t);
 }else{
   let img=art['quirrel-actions'],r=actionRects[pose.frame],s=.253,flutter=1.3;
   if(pose.kind==='run'){
     img=art['quirrel-run'];r=runRects[pose.frame];s=.27;
     const phase=(p?.runTime||0)*14;
     const stride=Math.sin(phase*Math.PI/2);
     dy=-Math.abs(stride)*1.1;angle=(motion.lean||0)*.65;
     sy=1+Math.abs(stride)*.009;
     flutter=1.7;
   }
   if(pose.kind==='dash'){
     img=art['quirrel-run'];r=runRects[3];s=.27;
     const pulse=motionEase(Math.min(1,(p?.dash||0)/.17));
     sx=1.08+pulse*.06;sy=.91-pulse*.045;angle=-.11;
     flutter=2.3;
   }
   if(pose.kind==='roll'){
     img=art['quirrel-actions'];r=actionRects[0];s=.255;
     const progress=Math.max(0,Math.min(1,1-(p?.roll||0)/.34));
     const tuck=Math.sin(Math.PI*progress);
     dy=10+3*tuck;sx=1+.07*tuck;sy=1-.2*tuck;
     // One complete tucked tumble, translated toward the floor at the upside-down phase.
     ctx.translate(0,34*tuck);ctx.translate(0,-35);ctx.rotate(-Math.PI*2*motionEase(progress));ctx.translate(0,35);
     flutter=.9;
   }
   if(pose.kind==='action'&&pose.frame===0){
     const k=motionEase(Math.max(0,Math.min(1,(p?.landTime||0)/.19)));
     sy=1-.07*k;sx=1+.05*k;dy=3*k;
   }
   if(pose.kind==='action'&&pose.frame===1){sy=1.015;sx=.985;angle=-.025;}
   if(pose.kind==='action'&&pose.frame===2){dy=-1.5+Math.sin(t*5)*.8;}
   if(pose.kind==='action'&&pose.frame===3){sy=1.025;angle=.015;}
   ctx.translate(0,dy);ctx.rotate(angle);ctx.scale(sx,sy);
   if(pose.kind==='action'&&pose.frame===5)clipAttackFrameFive(r,s);
   spriteStrips(img,r,s,flutter,t);
 }
 ctx.restore();
}
function motionVisualState(p,pose,t){
 if(!p)return {lean:0,old:null,amount:1};
 const currentRoom=state?.room;
 if(!p.visualMotion||p.visualMotion.room!==currentRoom||t<(p.visualMotion.time||0)){
   p.visualMotion={time:t,room:currentRoom,pose:{...pose},old:null,changed:t,lean:0};
 }
 const v=p.visualMotion,dt=overlay?0:Math.max(0,Math.min(.05,t-v.time));
 v.time=t;
 v.lean+=((p.vx?Math.sign(p.vx)*.04:0)-v.lean)*Math.min(1,dt*11);
 const changed=pose.kind!==v.pose.kind||(pose.kind!=='run'&&pose.frame!==v.pose.frame);
 if(changed){v.old={...v.pose};v.pose={...pose};v.changed=t;}
 const age=Math.max(0,t-v.changed),duration=pose.kind==='roll'||pose.kind==='dash'?.055:.09;
 const amount=motionEase(age/duration);
 return {lean:v.lean,old:v.old&&amount<1?v.old:null,amount};
}
drawQuirrel=function(x,y,scale=1,face=1){
 if(!loaded('quirrel-run')||!loaded('quirrel-actions')){poseBeforeAnimation(x,y,scale,face);return;}
 const p=player,pose=animationPose(p),t=started?(p?.animTime||0):clock;
 const m=motionVisualState(p,pose,t);
 ctx.save();ctx.translate(x,y+58);ctx.scale(scale*face,scale);
 if(m.old){drawMotionPose(m.old,p,t,1-m.amount);drawMotionPose(pose,p,t,m.amount);}
 else if(pose.kind==='run'){
   // Blend briefly near a frame boundary instead of hard-switching every 70ms.
   const phase=(p?.runTime||0)*14,part=phase-Math.floor(phase);
   const fade=motionEase(Math.min(1,part/.24));
   if(fade<1){drawMotionPose({kind:'run',frame:(pose.frame+7)%8},p,t,1-fade);drawMotionPose(pose,p,t,fade);}
   else drawMotionPose(pose,p,t,1);
 }else drawMotionPose(pose,p,t,1);
 if(p?.heal>0){glow(0,-35,70,'#c6eac64f');for(let i=0;i<5;i++){const a=t*2+i;ellipse(Math.sin(a)*22,-20-i*10,1.5,4,'#e1efcd')}}
 ctx.restore();
};
function drawAttackArc(){
 if(!player||player.attack<=.08||player.attack>.28)return;
 const q=(.28-player.attack)/.2,a=-1.4+q*2.6;
 ctx.save();ctx.translate(player.x+17,player.y+8);ctx.scale(player.face,1);ctx.strokeStyle='#edf4dd';ctx.lineWidth=2;ctx.beginPath();ctx.arc(3,0,76,a-.65,a);ctx.stroke();ctx.globalAlpha=.16;ctx.lineWidth=10;ctx.stroke();ctx.restore();
}

// A world-space shadow is drawn once, never inside the animated sprite or dash trails.
function groundShadow(p=player,r=room){
 if(!p||!r||p.swimming)return null;
 const x=p.x+p.w/2,feet=p.y+p.h;
 const surfaces=r.platforms.filter(q=>x>=q.x&&x<=q.x+q.w&&q.y>=feet-5).sort((a,b)=>a.y-b.y);
 if(!surfaces.length)return null;
 const y=surfaces[0].y;
 if(r.water&&x>r.water.x&&x<r.water.x+r.water.w&&y>=r.water.y)return null;
 if(r.lava&&x>r.lava.x&&x<r.lava.x+r.lava.w&&y>=r.lava.y)return null;
 const altitude=Math.max(0,y-feet),factor=Math.max(.25,1-altitude/420);
 return{x,y:y+2,rx:23*factor,ry:3*factor,alpha:.32*factor};
}
function drawGroundShadow(){const s=groundShadow();if(!s)return;ctx.save();ctx.globalAlpha=s.alpha;ellipse(s.x,s.y,s.rx,s.ry,'#02070c');ctx.restore();}
