'use strict';
// The new journey is additive: chapter I saves and custom controls survive.
roomNames.push('Das windige Ödland','Boons Unterschlupf','An der Grenze','Die Moosruinen','Die warmen Quellen','Der Sporenhain','Das Herz aus Glut','Die letzte Wegkarte');
notes.push(
 ['Spuren im Sand','Öffne die Windlaterne neben dem Felsen. Die Windlaterne auf dem Felsen bleibt dunkel.','neben'],
 ['Ein Reisender in Not','Boon wartet in der Höhle. Besiege die Sandwürmer vor ihm. Er zeigt dir danach den Weg.','Er'],
 ['Die Wächterin','Hornet greift nach ihrem Sprung an. Weiche aus und triff sie erst nach ihrem Angriff.','nach'],
 ['Ein Weg durch das Moos','Berühre die Glocke über dem Tor mit deinem Nagel. Schlage nach oben.','über'],
 ['Unter der Oberfläche','Tauche unter den Bogen. Nimm die Muschel, nicht die Muschelschale. Bringe sie zur Steinschale am Ufer.','Muschel'],
 ['Lichter im Pilzgarten','Zünde beide Pilzlampen an. Öffne erst danach das Tor mit dem Hebel.','beide'],
 ['Über dem Feuer','Lava kostet Masken. Springe über die Glut und schlage im Fall nach unten auf den Panzerkäfer. Sein Panzer trägt dich weiter.','unten'],
 ['Die Karte der Reisenden','Cornifer sitzt neben Boon. Er hat den Schlüssel. Bitte ihn darum und öffne die Kartentruhe.','Er']
);
function journeyFields(){state.maxHealth??=5;state.maskPieces??=0;state.shards??=[];state.journey??={};state.solved.length=Math.max(state.solved.length,14);for(let i=0;i<14;i++)state.solved[i]??=false;}
journeyFields();
if(!prefs.journeyControls){if(prefs.keys.heal==='KeyD')prefs.keys.heal='KeyE';prefs.journeyControls=true;}
for(const name of ['travellers','wasteland']){const img=new Image();img.src='assets/'+name+'.png';art[name]=img;}
let areaTime=0,abilityTime=0;
const chapterTitle=title;
function travelMenu(inTitle){
 const d=$('overlay').querySelector('.buttons');d.innerHTML='';d.className='buttons travel-menu';
 addButtons([['Zur Wüstenreise',startJourney],['Zu den alten Höhlen',()=>{state.room=0;begin(false);}],['Weiterspielen',()=>started?close():begin(false),true],['Einstellungen',()=>settings(inTitle)]]);
}
title=function(){chapterTitle();const panel=$('overlay').querySelector('.intro');if(panel)panel.textContent='Jenseits des Sandes wartet Hallownest. Eine Reise mit Boon, Hornet und verborgenen Wegen.';travelMenu(true);};
function startJourney(){journeyFields();state.room=6;started=true;startAudio();loadRoom(6);close();$('hud').hidden=false;$('controls').hidden=false;message('Jenseits des Sandes','Quirrel folgt dem Wind nach Hallownest. Im Sand entdeckt er eine Nachricht.\n\nPfeile: bewegen · Leertaste: springen · A: schlagen · W: sprinten · E halten: heilen · S: Windstoss.\n\n↑ + A: nach oben schlagen. In der Luft ↓ + A: Pogo. Lies die Wegzeichen mit ↑.');}
const chapterBegin=begin;
begin=function(reset){chapterBegin(reset);journeyFields();updateHud();};
const chapterPause=pause;
pause=function(){chapterPause();travelMenu(false);};
const chapterTasks=tasks;
tasks=function(){if(state.room<6)return chapterTasks();message('Deine Aufgabe',state.journey.complete?'Die Reisenden sind vereint. Erkunde die Wege und sammle weitere Maskenstücke.':notes[state.room][1]);};
const chapterRead=readNote;
readNote=function(){if(state.room<6)return chapterRead();const n=state.room;if(!state.read.includes(n))state.read.push(n);save();const text=notes[n][1]+(prefs.reading==='mehr'?'\n\nLies den Hinweis noch einmal in Ruhe. Welches kleine Wort bestimmt deinen nächsten Schritt?':'');message(notes[n][0],text);addButtons([['Lesehilfe',()=>{const el=$('overlay').querySelector('.note');el.innerHTML=el.textContent.replace(notes[n][2],'<mark>'+notes[n][2]+'</mark>');}]]);};
const chapterLoad=loadRoom;
loadRoom=function(n){journeyFields();chapterLoad(n);areaTime=3.8;if(n<6)return;
 room.objects=[obj('note',210,GROUND,'Wegzeichen lesen')];room.gate=!state.solved[n];
 const j=state.journey;
 if(n===6){room.platforms.push({x:510,y:495,w:190,h:23});room.objects.push(obj('windlamp',430,GROUND,'Windlaterne öffnen',{id:'near'}),obj('windlamp',590,495,'Windlaterne öffnen',{id:'above'}));}
 if(n===7){room.objects.push(obj('boon',855,GROUND,'Mit Boon sprechen'),obj('bench',405,GROUND,'Ausruhen'));room.enemies=[worm(565,470,690),worm(710,620,810)];}
 if(n===8&&!j.hornet)room.boss={kind:'hornet',x:850,y:GROUND-90,w:44,h:90,vx:0,vy:0,t:1.2,phase:'rest',hp:5,maxHp:5,hit:0};
 if(n===9){room.objects.push(obj('highbell',790,400,'Mit ↑ + A anschlagen'));room.platforms.push({x:425,y:520,w:135,h:24},{x:620,y:455,w:130,h:24});}
 if(n===10){room.water={x:370,y:600,w:550,bottom:674};room.platforms=[{x:0,y:GROUND,w:370,h:120},{x:370,y:674,w:550,h:50},{x:920,y:GROUND,w:360,h:120}];room.objects.push(obj('shell',565,660,'Muschel aufnehmen',{item:'Muschel'}),obj('shell',765,660,'Muschelschale aufnehmen',{item:'Muschelschale'}),obj('basin',1005,GROUND,'Fund in die Steinschale legen'));}
 if(n===11){room.objects.push(obj('sporelamp',430,GROUND,'Pilzlampe anzünden',{id:'left'}),obj('sporelamp',780,GROUND,'Pilzlampe anzünden',{id:'right'}),obj('journeylever',1000,GROUND,'Tor öffnen'));}
 if(n===12){room.lava={x:410,w:510,y:GROUND-4};room.platforms.push({x:450,y:510,w:120,h:24},{x:695,y:440,w:110,h:24},{x:880,y:520,w:110,h:24});room.enemies=[{kind:'pogo',x:615,y:520,w:62,h:36,hp:999,dir:1,t:0,hit:0}];room.objects.push(obj('seal',1030,GROUND,'Wegzeichen aktivieren'));}
 if(n===13){room.gate=true;room.objects.push(obj('bench',400,GROUND,'Ausruhen'),obj('cornifer',660,GROUND,'Cornifer um den Schlüssel bitten'),obj('boon',820,GROUND,'Mit Boon sprechen'),obj('journeychest',1000,GROUND,'Kartentruhe öffnen'));}
 const shardPositions={6:[630,495],7:[1060,GROUND],9:[665,455],10:[835,660],11:[605,470],12:[740,440]};
 if(n===11)room.platforms.push({x:385,y:535,w:105,h:22},{x:540,y:470,w:145,h:22});
 if(shardPositions[n]&&!state.shards.includes(n)){const [x,y]=shardPositions[n];room.objects.push(obj('shard',x,y,'Maskenstück sammeln',{id:n}));}
 updateHud();save();
};
function worm(x,min,max){return{kind:'worm',x,y:GROUND-32,w:58,h:32,hp:2,dir:-1,t:0,hit:0,min,max};}
const chapterHud=updateHud;
updateHud=function(){chapterHud();$('geo').textContent+='   ·   '+(state.maskPieces||0)+'/3 Maskenstücke';};
const chapterInteract=interact;
interact=function(){const o=nearest();if(!o)return;
 if(o.type==='shard'){if(state.shards.includes(o.id))return;state.shards.push(o.id);state.maskPieces++;room.objects=room.objects.filter(x=>x!==o);if(state.maskPieces===3){state.maskPieces=0;state.maxHealth++;state.health=state.maxHealth;message('Eine neue Maske','Drei Maskenstücke werden zu einer ganzen Maske. Du hast jetzt '+state.maxHealth+' Lebenspunkte.');}else notify('Maskenstück gefunden · '+state.maskPieces+'/3');fx('good');updateHud();save();return;}
 if(state.room<6)return chapterInteract();
 const j=state.journey;
 switch(o.type){
 case'windlamp':if(o.id==='near')solve();else message('Der Wind dreht sich','Die Laterne auf dem Felsen glimmt kurz. Lies noch einmal, welche Laterne du öffnen sollst.');break;
 case'boon':if(state.room===7){if(j.boon){message('Boon','Da bist du ja wieder! Der Weg bleibt offen.');}else if(room.enemies.some(e=>e.hp>0)){message('Boon','Die Sandwürmer versperren den Eingang. Hilfst du mir?');}else{j.boon=true;solve();message('Boon','Danke, Wanderer. Setz dich zu mir. Der Wind wird bald leiser.\n\nHinter dem Tor wacht Hornet. Sei vorsichtig: Ihre Nadel ist schnell.');}}else message('Boon','Da bist du ja wieder! Cornifer hat unsere Reise auf seiner Karte festgehalten.');break;
 case'highbell':notify('Mit dem Nagel nach oben schlagen: ↑ halten und A drücken.');break;
 case'shell':state.inventory=state.inventory.filter(x=>!['Muschel','Muschelschale'].includes(x));state.inventory.push(o.item);notify(o.item+' im Rucksack.');save();break;
 case'basin':if(state.inventory.includes('Muschel'))solve();else message('Die Schale bleibt still','Gesucht ist die Muschel. Lies das Wort bis zum Ende.');break;
 case'sporelamp':j['lamp_'+o.id]=true;notify('Eine Pilzlampe leuchtet.');save();break;
 case'journeylever':if(j.lamp_left&&j.lamp_right)solve();else message('Noch kein Weg','Im Hinweis steht, wie viele Lampen leuchten müssen.');break;
 case'seal':solve();break;
 case'cornifer':j.key=true;message('Cornifer','Ah, Quirrel! Boon hat mir von deiner Reise erzählt.\n\nHier ist der Schlüssel zur Kartentruhe. Unsere Wege stehen nun auf derselben Karte.');save();break;
 case'journeychest':if(!j.key)message('Eine verschlossene Truhe','Wer hat laut Nachricht den Schlüssel?');else{j.complete=true;state.solved[13]=true;save();message('Die Wege sind verbunden','Du hast Boon geholfen, Hornet getroffen und die verborgenen Wege gefunden.\n\nCornifers Karte gehört nun dir. Du kannst alle Gebiete weiter erkunden und fehlende Maskenstücke sammeln.');}break;
 default:chapterInteract();
 }
};
const chapterAttack=attack;
attack=function(){if(player.attackCD>0)return;player.attackDir=keys[prefs.keys.down]&&!player.onGround?'down':keys[prefs.keys.up]?'up':'side';chapterAttack();};
function inStrike(e){const dx=e.x+e.w/2-(player.x+17),dy=e.y+e.h/2-(player.y+30);return player.attackDir==='up'?Math.abs(dx)<58&&dy<5&&dy>-135:player.attackDir==='down'?Math.abs(dx)<60&&dy>-5&&dy<125:Math.abs(dx)<120&&Math.abs(dy)<75&&Math.sign(dx)===player.face;}
resolveAttack=function(){fx('hit');const b=room.boss;if(b&&b.hp>0&&inStrike(b)){if(b.phase==='tired'){b.hp--;b.hit=.3;gainEnergy();if(player.attackDir==='down')pogo();if(b.hp<=0){room.boss=null;if(b.kind==='hornet'){state.journey.hornet=true;solve();message('Eine bekannte Maske','Hornet hält inne. Ihr Blick fällt auf Quirrels Maske.\n\nSie senkt ihre Nadel und verschwindet zwischen den Felsen. Der Weg nach Hallownest ist frei.');}else{state.guardian=true;solve();}}}else notify('Warte, bis der Angriff vorbei ist.');}
 for(const e of room.enemies){if(e.hp<=0||!inStrike(e))continue;if(e.kind==='pogo'){if(player.attackDir==='down'){pogo();e.hit=.2;}continue;}e.hp--;e.hit=.25;gainEnergy();if(player.attackDir==='down')pogo();if(!e.hp){state.geo+=3;}}
 for(const o of room.objects){if(o.type==='highbell'&&player.attackDir==='up'&&Math.abs(o.x-player.x-17)<60&&player.y+30-o.y>0&&player.y+30-o.y<140)solve();}updateHud();save();
};
function pogo(){player.vy=-670;player.onGround=false;player.jumpBuffer=0;notify('Pogo!');}
function useAbility(){if(abilityTime>0||!player)return;if(state.energy<30){notify('30% Energie nötig. Triff Gegner, um Energie zu sammeln.');return;}state.energy-=30;abilityTime=.45;player.dash=.23;player.dashCD=.8;player.inv=Math.max(player.inv,.25);notify('Windstoss');updateHud();save();}
const chapterUpdate=update;
update=function(dt){const active=!overlay&&room;if(active){areaTime=Math.max(0,areaTime-dt);abilityTime=Math.max(0,abilityTime-dt);}
 // The base engine moves common enemies; retain each new enemy's own patrol range.
 const oldEnemies=room?.enemies;const special=oldEnemies?.filter(e=>e.kind)||[];
 const hornet=room?.boss?.kind==='hornet'?room.boss:null;
 const priorRoom=room;chapterUpdate(dt);if(room!==priorRoom)return;
 
 if(!active||!player||overlay)return;
 const p=player;
 for(const e of special){if(e.hp<=0)continue;e.t+=dt;e.hit-=dt;if(e.kind==='worm'){e.x+=e.dir*65*dt;if(e.x<e.min)e.dir=1;if(e.x>e.max)e.dir=-1;if(Math.abs(e.x-p.x)<45&&Math.abs(e.y-p.y)<55)damage(1);}}
 if(hornet){const b=hornet;b.t-=dt;b.hit-=dt;
 if(b.phase==='rest'&&b.t<=0){b.phase='wind';b.t=.6;}
 else if(b.phase==='wind'&&b.t<=0){b.phase='jump';b.vy=-560;b.vx=(Math.max(350,Math.min(1050,p.x))-b.x)*1.25;}
 else if(b.phase==='jump'){b.x+=b.vx*dt;b.vy+=1300*dt;b.y+=b.vy*dt;if(b.y+b.h>=GROUND){b.y=GROUND-b.h;b.phase='lunge';b.t=.34;b.vx=(p.x<b.x?-1:1)*660;}}
 else if(b.phase==='lunge'){b.x=Math.max(300,Math.min(1090,b.x+b.vx*dt));if(b.t<=0){b.phase='tired';b.t=2.3;}}
 else if(b.phase==='tired'&&b.t<=0){b.phase='rest';b.t=1;}
 if(Math.abs(b.x-p.x)<44&&Math.abs(b.y-p.y)<70)damage(2);}
 if(room.lava&&p.x+p.w>room.lava.x&&p.x<room.lava.x+room.lava.w&&p.y+p.h>=room.lava.y){damage();p.x=330;p.y=GROUND-p.h;p.vy=0;p.inv=1.2;notify('Die Glut ist heiss. Nutze die Plattformen und den Pogo.');}
};
const chapterScenery=scenery;
scenery=function(){if(state.room>=6&&state.room<=8&&loaded('wasteland')){ctx.drawImage(art.wasteland,0,0,W,GROUND/.716);ctx.fillStyle='#0b13282a';ctx.fillRect(0,0,W,H);for(let i=0;i<45;i++){const x=(rand(i)*W+clock*95)%W,y=rand(i+30)*580;line(x,y,x+11,y-2,'#e8c89f35',1);}return;}chapterScenery();if(state.room===9){ctx.fillStyle='#31491940';ctx.fillRect(0,0,W,H);for(let i=0;i<18;i++){const x=i*79;line(x,0,x+Math.sin(i)*40,110+rand(i)*230,'#294b3c',3);}}
 if(state.room===12){ctx.fillStyle='#94332350';ctx.fillRect(0,0,W,H);glow(660,650,580,'#ff792e44');for(let i=0;i<40;i++)ellipse(rand(i)*W,680-(clock*30+rand(i+4)*680)%680,1,2,'#f9a65d88');}
 if(room?.water&&started)drawPool(room.water);
 if(room?.lava&&started){const q=room.lava;ctx.fillStyle='#d94c1b';ctx.fillRect(q.x,q.y,q.w,110);for(let i=0;i<26;i++){const x=q.x+i*20;ellipse(x,q.y+4+Math.sin(clock*3+i)*4,16,5,'#ffc55c');}glow(660,650,280,'#f66a2830');}
};
const chapterGate=drawGate;
drawGate=function(){if(state.room<6)return chapterGate();if(state.room===13)return;ctx.save();const x=1200;line(x-36,GROUND,x-36,410,'#7c8274',7);line(x+36,GROUND,x+36,410,'#7c8274',7);ctx.beginPath();ctx.arc(x,410,36,Math.PI,0);ctx.strokeStyle='#9b9e84';ctx.lineWidth=7;ctx.stroke();if(room.gate)for(let i=-2;i<=2;i++)line(x+i*12,414,x+i*12,GROUND,'#7e8d80',3);else glow(x,500,80,'#d1dbb333');ctx.restore();};
// Three separated, painted character silhouettes from a transparent atlas.
function traveller(kind,x,y,height=120,face=1){if(!loaded('travellers'))return;const img=art.travellers;const [sx,sy,sw,sh]=({cornifer:[20,150,590,580],boon:[680,0,700,733],hornet:[1370,0,733,733]})[kind];ctx.save();ctx.translate(x,y);ctx.scale(face,1);const bob=Math.sin((player?.animTime||0)*1.8)*.5;if(kind==='hornet'){const phase=room?.boss?.phase;if(phase==='wind')ctx.scale(1.04,.91);if(phase==='lunge')ctx.rotate(face*.17);if(phase==='jump')ctx.rotate(-face*.09);spriteStrips(img,[sx,sy,sw,sh,sx+sw/2,sy+sh],height/sh,phase==='lunge'?3:1.2,player?.animTime||0);}else ctx.drawImage(img,sx,sy,sw,sh,-height*sw/sh/2,-height+bob,height*sw/sh,height);ctx.restore();}
drawCornifer=function(x,y){traveller('cornifer',x,y,119,-1);};
const chapterObject=drawObject;
drawObject=function(o){const x=o.x,y=o.y;
 if(o.type==='boon'){traveller('boon',x,y,174);return;}
 if(o.type==='windlamp'||o.type==='sporelamp'){chapterObject({...o,type:'lamp',id:'journey'});const lit=o.type==='windlamp'?state.solved[6]:state.journey['lamp_'+o.id];if(lit)glow(x,y-100,75,'#cfeeb45a');return;}
 if(o.type==='journeylever'){chapterObject({...o,type:'lever'});return;}
 if(o.type==='journeychest'){chapterObject({...o,type:'chest'});return;}
 if(o.type==='shard'){ctx.save();ctx.translate(x,y-20+Math.sin(clock*2)*3);glow(0,0,40,'#f0e4bc33');path([[-11,-17],[-4,-12],[5,-18],[14,-9],[8,11],[-7,16],[-14,0]],'#e6e2cd','#8599a0',1);ellipse(-4,-1,2.5,5,'#23323b');line(4,-10,1,10,'#667c83',1);ctx.restore();return;}
 if(o.type==='highbell'){line(x,y-60,x,y-25,'#b2baa0',2);path([[x-18,y],[x-12,y-25],[x,y-32],[x+12,y-25],[x+18,y]],'#bfc4a7','#48595e');return;}
 if(o.type==='shell'){ctx.save();ctx.translate(x,y-10);ctx.fillStyle=o.item==='Muschel'?'#bcccca':'#9aacae';ctx.beginPath();ctx.arc(0,0,18,Math.PI,Math.PI*2);ctx.lineTo(0,8);ctx.closePath();ctx.fill();for(let i=-2;i<=2;i++)line(0,7,i*6,-12,'#486d78',1);if(o.item==='Muschel')ellipse(1,-2,4,3,'#e5dcad');ctx.restore();return;}
 if(o.type==='basin'){ellipse(x,y-15,32,12,'#617e7b','#b1c2a8');ellipse(x,y-17,25,7,'#183943');return;}
 if(o.type==='seal'){glow(x,y-38,55,'#bdded441');path([[x,y-65],[x+19,y-38],[x,y-12],[x-19,y-38]],'#b5c8b3','#d2e5c5');return;}
 chapterObject(o);
};
const chapterEnemy=drawEnemy;
drawEnemy=function(e,boss=false){if(e.kind==='hornet'){ctx.save();if(e.phase==='lunge'){line(e.x-80,e.y+40,e.x+100,e.y+40,'#f5e3d8a0',2);}traveller('hornet',e.x+22,e.y+e.h,150,player.x<e.x?1:-1);ctx.restore();ctx.textAlign='center';ctx.font='17px Georgia';ctx.fillStyle='#e0c6bd';ctx.fillText(e.phase==='tired'?'H O R N E T · ERSCHÖPFT':'H O R N E T',640,146);ctx.fillStyle='#593b45';ctx.fillRect(505,160,270,4);ctx.fillStyle='#e0b3a1';ctx.fillRect(505,160,270*e.hp/e.maxHp,4);ctx.textAlign='start';return;}
 if(e.kind==='worm'){for(let i=4;i>=0;i--){const x=e.x+i*11,y=e.y+18+Math.sin(e.t*8-i)*3;ellipse(x,y,12,13,e.hit>0?'#e1d9b3':'#88735a','#302b2d');line(x-4,y+7,x-9,y+17,'#b4a184',2);}ellipse(e.x+5,e.y+13,3,2,'#f1b86f');return;}chapterEnemy(e,boss);};
