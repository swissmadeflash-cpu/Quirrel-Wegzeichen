'use strict';
const beforeAttackDash=useAbility;
useAbility=function(){
 if(abilityTime>0||!player||state.energy<30)return beforeAttackDash();
 beforeAttackDash();player.dashTargets=new Set();player.attackDash=true;
 notify('Angriffs-Dash');
};
const beforeDashUpdate=update;
update=function(dt){
 const p=player,r=room,active=!overlay&&p?.attackDash&&p.dash>0;
 const x=p?.x,y=p?.y;
 beforeDashUpdate(dt);
 if(!active||player!==p||room!==r)return;
 // Swept bounds also catch small enemies crossed between two animation frames.
 const left=Math.min(x,p.x),right=Math.max(x,p.x)+p.w;
 const top=Math.min(y,p.y),bottom=Math.max(y,p.y)+p.h;
 const targets=[...r.enemies,...(r.boss?[r.boss]:[])].filter(e=>e.hp>0&&e.kind!=='pogo'&&!p.dashTargets.has(e)&&right>e.x&&left<e.x+e.w&&bottom>e.y&&top<e.y+e.h);
 if(targets.length){
  const selected=new Set(targets),priorStrike=inStrike,dir=p.attackDir;
  targets.forEach(e=>p.dashTargets.add(e));
  try{inStrike=e=>selected.has(e);p.attackDir='side';resolveAttack();}
  finally{inStrike=priorStrike;p.attackDir=dir;}
 }
 if(p.dash<=0){p.attackDash=false;p.dashTargets=null;}
};
