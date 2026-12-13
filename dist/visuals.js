'use strict';
// Illustrated environment pack, v2. The game rules and saved progression are unchanged.
const art={};
for(const name of ['cathedral','garden','belfry','quirrel','sentinel']){const img=new Image();img.src='assets/'+name+'.png';art[name]=img;}
const oldScenery=scenery,oldQuirrel=drawQuirrel,oldEnemy=drawEnemy,oldObject=drawObject;
let artCamera=0;
function loaded(name){return art[name].complete&&art[name].naturalWidth>0}
scenery=function(){
 const n=state.room||0,key=[2,5,9,11,13].includes(n)?'garden':[3,12].includes(n)?'belfry':'cathedral';
 const bossRoom=n===4;
 const artKey=bossRoom?'cathedral':key;
 if(!loaded(artKey)){oldScenery();return;}
 const img=art[artKey];
 // No parallax: scenery stays fixed independently of player or pointer position.
 artCamera=0;
 ctx.fillStyle='#050b10';ctx.fillRect(0,0,W,H);
 // Align each painting's actual stone ledge exactly with the collision floor.
 const floor={cathedral:755/941,garden:655/941,belfry:760/941}[artKey],height=GROUND/floor;
 if(bossRoom){
   const srcW=Math.floor(img.width*.82),srcH=img.height,srcX=Math.floor(img.width*.09);
   ctx.drawImage(img,srcX,0,srcW,srcH,-42,-28,W+84,height+44);
 }else{
   ctx.drawImage(img,-12,0,W+24,height);
 }
 const shade=ctx.createLinearGradient(0,0,0,H);shade.addColorStop(0,'#0208116b');shade.addColorStop(.38,'#07121c05');shade.addColorStop(.74,'#06101815');shade.addColorStop(1,'#01071077');ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
 if(n===1){ctx.fillStyle='#1531491c';ctx.fillRect(0,0,W,H)}
 if(bossRoom){
   const wash=ctx.createLinearGradient(0,0,0,H);wash.addColorStop(0,'#0f11195a');wash.addColorStop(.42,'#11131c2e');wash.addColorStop(.78,'#10131d36');wash.addColorStop(1,'#090c1468');ctx.fillStyle=wash;ctx.fillRect(0,0,W,H);
   ctx.save();ctx.globalCompositeOperation='screen';
   const halo=ctx.createRadialGradient(W/2,220,20,W/2,250,330);halo.addColorStop(0,'#e7d8af22');halo.addColorStop(.55,'#b6a47d10');halo.addColorStop(1,'transparent');ctx.fillStyle=halo;ctx.fillRect(0,0,W,H);
   ctx.restore();
   for(let i=0;i<6;i++){const x=130+i*210+Math.sin(clock*.16+i)*9;line(x,0,x-42,210,'#2c253050',2.3);line(x+12,0,x-20,182,'#41333d35',1.4)}
   for(let i=0;i<3;i++){const cx=270+i*340;ctx.beginPath();ctx.moveTo(cx-120,GROUND-8);ctx.quadraticCurveTo(cx,410,cx+120,GROUND-8);ctx.strokeStyle='#25333d66';ctx.lineWidth=5;ctx.stroke();}
 }else if(n===4){ctx.fillStyle='#13132230';ctx.fillRect(0,0,W,H)}
 // Broad, nearly transparent light shafts; the action plane remains clear.
 ctx.save();ctx.globalCompositeOperation='screen';
 for(let i=0;i<3;i++){const x=800+i*135+Math.sin(clock*.15+i)*14;const beam=ctx.createLinearGradient(x,0,x-160,590);beam.addColorStop(0,n===3||n===4?'#eed3a21d':'#bfdfee18');beam.addColorStop(1,'transparent');path([[x,0],[x+36,0],[x-160,580],[x-260,580]],beam);}
 ctx.restore();
 for(let i=0;i<48;i++){const x=(rand(i+20)*W+clock*(2+rand(i)*3))%W,y=(rand(i+400)*560+Math.sin(clock*.25+i)*12);ctx.globalAlpha=.1+rand(i+80)*.4;ellipse(x,y,.6+rand(i)*1.1,.6+rand(i)*1.1,n===2?'#c9dec0':bossRoom?'#e0d5c3':'#d6e4e5');}ctx.globalAlpha=1;
 // A thin, irregular ledge highlight keeps the playable ground legible.
 for(let i=0;i<90;i++){const x=i*15;line(x,GROUND+rand(i)*2,x+8+rand(i+9)*8,GROUND+rand(i)*2,bossRoom?'#b2a27f35':'#a3b1a530',.7)}
};
drawQuirrel=function(x,y,scale=1,face=1){
 if(!loaded('quirrel')){oldQuirrel(x,y,scale,face);return;}
 let f=0;if(started&&player){if(player.attack>0)f=3;else if(!player.onGround)f=2;else if(!overlay&&Math.abs(player.vx)>1)f=1;}
 // Explicit atlas bounds prevent neighbouring poses leaking into the sprite.
 const frames=[{x:35,y:120,w:345,h:502,pivot:205,bottom:494},{x:430,y:197,w:544,h:425,pivot:395,bottom:417},{x:995,y:108,w:425,h:433,pivot:276,bottom:420},{x:1470,y:240,w:690,h:382,pivot:350,bottom:374}];
 const r=frames[f],s=.208,breath=f===0?Math.sin(clock*1.9)*.6:f===1?Math.sin(clock*17)*1.5:0;
 ctx.save();ctx.translate(x,y+58);ctx.scale(scale*face,scale);ctx.translate(0,breath);
 if(f===1)ctx.rotate(Math.sin(clock*17)*.022);
 ctx.drawImage(art.quirrel,r.x,r.y,r.w,r.h,-r.pivot*s,-r.bottom*s,r.w*s,r.h*s);
 if(player?.heal>0){glow(0,-35,70,'#c6eac64f');for(let i=0;i<5;i++){const t=clock*2+i;ellipse(Math.sin(t)*22,-20-i*10,1.5,4,'#e1efcd')}}ctx.restore();
};
drawEnemy=function(en,boss=false){
 if(!loaded('sentinel')){oldEnemy(en,boss);return;}
 if(!boss){
  const w=59,h=43;ctx.save();ctx.translate(en.x+en.w/2,en.y+en.h);const facing=(en.dir<0?1:-1);ctx.scale(facing,1);ctx.rotate(Math.sin(clock*9)*.03);if(en.hit>0)ctx.filter='brightness(1.8)';ctx.drawImage(art.sentinel,-w/2,-h,w,h);ctx.filter='none';ctx.restore();return;
 }
 const cx=en.x+en.w/2,air=Math.max(0,GROUND-(en.y+en.h)),shadowScale=Math.max(.38,1-air/260),t=clock;
 ellipse(cx,GROUND+2,56*shadowScale,5.2*shadowScale,'#0008');
 const onGround=air<6,headBob=(onGround?Math.sin(t*6)*1.8:Math.sin(t*3)*.7),legA=onGround?Math.sin(t*8)*10:(en.vy<0?-9:9),legB=-legA*.9;
 ctx.save();ctx.translate(cx,en.y+en.h);ctx.scale(player.x<en.x?1:-1,1);
 if(en.phase==='jump')ctx.rotate(Math.max(-.18,Math.min(.18,en.vy/1800))*-.55); else if(en.phase==='wind')ctx.rotate(.04); else if(en.phase==='tired')ctx.rotate(-.03+Math.sin(t*4)*.01);
 ctx.translate(0,onGround?Math.sin(t*7)*1.8:0);
 for(const part of [[-28,-1,legA],[-10,-.4,legB],[12,.4,-legA],[29,1,-legB]]){const lx=part[0],dir=part[1],swing=part[2];line(lx,-7,lx+dir*(18+Math.abs(swing)*.25),8+swing*.18,'#17272d',5);line(lx+dir*(18+Math.abs(swing)*.25),8+swing*.18,lx+dir*(28+Math.abs(swing)*.2),18+swing*.28,'#17272d',4.1);}
 const bodyGrad=ctx.createLinearGradient(-40,-56,42,0);bodyGrad.addColorStop(0,en.hit>0?'#d9d1b7':'#65736d');bodyGrad.addColorStop(.36,en.phase==='tired'?'#7e8f84':'#4e605f');bodyGrad.addColorStop(1,'#22343a');
 ellipse(-9,-23,34,24,bodyGrad,'#1a2c31',1.5);ellipse(18,-28,24,18,'#6e7f79','#20343b',1.3);
 ctx.beginPath();ctx.moveTo(-34,-22);ctx.quadraticCurveTo(-4,-66,33,-22);ctx.lineTo(29,-8);ctx.quadraticCurveTo(-1,-21,-34,-10);ctx.fillStyle=en.hit>0?'#c8bea2':'#8d9b95';ctx.fill();ctx.strokeStyle='#29464e';ctx.lineWidth=2;ctx.stroke();
 for(let i=-1;i<=2;i++)line(-18+i*12,-44,-10+i*13,-16,'#577077',2);
 ctx.save();ctx.translate(33,-30+headBob);ctx.rotate((en.phase==='wind'?.16:en.phase==='tired'?-0.12:0)+(onGround?Math.sin(t*5)*.03:0));
 ellipse(0,0,15,12,en.phase==='tired'?'#738881':'#4c666b','#173038',1.2);line(5,-9,20,-17,'#2e474e',2.2);line(8,-2,24,-4,'#2e474e',2);line(3,8,20,17,'#2e474e',2.2);ellipse(-4,-3,2.8,3.4,'#dce1c4');ellipse(4,-2,2.8,3.4,'#dce1c4');ctx.restore();
 if(en.phase==='wind')glow(0,-18,48,'#d5b97555'); if(en.phase==='tired'){glow(0,-18,68,'#afdec92a');ctx.fillStyle='#d2dfce';ctx.font='12px Georgia';ctx.textAlign='center';ctx.fillText('ERSCHÖPFT',0,-70);ctx.textAlign='start';}
 ctx.restore();
 const barX=640;ctx.fillStyle='#060d14bb';ctx.fillRect(barX-155,132,310,30);ctx.font='12px Georgia';ctx.textAlign='center';ctx.fillStyle='#cabd99';ctx.fillText('W Ä C H T E R   D E R   T I E F E',barX,146);ctx.fillStyle='#354049';ctx.fillRect(barX-135,157,270,3);const g=ctx.createLinearGradient(barX-135,0,barX+135,0);g.addColorStop(0,'#7c795e');g.addColorStop(1,'#e2d0a0');ctx.fillStyle=g;ctx.fillRect(barX-135,157,270*en.hp/4,3);ctx.textAlign='start';
};
function drawPlatform(q){
 const g=ctx.createLinearGradient(0,q.y,0,q.y+q.h+16);g.addColorStop(0,'#74837b');g.addColorStop(.15,'#38484b');g.addColorStop(.55,'#1d2c35');g.addColorStop(1,'#0b1820');ctx.fillStyle=g;ctx.fillRect(q.x,q.y,q.w,q.h);
 line(q.x,q.y,q.x+q.w,q.y,'#c4cab57f',1.4);line(q.x,q.y+5,q.x+q.w,q.y+5,'#07121b',1);
 for(let x=q.x+5;x<q.x+q.w-12;x+=31){line(x,q.y+6,x+4,q.y+q.h,'#101e29',1);line(x+1,q.y+6,x+5,q.y+q.h,'#9aac9633',.7);path([[x+7,q.y+q.h],[x+15,q.y+q.h+9],[x+23,q.y+q.h]],'#34474b','#83908050',.7);}
 if(state.room===4&&q.y<GROUND-8){path([[q.x+6,GROUND],[q.x+22,q.y+20],[q.x+q.w-22,q.y+20],[q.x+q.w-6,GROUND]],'#23363d','#7b8b8162',1.2);}
 if(state.room===1&&q.w>400&&q.y<GROUND-40){
  for(let x=q.x+28;x<q.x+q.w-80;x+=120){
    ctx.strokeStyle='#2b3940ee';ctx.lineWidth=12;
    ctx.beginPath();ctx.moveTo(x,q.y+18);ctx.quadraticCurveTo(x+20,q.y+58,x+26,GROUND-24);ctx.stroke();
    ctx.beginPath();ctx.moveTo(x+56,q.y+16);ctx.quadraticCurveTo(x+45,q.y+62,x+42,GROUND-24);ctx.stroke();
    path([[x+12,GROUND-24],[x+18,GROUND],[x+52,GROUND],[x+58,GROUND-24]],'#1b2a31','#72857c55',1);
    line(x+17,q.y+52,x+21,GROUND-23,'#96a8943d',1);
    line(x+45,q.y+51,x+49,GROUND-23,'#96a8943d',1);
  }
  const cx=q.x+q.w/2;path([[cx-38,GROUND],[cx-26,q.y+44],[cx+26,q.y+44],[cx+38,GROUND]],'#22363d','#7c8a8260',1.2);line(cx-22,q.y+52,cx-10,GROUND,'#99a79345',1);line(cx+22,q.y+52,cx+10,GROUND,'#99a79345',1);
 }
}
function drawGate(){
 if(state.room>=5)return;ctx.save();
 const g=ctx.createLinearGradient(1160,0,1256,0);g.addColorStop(0,'#293941');g.addColorStop(.4,'#899183');g.addColorStop(.65,'#4a5a5c');g.addColorStop(1,'#172932');ctx.strokeStyle=g;ctx.lineWidth=9;
 ctx.beginPath();ctx.moveTo(1167,GROUND);ctx.lineTo(1167,422);ctx.bezierCurveTo(1167,390,1189,380,1205,356);ctx.bezierCurveTo(1223,380,1245,390,1245,422);ctx.lineTo(1245,GROUND);ctx.stroke();
 for(const x of [1159,1253]){line(x,GROUND,x,415,'#192a33',6);for(let y=430;y<GROUND;y+=31){line(x-4,y,x+4,y,'#8b96806b',1)}}
 path([[1205,338],[1211,351],[1205,365],[1199,351]],'#b1ac86','#334750');
 if(room.gate){for(let x=1178;x<1241;x+=13){line(x,419,x,GROUND,'#718078',2.6);path([[x-3,432],[x,416],[x+3,432]],'#a9ad90')}line(1174,462,1239,462,'#818b78',2);glow(1205,473,38,'#d1cf9c1c');ellipse(1205,473,10,14,'#b5b790','#384d51');ellipse(1205,470,2,3,'#17282c');line(1205,472,1205,479,'#17282c',2)}else{glow(1205,510,90,'#c2dfb82b');ctx.fillStyle='#d5e4c0';ctx.font='22px Georgia';ctx.fillText('›',1200,535)}ctx.restore();
}
drawObject=function(o){
 // Retain the exact interaction anchors and add material detail, not visual clues to answers.
 if(o.type==='note'||o.type==='paper'){ctx.save();ctx.shadowColor='#d5ddbb';ctx.shadowBlur=9;oldObject(o);ctx.restore();return;}
 if(o.type==='stone'){
  const x=o.x,y=o.y;ctx.save();
  ellipse(x+2,y+2,40,7,'#00000028');
  for(let i=0;i<8;i++){const rx=x-30+i*8.5;line(rx,y+1+Math.sin(i)*1.5,rx+4,y-4-rand(i+5)*4,'#3b4c44',1.1)}
  const g=ctx.createLinearGradient(x-44,y-49,x+34,y+4);g.addColorStop(0,'#d6ddd5');g.addColorStop(.18,'#abb7af');g.addColorStop(.42,'#6d7d7f');g.addColorStop(.72,'#3f5057');g.addColorStop(1,'#1b2c34');
  path([[x-39,y-2],[x-43,y-19],[x-34,y-36],[x-14,y-46],[x+13,y-42],[x+29,y-25],[x+37,y-6],[x+22,y+3],[x-20,y+2]],g,'#13232a',2);
  path([[x-30,y-23],[x-16,y-39],[x-2,y-30],[x-12,y-12]],'#f1f5ee25');
  path([[x-7,y-41],[x+14,y-35],[x+21,y-19],[x+1,y-13]],'#bdcbc341');
  path([[x+9,y-17],[x+21,y-10],[x+15,y-2],[x+3,y-6]],'#8da09a2a');
  line(x-18,y-39,x-4,y-20,'#edf3ec3c',1.25);line(x-2,y-30,x+14,y-19,'#d5dfd83c',1.15);line(x-8,y-7,x+18,y-1,'#7c8f8f30',1.05);
  for(let i=0;i<28;i++)ellipse(x-28+rand(i)*55,y-6-rand(i+12)*25,.8,.48,'#d9e4d168');
  glow(x+1,y-18,48,'#d8e6db1d');ctx.restore();return;
 }
 if(o.type==='mushroom'){
  const x=o.x,y=o.y;ctx.save();
  ellipse(x,y+1,34,6,'#00000024');
  for(let i=0;i<6;i++){const rx=x-24+i*9;line(rx,y+1,rx-2,y-7-rand(i+8)*5,'#46594b',1.05)}
  const stem=ctx.createLinearGradient(x-11,y-46,x+11,y);stem.addColorStop(0,'#dde0c9');stem.addColorStop(.46,'#afb198');stem.addColorStop(.82,'#657565');stem.addColorStop(1,'#41564d');
  path([[x-10,y],[x-12,y-23],[x-8,y-46],[x+7,y-47],[x+12,y-24],[x+10,y]],stem,'#314641',1.25);
  const g=ctx.createLinearGradient(x-38,y-67,x+34,y-13);g.addColorStop(0,'#e7dcc3');g.addColorStop(.18,'#c5ad86');g.addColorStop(.42,'#8b7556');g.addColorStop(.73,'#51614f');g.addColorStop(1,'#273934');
  ctx.beginPath();ctx.moveTo(x-36,y-31);ctx.bezierCurveTo(x-28,y-70,x+24,y-74,x+36,y-31);ctx.bezierCurveTo(x+22,y-15,x-23,y-15,x-36,y-31);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#223632';ctx.lineWidth=1.3;ctx.stroke();
  for(let i=-11;i<=11;i++)line(x+i*2.4,y-31,x+i*.46,y-16,'#fff2c0a3',.85);
  for(let i=0;i<34;i++){const px=(rand(i)-.5)*49,py=-36-rand(i+4)*19;ellipse(x+px,y+py,1.25,.58,'#f7e8b68c')}
  for(let i=0;i<8;i++){const px=x-21+i*6;line(px,y-15,px+2.5,y-5,'#41584c92',.9)}
  glow(x,y-24,44,'#d0e0c21f');ctx.restore();return;
 }
 if(o.type==='flower'){
  const x=o.x,y=o.y;ctx.save();
  ellipse(x,y+1,20,3,'#00000022');
  for(let i=0;i<6;i++){const rx=x-13+i*5;line(rx,y+1,rx-1,y-6-rand(i+6)*4,'#4a6058',.95)}
  ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-6,y-18,x+6,y-35,x,y-57);ctx.strokeStyle='#70897a';ctx.lineWidth=2.4;ctx.stroke();
  for(let i=0;i<3;i++){
   ctx.beginPath();ctx.moveTo(x,y-19-i*8);ctx.quadraticCurveTo(x-12,y-24-i*5,x-17,y-13-i*2);ctx.strokeStyle='#5c7568';ctx.lineWidth=1.2;ctx.stroke();
   ctx.beginPath();ctx.moveTo(x,y-20-i*8);ctx.quadraticCurveTo(x+12,y-24-i*5,x+17,y-14-i*2);ctx.stroke();
  }
  for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.save();ctx.translate(x,y-55);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-15,-10,-9,-25,0,-32);ctx.bezierCurveTo(11,-21,13,-7,0,0);const g=ctx.createLinearGradient(0,-32,0,0);g.addColorStop(0,'#ffffff');g.addColorStop(.27,'#f2f5f5');g.addColorStop(.64,'#d5e2e2');g.addColorStop(1,'#6d9298');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#25474f';ctx.lineWidth=.9;ctx.stroke();line(0,-6,0,-25,'#ffffffa2',.62);ctx.restore();}
  ellipse(x,y-55,5.7,6.2,'#ded3a1','#70684c',.9);glow(x,y-55,31,'#e4efed38');ctx.restore();return;
 }
 if(o.type==='bench'){
  const x=o.x,y=o.y;ctx.strokeStyle='#8e9b91';ctx.lineWidth=2;for(const d of [-1,1]){ctx.beginPath();ctx.moveTo(x+d*39,y);ctx.bezierCurveTo(x+d*25,y-15,x+d*47,y-31,x+d*44,y-40);ctx.bezierCurveTo(x+d*42,y-51,x+d*29,y-48,x+d*34,y-40);ctx.stroke()}
  for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*14,y-21);ctx.bezierCurveTo(x+i*14-8,y-39,x+i*14+8,y-43,x+i*14,y-55);ctx.stroke()}
  line(x-43,y-23,x+43,y-23,'#bec6ad',3);line(x-40,y-19,x+40,y-19,'#4c635f',2);line(x-34,y-45,x+34,y-45,'#7f9288',1);return;
 }
 if(o.type==='lever'){
  const x=o.x,y=o.y;ctx.save();
  ellipse(x,y+2,35,5,'#00000028');
  const pedestal=ctx.createLinearGradient(x-34,y-20,x+34,y+6);pedestal.addColorStop(0,'#6f7f82');pedestal.addColorStop(.38,'#3d5158');pedestal.addColorStop(1,'#162730');
  path([[x-34,y+2],[x-24,y-20],[x+24,y-20],[x+34,y+2],[x+16,y+7],[x-16,y+7]],pedestal,'#93a59f',1.25);
  path([[x-18,y-20],[x-6,y-40],[x+7,y-40],[x+18,y-20]],'#20333b','#90a0982b',1);
  line(x-10,y-7,x+10,y-7,'#cad5c4',1.1);line(x-10,y-13,x+10,y-13,'#51655f',1.1);
  const hx=state.solved[3]?16:-16,hy=-34+Math.sin(clock*3.2)*.45;
  line(x,y-17,x+hx,y+hy,'#d9deca',4);line(x+1,y-17,x+hx+1,y+hy+1,'#65786f',1);
  ellipse(x+hx,y+hy,7,7,'#ece4bd','#566962',1);line(x+hx-3,y+hy-1.5,x+hx+2.6,y+hy+3.2,'#fff7cf6b',.72);
  glow(x,y-12,22,'#cad6d21c');glow(x+hx,y+hy,20,'#efe1b221');ctx.restore();return;
 }
 if(o.type==='bell'){
  const x=o.x,y=o.y;ctx.save();
  ellipse(x,y+2,46,7,'#00000022');
  const frame=ctx.createLinearGradient(x-48,y-10,x+48,y-170);frame.addColorStop(0,'#5a6a68');frame.addColorStop(.4,'#7a8d86');frame.addColorStop(1,'#25363e');
  line(x-36,y+1,x-36,y-154,5?frame:'#6a7c78',5.4);line(x+36,y+1,x+36,y-154,5?frame:'#6a7c78',5.4);line(x-36,y-154,x+36,y-154,'#7c8f89',5.4);
  for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(x+s*36,y-147);ctx.quadraticCurveTo(x+s*23,y-164,x+s*8,y-147);ctx.strokeStyle='#8c9c9550';ctx.lineWidth=1.1;ctx.stroke();ctx.beginPath();ctx.moveTo(x+s*30,y-56);ctx.quadraticCurveTo(x+s*18,y-42,x+s*10,y-56);ctx.stroke();}
  for(let yy=y-138;yy<y-6;yy+=18)line(x-35,yy,x+35,yy,'#94a39b22',.9);
  const chainTop=y-154;for(let i=0;i<6;i++){ellipse(x,chainTop+12+i*8,2.5,3.2,'#cdbd95','#5a6a60',.8)}
  const bell=ctx.createLinearGradient(x-24,y-123,x+24,y-67);bell.addColorStop(0,'#f0ead2');bell.addColorStop(.23,'#d7d7c2');bell.addColorStop(.55,'#8d9c95');bell.addColorStop(1,'#41555b');
  path([[x-22,y-79],[x-18,y-112],[x,y-126],[x+18,y-112],[x+22,y-79],[x+30,y-71],[x-30,y-71]],bell,'#35484f',1.5);
  for(let i=0;i<5;i++)line(x-18+i*9,y-108,x-14+i*9,y-76,'#fff0b45f',.82);
  line(x-21,y-73,x+21,y-73,'#f0e0a6',1.1);
  ellipse(x,y-72,6,6,'#f3e3b2','#4e615c',1);line(x,y-69,x,y-29,'#c2ac80',2.2);ellipse(x,y-25,4.3,5.5,'#dccda0');
  path([[x-45,y+2],[x-37,y-10],[x+37,y-10],[x+45,y+2],[x+25,y+5],[x-25,y+5]],'#22343b','#70817b',1.1);
  glow(x,y-84,36,'#ead9a82a');ctx.restore();return;
 }
 ctx.save();ctx.shadowColor='#020910';ctx.shadowBlur=4;oldObject(o);ctx.restore();
 if(o.type==='lamp'){const x=o.x,y=o.y;for(const d of [-1,1]){ctx.beginPath();ctx.moveTo(x,y-65);ctx.bezierCurveTo(x+d*18,y-81,x+d*18,y-98,x+d*8,y-105);ctx.strokeStyle='#8a9c8c';ctx.lineWidth=1;ctx.stroke()}line(x-9,y-113,x+9,y-113,'#bec6a17d',1);line(x-7,y-101,x+7,y-101,'#bec6a17d',1)}
};
const originalRender=render;
render=function(){originalRender();if(!started)return;
 // Low drifting mist and edge silhouettes add depth without covering letters or targets.
 ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<3;i++){const x=(clock*7+i*440)%(W+400)-200;const g=ctx.createRadialGradient(x,620,0,x,620,260);g.addColorStop(0,'#8dbcc311');g.addColorStop(1,'transparent');ctx.save();ctx.translate(0,565);ctx.scale(1,.23);ctx.fillStyle=g;ctx.fillRect(x-270,350,540,540);ctx.restore()}ctx.restore();
 ctx.fillStyle='#030911';for(let i=0;i<12;i++){const x=i<6?i*11:W-(i-6)*11;path([[x,720],[x-12,654+rand(i)*40],[x+4,676],[x+15,641+rand(i+2)*35],[x+17,720]],'#030911');}
};