const chapterArc=drawAttackArc;
drawAttackArc=function(){if(player?.attackDir!=='up'&&player?.attackDir!=='down')return chapterArc();if(player.attackDir==='down'){if(player.attack<=.08||player.attack>.28)return;const k=(.28-player.attack)/.2;ctx.save();ctx.globalAlpha=Math.sin(k*Math.PI)*.65;line(player.x+17,player.y+60,player.x+17,player.y+110,'#eaf4de',3);ctx.restore();return;}if(player.attack<=.08||player.attack>.28)return;ctx.save();ctx.translate(player.x+17,player.y+30);ctx.rotate(player.attackDir==='up'?-Math.PI/2:Math.PI/2);const q=(.28-player.attack)/.2;ctx.beginPath();ctx.arc(0,0,80,-1.2+q*2-.7,-1.2+q*2);ctx.strokeStyle='#eff4db';ctx.lineWidth=4;ctx.stroke();ctx.restore();};
const chapterRender=render;
render=function(){chapterRender();if(!started)return;if(player.swimming){ctx.strokeStyle='#b1d9dc66';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(player.x+17,player.y+45,32,8,0,0,Math.PI*2);ctx.stroke();}if(areaTime>0&&!overlay){ctx.save();ctx.globalAlpha=Math.min(1,areaTime,3.8-areaTime);ctx.textAlign='center';ctx.shadowColor='#000';ctx.shadowBlur=18;ctx.fillStyle='#ede4ce';ctx.font='36px Georgia';ctx.fillText(roomNames[state.room],W/2,245);ctx.font='12px Georgia';ctx.fillText(state.room>=6?'DIE REISE NACH HALLOWNEST':'DIE VERGESSENEN HÖHLEN',W/2,275);ctx.restore();}};
title();save();
