'use strict';
// The connected overworld and subterranean routes. Old chapters stay intact.
const EXP_START=14;
const zones=[
 ['Desolate Wastes · Grauer Sand','sand',null,15,'Wind über dem Sand','Öffne die Laterne neben dem Felsen. Die Laterne auf dem Felsen bleibt geschlossen.','neben'],
 ['Desolate Wastes · Die Höhlenmündung','sand',14,16,'Unter der Oberfläche','Unter dem grauen Sand beginnt der Moosboden. Steige durch den Eingang hinab – oder erkunde die Seitenhöhle.','Seitenhöhle'],
 ['Desolate Wastes · Boons Rast','sand',15,17,'Ein alter Bekannter','Boon wartet hinter den Käfern. Hilf ihm und sprich danach mit ihm.','danach'],
 ['Desolate Wastes · Der geteilte Wind','sand',16,18,'Vier Zeichen','Der Wind führt nach rechts. Vier Bosszeichen öffnen den Tunnel. Der Eingang zur Heissen Asche liegt unter dir.','Vier'],
 ['Der Tunnel nach Hallownest','stone',17,null,'Am Ende des Windes','Hornet bewacht den Tunnel. Weiche ihrem Sprung und ihrer Nadel aus. Triff sie nach ihrem Angriff. Sprich danach mit ihr und öffne Cornifers Kartentruhe.','danach'],
 ['Moosboden · Die Wurzeltreppe','moss',null,20,'Die Wurzeln','Der Wurm schiesst Kugeln. Springe über sie und folge dem Weg nach rechts.','rechts'],
 ['Moosboden · Die kleinen Teiche','moss',19,21,'Eine ganze Muschel','Hole die Muschel unter dem Wasser. Die Muschelschale bleibt liegen. Lege die Muschel in die Schale am Ufer.','Muschel'],
 ['Moosboden · Das Blubberbecken','moss',20,22,'Der Blubberfisch','Bleibe am Ufer, wenn der Fisch springt. Locke ihn an Land. Nur dort kannst du ihn verletzen.','Land'],
 ['Moosboden · Der Wurzelirrgang','moss',21,30,'Die Wurzelpforte','Betätige zuerst den unteren, dann den oberen Wurzelschalter. Erst dann öffnet sich die Pforte im Irrgang.','unteren'],
 ['Moosboden · Der Wurzelschacht','moss',30,null,'Zurück zum Himmel','Der Ausgang führt nach oben zu Boon. Folge danach dem Wind an der Oberfläche.','oben'],
 ['Heisse Asche · Der Abstieg','ash',null,25,'Unter der Asche','Der lange Käfer schlägt von oben. Weiche zur Seite aus, wenn er ausholt.','Seite'],
 ['Heisse Asche · Die heissen Becken','ash',24,26,'Zwei Ventile','Das Wasser ist heiss. Schliesse beide Ventile und ziehe danach den Hebel. Ein Nebengang zweigt links ab.','links'],
 ['Heisse Asche · Das Skorpionnest','ash',25,27,'Der Giftstachel','Aus der Ferne spritzt er Gift. Aus der Nähe beisst und sticht er. Nach seinem Angriff kannst du ihn treffen.','Nach'],
 ['Heisse Asche · Die Kristalladern','ash',26,28,'Die Kristallglocken','Läute die rechte Glocke vor der linken. Ziehe erst danach den Hebel.','vor'],
 ['Heisse Asche · Die alte Schmiede','ash',27,29,'Der Schläger','Erst schlägt er auf den Boden. Dann wirft er die Keule. Sie fliegt zurück! Triff den roten Draht, wenn seine Brust offen ist.','zurück'],
 ['Heisse Asche · Der Aufstieg','ash',28,null,'Wieder an die Luft','Steige nach oben. Folge dort dem Wind nach rechts bis zum Tunnel nach Hallownest.','rechts'],
 ['Moosboden · Gumpers Nest','moss',22,23,'Der Gumper','Er springt auf deinen Platz. Laufe nach seinem Absprung weiter. Nach der Landung ist er kurz müde.','nach'],
 ['Desolate Wastes · Die Seitenhöhle','sand',null,null,'Verborgene Wege','Diese Seitenhöhle verbindet Oberfläche und Moosboden. Suche den sicheren Pfad zwischen den Käfern.','Pfad'],
 ['Heisse Asche · Der Umweg','ash',null,null,'Der entriegelte Gang','Ziehe den Hebel, damit sich der Nebengang zur Kristallader öffnet.','Hebel']
];
for(const z of zones){roomNames.push(z[0]);notes.push([z[4],z[5],z[6]]);}
function expFields(){journeyFields();state.wastes??={bosses:[],dead:[],flags:{},checkpoint:14,seen:[],shards:[]};state.wastes.flags??={};state.wastes.dead=[];}
expFields();
function isExp(){return state.room>=EXP_START;}
function zone(){return zones[state.room-EXP_START];}
function enemy(type,x,y=GROUND,extra={}){const size=[[50,34],[44,44],[90,40],[39,40],[70,53],[68,82],[43,40],[85,48],[93,62],[75,52]][type-1];return{kind:'custom',type,id:state.room+':'+type+':'+x,x,y:y-size[1],homeX:x,homeY:y-size[1],w:size[0],h:size[1],hp:type===9?4:3,dir:-1,t:0,timer:1.4,phase:'idle',hit:0,vx:0,vy:0,angry:false,...extra};}
function boss(kind,x,y,w,h,hp){return{kind,x,y,w,h,hp,maxHp:hp,t:1.3,phase:'rest',attackIndex:0,hit:0,vx:0,vy:0};}
function exitObj(x,label,to,spawn=110){return obj('passage',x,GROUND,label,{to,spawn});}
const beforeExpLoad=loadRoom;
loadRoom=function(n){const chapterLabel=$('hud').querySelector('.area small');if(chapterLabel)chapterLabel.textContent=n<6?'KAPITEL I · ALTE HÖHLEN':'KAPITEL II · WÜSTENREISE';if(n<EXP_START)return beforeExpLoad(n);expFields();state.room=n;if(!state.visited.includes(n))state.visited.push(n);if(!state.wastes.seen.includes(n))state.wastes.seen.push(n);
 player={x:110,y:GROUND-60,w:34,h:60,vx:0,vy:0,face:1,onGround:true,attack:0,attackCD:0,dash:0,dashCD:0,roll:0,rollCD:0,rollFace:1,inv:0,heal:0,coyote:0,jumpBuffer:0,animTime:0};
 room={platforms:[{x:0,y:GROUND,w:W,h:130}],objects:[obj('note',185,GROUND,'Wegzeichen lesen')],enemies:[],particles:[],shots:[],boss:null,gate:false,water:null,lava:null,exp:true};
 const f=state.wastes.flags;
 if(n===14){room.platforms.push({x:470,y:490,w:190,h:22});room.objects.push(obj('expLamp',385,GROUND,'Windlaterne öffnen',{correct:true}),obj('expLamp',560,490,'Windlaterne öffnen',{correct:false}),obj('bench',260,GROUND,'Ausruhen'));room.enemies.push(enemy(1,860,390));}
 if(n===15){room.objects.push(exitObj(600,'Zum Moosboden hinabsteigen',19),obj('passage',980,GROUND,'Die Seitenhöhle betreten',{to:31,spawn:140}));room.enemies.push(enemy(2,900,280),enemy(1,1090));}
 if(n===16){room.objects.push(obj('boon',850,GROUND,'Mit Boon sprechen'),obj('bench',390,GROUND,'Ausruhen'));room.enemies.push(enemy(4,580),enemy(9,1010));}
 if(n===17){room.objects.push(exitObj(610,'Zur Heissen Asche hinabsteigen',24),obj('bench',350,GROUND,'Ausruhen'));room.enemies.push(enemy(10,940,390));}
 if(n===18){if(!f.hornetDefeated){f.complete=false;room.boss=boss('hornet',865,GROUND-110,60,110,5);room.gate=true;notify('Hornet versperrt den Weg. Weiche aus und triff sie nach ihrem Angriff.');}else{room.objects.push(obj('expHornet',600,GROUND,'Mit Hornet sprechen'),obj('cornifer',790,GROUND,'Mit Cornifer sprechen'),obj('finalMap',1010,GROUND,'Kartentruhe öffnen'));}}
 if(n===19){room.objects.push(exitObj(55,'Zur Oberfläche aufsteigen',15,640));room.platforms.push({x:380,y:522,w:180,h:24},{x:730,y:470,w:170,h:24},{x:980,y:430,w:135,h:22});room.enemies.push(enemy(3,1080),enemy(1,530,522));}
 if(n===20){room.water={x:370,y:600,w:480,bottom:674};room.platforms=[{x:0,y:GROUND,w:370,h:140},{x:370,y:674,w:480,h:50},{x:850,y:GROUND,w:430,h:140}];room.objects.push(obj('expShell',530,665,'Muschel aufnehmen',{item:'Muschel'}),obj('expShell',710,665,'Muschelschale aufnehmen',{item:'Muschelschale'}),obj('expBasin',965,GROUND,'Muschel ablegen'));room.enemies.push(enemy(4,1070),enemy(2,220));}
 if(n===21){room.water={x:660,y:600,w:450,bottom:674};room.platforms=[{x:0,y:GROUND,w:660,h:140},{x:660,y:674,w:450,h:50},{x:1110,y:GROUND,w:170,h:140}];if(!state.wastes.bosses.includes('fish'))room.boss=boss('fish',830,584,124,80,6);}
 if(n===22){room.platforms.push({x:290,y:500,w:160,h:22},{x:740,y:450,w:150,h:22});room.enemies.push(enemy(1,520),enemy(4,1020));room.objects.push(obj('expLever',360,GROUND,'Wurzelschalter betätigen',{id:'rootLow'}),obj('expLever',820,450,'Wurzelschalter betätigen',{id:'rootHigh'}));}
 if(n===23){room.objects.push(exitObj(1030,'Zu Boons Rast aufsteigen',16,450));room.enemies.push(enemy(5,580),enemy(1,860,360),enemy(2,1030,GROUND));room.objects.push(obj('bench',310,GROUND,'Ausruhen'));}
 if(n===24){room.objects.push(exitObj(320,'Zur Oberfläche aufsteigen',17,660));room.enemies.push(enemy(6,850),enemy(1,1050));}
 if(n===25){room.water={x:435,y:600,w:410,bottom:674,hot:true};room.platforms=[{x:0,y:GROUND,w:435,h:140},{x:435,y:674,w:410,h:50},{x:845,y:GROUND,w:435,h:140},{x:495,y:490,w:110,h:23},{x:695,y:465,w:110,h:23}];room.objects.push(obj('passage',150,GROUND,'Dem Nebengang folgen',{to:32,spawn:1040}),obj('valve',350,GROUND,'Linkes Ventil schliessen',{id:'valveL'}),obj('valve',910,GROUND,'Rechtes Ventil schliessen',{id:'valveR'}),obj('expLever',1080,GROUND,'Hebel ziehen'));room.enemies.push(enemy(7,1180));}
 if(n===26){if(!state.wastes.bosses.includes('scorpion'))room.boss=boss('scorpion',850,GROUND-95,145,95,7);}
 if(n===27){room.enemies.push(enemy(8,500),enemy(10,950,350),enemy(1,270));room.objects.push(obj('expBell',700,GROUND,'Linke Kristallglocke läuten',{id:'left'}),obj('expBell',950,GROUND,'Rechte Kristallglocke läuten',{id:'right'}),obj('expLever',1090,GROUND,'Hebel ziehen'));}
 if(n===28){if(!state.wastes.bosses.includes('robot'))room.boss=boss('robot',900,GROUND-165,95,165,8);}
 if(n===29){room.enemies.push(enemy(9,650),enemy(2,1030,GROUND));room.objects.push(exitObj(1030,'Zum geteilten Wind aufsteigen',17,700));}
 if(n===30){if(!state.wastes.bosses.includes('jumper'))room.boss=boss('jumper',880,GROUND-110,115,110,7);room.platforms.push({x:320,y:485,w:130,h:22},{x:780,y:430,w:130,h:22});}
 if(n===31){room.platforms.push({x:430,y:495,w:140,h:22},{x:760,y:455,w:120,h:22});room.objects.push(obj('passage',180,GROUND,'Zu Boons Rast zurückkehren',{to:16,spawn:930}),obj('passage',1060,GROUND,'Durch den Wurzelspalt hinabsteigen',{to:19,spawn:260}));room.enemies.push(enemy(1,520),enemy(4,860),enemy(2,1030,455));}
 if(n===32){room.platforms.push({x:510,y:495,w:120,h:22},{x:760,y:455,w:120,h:22});room.objects.push(obj('passage',170,GROUND,'Zu den heissen Becken zurückkehren',{to:25,spawn:260}),obj('expLever',355,GROUND,'Hebel ziehen',{id:'ashRoute'}),obj('passage',1070,GROUND,'Zur Kristallader weiterziehen',{to:27,spawn:230,id:'forgeDoor'}));room.enemies.push(enemy(1,580),enemy(7,930));}
 if([19,23,24].includes(n)&&!state.wastes.shards.includes(n)){room.objects.push(obj('expShard',n===19?790:720,n===19?470:GROUND,'Maskenstück sammeln',{id:n}));}
 areaTime=3.5;updateHud();$('area').textContent=roomNames[n];save();
};
startJourney=function(){expFields();started=true;startAudio();loadRoom(14);close();$('hud').hidden=false;$('controls').hidden=false;message('Desolate Wastes','Grauer Sand zieht über die Oberfläche. Unter deinen Füssen liegen Moosboden und Heisse Asche.\n\nLies die Wegzeichen. Betritt Höhlen mit ↑. Folge später dem Wind zum Tunnel nach Hallownest.');};
const oldExpTasks=tasks;
tasks=function(){if(!isExp())return oldExpTasks();message('Deine Reise',notes[state.room][1]+'\n\nBosszeichen: '+state.wastes.bosses.length+' von 4.');};
const oldExpInteract=interact;
interact=function(){if(!isExp())return oldExpInteract();const o=nearest();if(!o)return;const f=state.wastes.flags;
 if(o.type==='passage'){if(state.room===32&&o.id==='forgeDoor'&&!f.ashRoute){message('Der verriegelte Gang','Erst der Hebel, dann öffnet sich der Nebengang zur Kristallader.');return;}loadRoom(o.to);player.x=o.spawn;return;}
 if(o.type==='bench'){state.health=state.maxHealth;state.wastes.checkpoint=state.room;updateHud();save();notify('Ausgeruht. Hier setzt deine Reise nach einem Sturz fort.');return;}
 if(o.type==='expLamp'){if(o.correct){f.lantern=true;fx('good');notify('Die Laterne zeigt den Weg.');save();}else message('Die andere Laterne','Lies noch einmal: neben dem Felsen oder auf dem Felsen?');return;}
 if(o.type==='boon'){if(room.enemies.some(e=>e.hp>0)){message('Boon','Diese Käfer halten mich hier fest. Hilfst du mir?');return;}f.boon=true;message('Boon','Danke, Quirrel. Unter dem Sand liegen alte Höhlen. Suche die vier Bosszeichen. Der Wind führt dich danach zum Tunnel.');save();return;}
 if(o.type==='expShell'){f.shell=o.item;notify(o.item+' aufgenommen.');save();return;}
 if(o.type==='expBasin'){if(f.shell==='Muschel'){f.shellGate=true;notify('Die Muschel erklingt. Der Weg öffnet sich.');fx('good');save();}else message('Eine ganze Muschel','Eine Muschelschale ist nicht dasselbe wie eine Muschel. Schau dir das ganze Wort an.');return;}
 if(o.type==='valve'){f[o.id]=true;notify('Ventil geschlossen.');save();return;}
 if(o.type==='expLever'){if(state.room===22){if(o.id==='rootLow'){f.rootSeq=1;notify('Die untere Wurzel antwortet.');}else if(f.rootSeq===1){f.rootGate=true;notify('Die Wurzelpforte öffnet sich.');fx('good');}else{f.rootSeq=0;message('Die Wurzeln verharren','Erst unten, dann oben.');}save();return;}if(state.room===32){f.ashRoute=true;notify('Der Nebengang entriegelt sich.');fx('good');save();return;}if(state.room===25){if(f.valveL&&f.valveR){f.valves=true;notify('Beide Ventile sind zu. Der Weg ist frei.');fx('good');}else message('Noch ein Ventil','Im Hinweis steht: beide Ventile.');}else if(f.bells===2){f.crystalGate=true;notify('Der Kristallweg öffnet sich.');fx('good');}else message('Die Reihenfolge','Welche Glocke kommt vor der anderen?');save();return;}
 if(o.type==='expBell'){if(o.id==='right')f.bells=1;else f.bells=f.bells===1?2:0;tone(o.id==='right'?660:440,1,.15);notify(f.bells===2?'Zwei Töne antworten einander.':'Die Glocke klingt.');save();return;}
 if(o.type==='expShard'){state.wastes.shards.push(o.id);room.objects=room.objects.filter(x=>x!==o);state.maskPieces++;if(state.maskPieces>=3){state.maskPieces=0;state.maxHealth++;state.health=state.maxHealth;message('Eine ganze Maske','Drei Stücke ergeben eine neue Maske. Du hast jetzt '+state.maxHealth+' Lebenspunkte.');}else notify('Maskenstück · '+state.maskPieces+'/3');updateHud();save();return;}
 if(o.type==='expHornet'){if(!f.hornetDefeated){message('Die Wächterin','Hornet lässt dich nicht vorbei. Weiche ihren Angriffen aus und schlage zurück.');return;}f.hornet=true;message('Hornet','Du hast dich bewährt, Quirrel. Ich erkenne diese Maske. Du hast den Wind und die Tiefe überstanden. Hallownest liegt vor dir.');save();return;}
 if(o.type==='cornifer'){message('Cornifer','Vier Zeichen, zwei Höhlengebiete und ein Weg durch den Sand. Ich habe alles auf dieser Karte festgehalten.');return;}
 if(o.type==='finalMap'){
  if(!f.hornetDefeated||!f.hornet){message('Die Wächterin','Besiege Hornet und sprich danach mit ihr.');return;}
  // Already completed games show the credits again but never replay the extro.
  if(f.complete){showFinalVictoryScreen();return;}
  f.complete=true;save();
  if(typeof playOptionalCinematic==='function')playOptionalCinematic('extro.mp4',showFinalVictoryScreen);
  else showFinalVictoryScreen();
  return;
 }
 if(o.type==='note'){readNote();return;}oldExpInteract();
};
function gateOpen(){const n=state.room,f=state.wastes.flags;if(n===18)return !!f.hornetDefeated;if(n===14)return !!f.lantern;if(n===16)return !!f.boon;if(n===17)return state.wastes.bosses.length===4;if(n===20)return !!f.shellGate;if(n===22)return !!f.rootGate;if(n===25)return !!f.valves;if(n===27)return !!f.crystalGate;return !room.boss;}
function overlap(a,b,pad=0){return a.x+a.w>b.x+pad&&a.x<b.x+b.w-pad&&a.y+a.h>b.y+pad&&a.y<b.y+b.h-pad;}
function shot(x,y,vx,vy,kind='orb',life=4){room.shots.push({x,y,vx,vy,kind,life,r:kind==='crystal'?9:7});}
function aimShot(e,kind='orb',speed=210){const x=e.x+e.w/2,y=e.y+e.h*.45,dx=player.x+17-x,dy=player.y+30-y,len=Math.hypot(dx,dy)||1;shot(x,y,dx/len*speed,dy/len*speed,kind);}
function dust(x,y,count=10){for(let i=0;i<count;i++)room.particles.push({x,y,vx:(Math.random()-.5)*200,vy:-Math.random()*170,life:.5});}
function defeatedBoss(b){if(b.kind==='hornet'){const f=state.wastes.flags;f.hornetDefeated=true;f.hornet=false;f.complete=false;room.boss=null;room.gate=false;room.shots=[];room.objects.push(obj('expHornet',600,GROUND,'Mit Hornet sprechen'),obj('cornifer',790,GROUND,'Mit Cornifer sprechen'),obj('finalMap',1010,GROUND,'Kartentruhe öffnen'));state.geo+=35;state.health=state.maxHealth;state.wastes.checkpoint=state.room;fx('good');save();updateHud();message('Hornet hält inne','Hornet senkt ihre Nadel. Du hast den Kampf gewonnen. Sprich nun mit ihr und öffne anschliessend Cornifers Kartentruhe.');return;}state.wastes.bosses.push(b.kind);state.geo+=35;state.health=state.maxHealth;room.boss=null;room.shots=[];state.wastes.checkpoint=state.room;fx('good');save();updateHud();notify('Bosszeichen gefunden · '+state.wastes.bosses.length+'/4. Masken aufgefüllt.');}
const priorExpResolve=resolveAttack;
resolveAttack=function(){if(!isExp())return priorExpResolve();fx('hit');for(const e of room.enemies){if(e.hp<=0||!inStrike(e))continue;if(e.type===7)e.angry=true;e.hp--;e.hit=.25;gainEnergy();if(player.attackDir==='down')pogo();if(e.hp<=0){state.geo+=4;dust(e.x+e.w/2,e.y+e.h/2);}}
 const b=room.boss;if(b&&b.hp>0&&inStrike(b)){const exposed=['tired','landed','wire'].includes(b.phase);const wireHit=b.kind!=='robot'||(Math.abs(player.y+30-(b.y+74))<85);if(exposed&&wireHit){b.hp--;b.hit=.3;gainEnergy();if(player.attackDir==='down')pogo();if(!b.hp)defeatedBoss(b);}else notify(b.kind==='robot'?'Warte, bis der rote Draht offenliegt.':b.kind==='fish'?'Locke ihn zuerst an Land.':'Weiche aus. Nach dem Angriff ist er verwundbar.');}updateHud();save();
};
// Final credits screen: displayed after the optional extro finishes, fails or is skipped.
// Completion stays persistent; resuming exploration never resets the four boss signs.
function showFinalVictoryScreen(){
 const signs=state.wastes?.bosses?.length||0;
 show(`<section class="panel finale-panel" aria-labelledby="finale-heading">
   <span class="finale-eyebrow">QUIRREL · DEM WIND ENTGEGEN</span>
   <div class="finale-ornament" aria-hidden="true">✧ ◇ ✧</div>
   <h2 id="finale-heading">Du hast gewonnen!</h2>
   <p class="finale-subtitle">Der Weg nach Hallownest ist wieder offen.</p>
   <div class="finale-divider" aria-hidden="true"></div>
   <p class="finale-copy">Quirrel hat die verlorenen Wege gefunden, alle vier Bosszeichen gesammelt und Hornet überwunden. Cornifers Karte ist vollständig.</p>
   <p class="finale-stats">${signs}/4 Bosszeichen <span aria-hidden="true">◇</span> ${state.geo} Geo</p>
   <p class="finale-thanks">Danke fürs Spielen.</p>
   <div class="buttons finale-actions"></div>
   <p class="finale-footnote">Das Abenteuer ist abgeschlossen. Du kannst die Höhlen weiterhin frei erkunden.</p>
  </section>`,'finale');
 addButtons([['Zurück zu den Höhlen',returnToFinalCavern,true]]);
}
function returnToFinalCavern(){
 // Return to the final, peaceful cavern, even if a save was loaded during the credits.
 loadRoom(18);
 player.x=330;
 player.y=GROUND-player.h;
 player.vx=0;player.vy=0;player.onGround=true;
 close();
 save();
}
const beforeExpDamage=damage;
damage=function(amount=1){if(!isExp())return beforeExpDamage(amount);if(player.inv>0||prefs.combat==='ruhig')return;state.health-=amount;player.heal=0;player.inv=1.4;fx('hit');if(state.health<=0){state.health=state.maxHealth;loadRoom(state.wastes.checkpoint);player.inv=2;notify('Zurück an deiner Raststelle. Deine Funde bleiben erhalten.');}updateHud();save();};
function steerEnemyFromWater(e,prevX){
 const q=room.water;
 if(!q||[1,10].includes(e.type)||(e.type===7&&!e.angry))return;
 const feet=e.y+e.h,centre=e.x+e.w/2,prevCentre=prevX+e.w/2;
 // Ground creatures should not pace across open pools; they turn around at the bank.
 if(feet<=GROUND+6&&feet<q.y-2&&centre>q.x+4&&centre<q.x+q.w-4){
  if(prevCentre<=q.x+2){e.x=q.x-e.w-6;e.dir=-1;}
  else if(prevCentre>=q.x+q.w-2){e.x=q.x+q.w+6;e.dir=1;}
  else{e.x=prevX;e.dir*=-1;}
  if(e.phase==='jump'){e.phase='idle';e.vx=0;e.vy=0;e.y=GROUND-e.h;e.timer=Math.max(e.timer,.6);} 
  if(e.phase==='charge'){e.phase='rear';e.timer=Math.max(e.timer,.35);} 
 }
}
function updateEnemy(e,dt){if(e.hp<=0)return;const p=player,dx=p.x-e.x;e.t+=dt;e.timer-=dt;e.hit=Math.max(0,e.hit-dt);const prevX=e.x;e.dir=dx<0?-1:1;
 if(e.type===1){if(e.phase==='idle'){e.y=e.homeY+Math.sin(e.t*2.6)*22;if(e.timer<=0){e.phase='wind';e.timer=.65;}}
 else if(e.phase==='wind'&&e.timer<=0){e.phase='dive';e.timer=.7;const len=Math.hypot(dx,p.y-e.y)||1;e.vx=dx/len*330;e.vy=(p.y-e.y)/len*330;}
 else if(e.phase==='dive'){e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.timer<=0){e.phase='return';e.timer=1;}}
 else if(e.phase==='return'){e.x+=(e.homeX-e.x)*dt*2.5;e.y+=(e.homeY-e.y)*dt*2.5;if(e.timer<=0){e.phase='idle';e.timer=1.8;}}}
 else if(e.type===2){if(e.phase==='idle'&&Math.abs(dx)<90){e.phase='wind';e.timer=.55;}else if(e.phase==='wind'&&e.timer<=0){e.phase='fall';e.vy=20;}else if(e.phase==='fall'){e.vy+=1250*dt;e.y+=e.vy*dt;if(e.y+e.h>=GROUND){e.y=GROUND-e.h;e.phase='chase';}}else if(e.phase==='chase')e.x+=e.dir*95*dt;}
 else if([3,5,10].includes(e.type)){if(e.type===10){e.y=e.homeY+Math.sin(e.t*2)*30;e.x=e.homeX+Math.sin(e.t)*60;}if(e.timer<=.5)e.phase='wind';if(e.timer<=0){aimShot(e,e.type===3?'orb':'crystal');e.timer=e.type===3?2.5:2.2;e.phase='idle';}}
 else if(e.type===4){if(e.phase==='idle'){e.x+=e.dir*90*dt;if(Math.abs(dx)<145&&e.timer<=0){e.phase='wind';e.timer=.45;}}
 else if(e.phase==='wind'&&e.timer<=0){e.phase='jump';e.vx=e.dir*220;e.vy=-380;}
 else if(e.phase==='jump'){e.x+=e.vx*dt;e.vy+=1200*dt;e.y+=e.vy*dt;if(e.y+e.h>=GROUND){e.y=GROUND-e.h;e.phase='idle';e.timer=1.4;}}}
 else if(e.type===6){if(e.phase==='idle'){e.x+=e.dir*65*dt;if(Math.abs(dx)<155&&e.timer<=0){e.phase='wind';e.timer=.7;}}
 else if(e.phase==='wind'&&e.timer<=0){e.phase='smash';e.timer=.2;}
 else if(e.phase==='smash'){if(Math.abs(dx)<130&&p.y+p.h>GROUND-110)damage(2);if(e.timer<=0){e.phase='rest';e.timer=1;}}
 else if(e.phase==='rest'&&e.timer<=0)e.phase='idle';}
 else if(e.type===7){if(e.angry){e.y+=(GROUND-e.h-e.y)*Math.min(1,dt*5);e.x+=e.dir*160*dt;e.angle=0;}else{const t=(e.t*40)%600;if(t<250){e.x=930+t;e.y=GROUND-e.h;e.angle=0;}else if(t<450){e.x=1180;e.y=GROUND-e.h-(t-250);e.angle=-Math.PI/2;}else{e.x=1180;e.y=GROUND-e.h-200+(t-450)*200/150;e.angle=Math.PI/2;}}}
 else if(e.type===8){if(e.phase==='idle'){if(Math.abs(dx)>190)e.x+=e.dir*65*dt;if(e.timer<=0){e.phase='wind';e.timer=.6;e.long=Math.abs(dx)>90;}}
 else if(e.phase==='wind'&&e.timer<=0){e.phase='sting';e.timer=.2;}
 else if(e.phase==='sting'){if(Math.abs(dx)<(e.long?205:90)&&Math.abs(p.y-e.y)<65)damage(2);if(e.timer<=0){e.phase='idle';e.timer=1.6;}}}
 else if(e.type===9){if(e.phase==='idle'&&e.timer<=0){e.phase='wind';e.timer=.75;e.chargeDir=e.dir;}else if(e.phase==='wind'&&e.timer<=0){e.phase='charge';e.timer=.85;}else if(e.phase==='charge'){e.x+=e.chargeDir*320*dt;if(e.timer<=0){e.phase='rear';e.timer=.5;}}else if(e.phase==='rear'){if(Math.abs(dx)<125&&Math.abs(p.y-e.y)<85)damage(2);if(e.timer<=0){e.phase='idle';e.timer=1.4;}}}
 steerEnemyFromWater(e,prevX);
 e.x=Math.max(80,Math.min(1180-e.w,e.x));if(e.type!==7||e.angry)if(overlap(p,e,7))damage([1,2,4,7].includes(e.type)?1:2);
}
function bossStep(b,dt){const p=player;b.t-=dt;b.hit=Math.max(0,b.hit-dt);b.face=p.x<b.x?-1:1;
 if(b.kind==='hornet'){
  if(b.phase==='rest'&&b.t<=0){b.phase='wind';b.t=.7;}
  else if(b.phase==='wind'&&b.t<=0){b.phase='jump';b.vy=-600;b.vx=(Math.max(300,Math.min(1060,p.x))-b.x)*1.15;}
  else if(b.phase==='jump'){b.x+=b.vx*dt;b.vy+=1330*dt;b.y+=b.vy*dt;if(b.y+b.h>=GROUND){b.y=GROUND-b.h;b.phase='lunge';b.t=.4;b.vx=(p.x<b.x?-1:1)*550;dust(b.x+b.w/2,GROUND,9);}}
  else if(b.phase==='lunge'){b.x+=b.vx*dt;if(b.t<=0){b.phase='tired';b.t=2.2;}}
  else if(b.phase==='tired'&&b.t<=0){b.phase='rest';b.t=1;}
 }
 if(b.kind==='fish'){b.swimTime=(b.swimTime||0)+dt;if(['rest','spit','wind'].includes(b.phase)){b.x=830+Math.sin(b.swimTime*1.1)*55;b.y=584+Math.sin(b.swimTime*2.4)*9;}
 if(b.phase==='rest'&&b.t<=0){b.phase='spit';b.t=.7;}
 else if(b.phase==='spit'&&b.t<=0){aimShot(b,'water',240);b.phase='wind';b.t=.8;}
 else if(b.phase==='wind'&&b.t<=0){b.phase='leap';b.vy=-610;b.target=Math.max(250,Math.min(990,p.x));b.vx=(b.target-b.x)/.85;}
 else if(b.phase==='leap'){b.x+=b.vx*dt;b.vy+=1350*dt;b.y+=b.vy*dt;const onLand=b.x+b.w/2<660||b.x>1110,base=onLand?GROUND:674;if(b.vy>0&&b.y+b.h>=base){b.y=base-b.h;b.phase=onLand?'landed':'return';b.t=onLand?2.8:.7;dust(b.x,b.y+b.h);}}
 else if(b.phase==='landed'&&b.t<=0){b.phase='return';b.t=1.3;}
 else if(b.phase==='return'){b.x+=(830-b.x)*dt*4;b.y+=(584-b.y)*dt*4;if(b.t<=0){b.x=830;b.y=584;b.phase='rest';b.t=1.2;}}
 }
 if(b.kind==='jumper'){
 if(b.phase==='rest'&&b.t<=0){b.phase='wind';b.t=.75;}
 else if(b.phase==='wind'&&b.t<=0){b.phase='jump';b.vy=-710;b.vx=(Math.max(230,Math.min(1050,p.x))-b.x)/1.05;}
 else if(b.phase==='jump'){b.x+=b.vx*dt;b.vy+=1350*dt;b.y+=b.vy*dt;if(b.y+b.h>=GROUND){b.y=GROUND-b.h;b.phase='tired';b.t=2.3;dust(b.x+b.w/2,GROUND);}}
 else if(b.phase==='tired'&&b.t<=0){b.phase='rest';b.t=.65;}}
 if(b.kind==='scorpion'){
 if(b.phase==='rest'&&b.t<=0){b.phase='wind';b.t=.85;b.move=Math.abs(p.x-b.x)>270?'poison':b.attackIndex++%2?'sting':'bite';}
 else if(b.phase==='wind'&&b.t<=0){b.phase=b.move;b.t=b.move==='bite'?.65:.4;b.dir=b.face;if(b.move==='poison'){for(const d of [-.18,0,.18]){const x=b.x+b.w/2,y=b.y+10,dx=p.x-x,dy=p.y+30-y,a=Math.atan2(dy,dx)+d;shot(x,y,Math.cos(a)*230,Math.sin(a)*230,'poison');}}}
 else if(b.phase==='bite'){b.x+=b.dir*270*dt;if(b.t<=0){b.phase='tired';b.t=2;}}
 else if(b.phase==='sting'){if(Math.abs(p.x-b.x)<190&&Math.abs(p.y-b.y)<100)damage(2);if(b.t<=0){b.phase='tired';b.t=2;}}
 else if(b.phase==='poison'&&b.t<=0){b.phase='tired';b.t=2;}
 else if(b.phase==='tired'&&b.t<=0){b.phase='rest';b.t=.6;}}
 if(b.kind==='robot'){
 if(b.phase==='rest'&&b.t<=0){b.phase='wind';b.t=.9;b.move=b.attackIndex%2===0?'slam':'throw';b.dir=b.face;}
 else if(b.phase==='wind'&&b.t<=0){b.phase=b.move;b.t=.35;if(b.move==='slam'){dust(b.x+b.dir*90,GROUND,20);shot(b.x+30,GROUND-12,-300,0,'wave',3);shot(b.x+30,GROUND-12,300,0,'wave',3);}else{b.club={x:b.x+30,y:b.y+68,vx:b.dir*480,vy:0,t:0,returning:false};}}
 else if(b.phase==='slam'){if(Math.abs(p.x-(b.x+b.dir*85))<95&&p.y+p.h>GROUND-65)damage(2);if(b.t<=0){b.phase='wire';b.t=2.4;b.attackIndex++;}}
 else if(b.phase==='throw'&&b.club){const c=b.club;c.t+=dt;if(c.t>.9||c.x<65||c.x>1215)c.returning=true;if(c.returning){const dx=b.x+30-c.x,dy=b.y+68-c.y,len=Math.hypot(dx,dy);if(len<25){b.club=null;b.phase='wire';b.t=2.4;b.attackIndex++;}else{c.vx=dx/len*540;c.vy=dy/len*540;}}if(b.club){c.x+=c.vx*dt;c.y+=c.vy*dt;if(Math.abs(c.x-p.x-17)<38&&Math.abs(c.y-p.y-30)<48)damage(2);}}
 else if(b.phase==='wire'&&b.t<=0){b.phase='rest';b.t=.7;}}
 b.x=Math.max(190,Math.min(1090,b.x));if(overlap(p,b,18))damage(b.kind==='fish'?1:2);
}
const beforeExpUpdate=update;
update=function(dt){if(!isExp())return beforeExpUpdate(dt);if(toastTime>0){toastTime-=dt;if(toastTime<=0)$('toast').style.opacity=0;}if(overlay||!room)return;const p=player,oldRoom=room,wasGround=p.onGround,oldVy=p.vy,oldAttack=p.attack;areaTime=Math.max(0,areaTime-dt);abilityTime=Math.max(0,abilityTime-dt);p.attack=Math.max(0,p.attack-dt);p.attackCD-=dt;p.dashCD-=dt;p.rollCD=Math.max(0,p.rollCD-dt);p.inv-=dt;p.jumpBuffer-=dt;p.coyote=p.onGround?.12:p.coyote-dt;p.animTime+=dt;p.landTime=Math.max(0,(p.landTime||0)-dt);
 chargeHeal(dt);
 const dir=(keys[prefs.keys.right]?1:0)-(keys[prefs.keys.left]?1:0);if(dir&&p.roll<=0)p.face=dir;p.vx=p.heal?0:dir*260;p.swimming=inWater(p);
 if(p.roll>0){p.roll=Math.max(0,p.roll-dt);p.vx=-p.rollFace*480;p.vy+=1550*dt;}else if(p.dash>0){p.dash-=dt;p.vx=p.face*720;p.vy=0;}else if(p.swimming){p.vx=dir*165;p.vy=keys[prefs.keys.down]?155:(keys[prefs.keys.up]||keys[prefs.keys.jump])?-195:p.y+p.h<room.water.y+22?0:35;}else p.vy+=1550*dt;
 if(p.jumpBuffer>0&&p.coyote>0&&!p.swimming&&p.roll<=0){p.vy=-620*Math.sqrt(1.3);p.onGround=false;p.coyote=0;p.jumpBuffer=0;fx('jump');}
 const bottom=p.y+p.h,oldX=p.x;p.x+=p.vx*dt;blockPoolBanks(p,oldX);p.y+=p.vy*dt;p.onGround=false;
 for(const q of room.platforms)if(p.vy>=0&&bottom<=q.y+4&&p.y+p.h>=q.y&&p.x+p.w>q.x&&p.x<q.x+q.w){p.y=q.y-p.h;p.vy=0;p.onGround=true;}
 p.runTime=(p.runTime||0)+(p.onGround?Math.abs(p.vx)*dt/260:0);if(!wasGround&&p.onGround&&oldVy>100){p.landTime=.19;dust(p.x+17,p.y+p.h,5);}
 if(p.hitPending&&oldAttack>.28&&p.attack<=.28){p.hitPending=false;resolveAttack();}
 if(p.x>1238){if(zone()[3]&&gateOpen()){loadRoom(zone()[3]);return;}p.x=1238;if(!gateOpen()&&(p.gateHint||0)<=0){notify(state.room===17?'Vier Bosszeichen öffnen den Tunnel. Erkunde die Höhlen.':'Ein Wegzeichen oder ein Boss versperrt noch den Weg.');p.gateHint=3;}}
 if(p.x<4){if(zone()[2]){loadRoom(zone()[2]);player.x=1170;return;}p.x=4;}
 p.gateHint=Math.max(0,(p.gateHint||0)-dt);if(p.y>H+40){p.x=110;p.y=GROUND-p.h;p.vy=0;damage();if(room!==oldRoom)return;}
 if(p.swimming&&room.water.hot){p.heat=(p.heat||0)+dt;if(p.heat>1.3){damage();p.heat=0;if(room!==oldRoom)return;}}else p.heat=0;
 for(const e of room.enemies){updateEnemy(e,dt);if(room!==oldRoom)return;}
 if(room.boss){bossStep(room.boss,dt);if(room!==oldRoom)return;}
 for(const s of room.shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;if(Math.abs(s.x-p.x-17)<s.r+13&&Math.abs(s.y-p.y-30)<s.r+25){damage(s.kind==='water'?1:2);s.life=0;if(room!==oldRoom)return;}}
 room.shots=room.shots.filter(s=>s.life>0&&s.x>-40&&s.x<W+40&&s.y>-40&&s.y<H+40);room.particles=room.particles.filter(a=>a.life>0);for(const a of room.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=350*dt;a.life-=dt;}
 const o=nearest();$('prompt').style.display=o?'block':'none';if(o)$('prompt').textContent=label(prefs.keys.up)+'  '+o.label;
};
for(const name of ['custom-enemies','custom-bosses']){const im=new Image();im.src='assets/'+name+'.png';art[name]=im;}
const enemyRects=[[0,45,330,320],[350,45,310,320],[665,80,520,285],[1200,65,320,300],[1530,45,450,320],[0,405,345,350],[390,410,220,345],[595,465,565,290],[1170,470,375,285],[1540,390,443,365]];
const bossRects={fish:[0,95,600,590],scorpion:[530,0,600,700],jumper:[1120,80,540,610],robot:[1840,0,332,700]};
function atlasSprite(name,r,x,y,w,h,face=-1,angle=0,bend=0){if(!loaded(name))return;ctx.save();ctx.translate(x+w/2,y+h);ctx.scale(face===1?-1:1,1);ctx.rotate(angle);const im=art[name];const [sx,sy,sw,sh]=r;if(name==='custom-bosses'&&(r===bossRects.fish||r===bossRects.scorpion)){const points=r===bossRects.fish?[[0,95],[620,95],[620,400],[525,435],[525,724],[0,724]]:[[635,0],[1130,0],[1130,724],[530,724],[530,435],[635,370]];ctx.beginPath();points.forEach(([px,py],i)=>ctx[i?'lineTo':'moveTo'](-w/2+(px-sx)/sw*w,-h+(py-sy)/sh*h));ctx.closePath();ctx.clip();}if(bend){for(let j=0;j<sh;j+=12){const hh=Math.min(12,sh-j),shift=Math.sin(j/sh*5+(player?.animTime||0)*9)*bend*Math.sin(j/sh*Math.PI);ctx.drawImage(im,sx,sy+j,sw,hh,-w/2+shift,-h+j/sh*h,w,hh/sh*h+.3);}}else ctx.drawImage(im,sx,sy,sw,sh,-w/2,-h,w,h);ctx.restore();}
const oldExpEnemy=drawEnemy;
drawEnemy=function(e,b=false){if(!isExp())return oldExpEnemy(e,b);if(e.kind==='custom'){const flying=[1,10].includes(e.type),wind=e.phase==='wind';ctx.save();if(e.hit>0)ctx.filter='brightness(1.8)';atlasSprite('custom-enemies',enemyRects[e.type-1],e.x-10,e.y-15,e.w+20,e.h+15,e.dir,e.angle||Math.sin(e.t*8)*(flying?.05:.025),flying?1.5:.5);ctx.restore();if(wind)glow(e.x+e.w/2,e.y+e.h/2,45,'#e3b66b50');if(e.type===8&&e.phase==='sting')line(e.x+e.w/2,e.y+e.h/2,e.x+e.w/2+e.dir*180,e.y+e.h/2,'#e4d7b5',3);if(e.type===6&&e.phase==='smash')line(e.x+e.w/2,e.y-20,e.x+e.w/2+e.dir*90,GROUND,'#d1dacc',5);return;}
 if(b&&e.kind==='hornet'){const feet=e.y+e.h,air=Math.max(0,GROUND-feet),k=Math.max(.35,1-air/300);ellipse(e.x+e.w/2,GROUND+2,33*k,5*k,'#03080cb0');if(e.phase==='wind')glow(e.x+e.w/2,e.y+e.h/2,70,'#dfaa9870');return oldExpEnemy(e,b);}
 if(b){const exposed=['tired','landed','wire'].includes(e.phase),height=e.kind==='robot'?220:e.kind==='scorpion'?185:150,width=e.kind==='robot'?110:e.kind==='scorpion'?205:e.kind==='fish'?170:165;ctx.save();if(e.hit>0)ctx.filter='brightness(1.6)';(e.kind==='fish'?drawLivingFish:atlasSprite)('custom-bosses',bossRects[e.kind],e.x+e.w/2-width/2,e.y+e.h-height,width,height,e.face||-1,e.phase==='wind'?.04:0,e.kind==='fish'?1.5:.5);ctx.restore();if(e.phase==='wind')glow(e.x+e.w/2,e.y+e.h/2,110,'#ffcb7440');if(e.kind==='robot'){if(e.phase==='wire'){glow(e.x+e.w/2,e.y+74,60,'#ff644988');line(e.x+28,e.y+55,e.x+60,e.y+95,'#ff9b6d',4);}if(e.club)drawClub(e.club.x,e.club.y,e.club.t*12);else if(e.phase==='slam')drawClub(e.x+(e.dir||-1)*85,GROUND-20,Math.PI/2);else drawClub(e.x+e.w/2+(e.dir||-1)*65,e.phase==='wind'?e.y-15:e.y+115,e.phase==='wind'?-.5:0);}
 ctx.textAlign='center';ctx.fillStyle='#ded7bf';ctx.font='19px Georgia';ctx.fillText(({fish:'DER BLUBBERFISCH',jumper:'DER GUMPER',scorpion:'DER SKORPION',robot:'DER SCHLÄGER'})[e.kind],640,140);ctx.fillStyle='#222c31';ctx.fillRect(485,153,310,5);ctx.fillStyle=exposed?'#c3e2b5':'#b89e7e';ctx.fillRect(485,153,310*e.hp/e.maxHp,5);if(exposed){ctx.font='12px Georgia';ctx.fillStyle='#dcebc7';ctx.fillText(e.kind==='robot'?'DER DRAHT LIEGT FREI':'JETZT VERWUNDBAR',640,177);}ctx.textAlign='start';}
};
function drawClub(x,y,angle){ctx.save();ctx.translate(x,y);ctx.rotate(angle);line(0,20,0,-24,'#8b9494',7);ellipse(0,-25,18,26,'#53656b','#c2c1aa');for(let i=0;i<6;i++){const a=i*Math.PI/3;path([[Math.cos(a)*12,-25+Math.sin(a)*18],[Math.cos(a)*27,-25+Math.sin(a)*32],[Math.cos(a+.35)*13,-25+Math.sin(a+.35)*18]],'#9da99e');}ctx.restore();}
const oldExpScenery=scenery;
scenery=function(){
 if(!isExp()&&started)return oldExpScenery();
 const theme=started?zone()[1]:'sand';
 const name=theme==='sand'?'wasteland':theme==='moss'?'garden':theme==='ash'?'belfry':'cathedral';
 if(!loaded(name))return oldExpScenery();
 const t=player?.animTime||clock;
 const cam=0; // No camera-dependent background shifts in any zone.
 if(theme==='moss'){
  // Static, single-layer backdrop throughout the Moosboden area; no parallax.
  const img=art.garden,baseH=GROUND/.696;
  ctx.fillStyle='#081318';ctx.fillRect(0,0,W,H);
  ctx.drawImage(img,0,0,W,baseH);
  const tint=ctx.createLinearGradient(0,0,0,H);
  tint.addColorStop(0,'#07171a1c');tint.addColorStop(.7,'#12332c09');tint.addColorStop(1,'#071a1a27');
  ctx.fillStyle=tint;ctx.fillRect(0,0,W,H);
 }else{
  ctx.save();if(theme==='sand')ctx.filter='saturate(.12) brightness(.67)';ctx.drawImage(art[name],0,0,W,GROUND/({wasteland:.716,garden:.696,belfry:.808,cathedral:.802}[name]));ctx.restore();
  if(theme==='ash'){ctx.fillStyle='#6c302546';ctx.fillRect(0,0,W,H);glow(780,670,500,'#de683a35');}
  if(theme==='sand'){for(let i=0;i<40;i++){const x=(rand(i)*W+t*(60+rand(i)*40))%W,y=180+rand(i+7)*390;line(x,y,x+25+rand(i+4)*50,y-4,'#d4ded62d',1);}ctx.fillStyle='#cdd5cbaa';ctx.font='12px Georgia';ctx.fillText('Der Wind →',1040,320);}else for(let i=0;i<35;i++){const x=rand(i)*W,y=(rand(i+9)*H-t*12+H*10)%H;ellipse(x,y,1,theme==='ash'?2:1,theme==='ash'?'#ec97624d':'#c3dd9a4d');}
  if(state.room===18){
   // Final tunnel ambience: brighter destination light, extra depth and sacred haze.
   const glowRing=ctx.createRadialGradient(935,230,30,935,235,360);glowRing.addColorStop(0,'#f5f2df34');glowRing.addColorStop(.48,'#b9c7e21c');glowRing.addColorStop(1,'transparent');ctx.fillStyle=glowRing;ctx.fillRect(560,0,720,650);
   for(let i=0;i<5;i++){const x=180+i*220-cam*26;ctx.beginPath();ctx.moveTo(x-120,GROUND-12);ctx.quadraticCurveTo(x,440-rand(i+11)*58,x+120,GROUND-12);ctx.strokeStyle='#a9bdd11a';ctx.lineWidth=3.4;ctx.stroke();}
   for(let i=0;i<3;i++){
    const lx=795+i*52;ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx+18,260);ctx.strokeStyle='#dce7f11a';ctx.lineWidth=38;ctx.stroke();
   }
   for(let i=0;i<4;i++){const bx=312+i*180-cam*18;path([[bx,220],[bx+18,220],[bx+8,370]],'#25314655');}
   for(let i=0;i<5;i++){const x=((i*280)+(t*8*(i%2?1:-1)))%(W+220)-110,y=438+i*34+Math.sin(t*.7+i)*7;const mist=ctx.createRadialGradient(x,y,10,x,y,170);mist.addColorStop(0,'#e8f1ff18');mist.addColorStop(.55,'#b7cde21a');mist.addColorStop(1,'transparent');ctx.fillStyle=mist;ctx.fillRect(x-170,y-60,340,120);} 
   glow(1000,GROUND-92,118,'#dfe7ff2c');glow(860,GROUND-82,92,'#c8d2e820');
  }
 }
 if(started&&room.water)drawPool(room.water);
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#020b1555');g.addColorStop(.5,'transparent');g.addColorStop(1,'#020a1244');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
};
const oldExpObject=drawObject;
drawObject=function(o){if(!isExp())return oldExpObject(o);const x=o.x,y=o.y,f=state.wastes.flags;
 if(o.type==='passage'){ctx.save();ellipse(x,y-28,63,40,'#050e14','#708279');ctx.strokeStyle='#66796d';ctx.lineWidth=8;ctx.beginPath();ctx.arc(x,y-35,65,Math.PI,0);ctx.stroke();for(let i=0;i<6;i++)line(x-22,y-12-i*10,x+22,y-12-i*10,'#a1a78e',3);glow(x,y-22,60,'#9ab9b428');ctx.restore();return;}
 if(o.type==='expLamp'){oldExpObject({...o,type:'lamp',id:'extra'});if(f.lantern&&o.correct)glow(x,y-100,80,'#cde8b64f');return;}
 if(o.type==='expShell'){oldExpObject({...o,type:'shell'});return;}
 if(o.type==='expBasin'){oldExpObject({...o,type:'basin'});return;}
 if(o.type==='expBell'){oldExpObject({...o,type:'bell'});return;}
 if(o.type==='expLever'){oldExpObject({...o,type:'lever'});return;}
 if(o.type==='expShard'){oldExpObject({...o,type:'shard'});return;}
 if(o.type==='finalMap'){oldExpObject({...o,type:'chest'});return;}
 if(o.type==='expHornet'){traveller('hornet',x,y,145);return;}
 if(o.type==='valve'){line(x,y,x,y-60,'#657a79',8);ctx.save();ctx.translate(x,y-65);ctx.rotate(f[o.id]?Math.PI/4:0);ellipse(0,0,19,19,null,'#b1b495');line(-18,0,18,0,'#b1b495',3);line(0,-18,0,18,'#b1b495',3);ctx.restore();return;}
 oldExpObject(o);
};
const oldExpGate=drawGate;
drawGate=function(){if(!isExp())return oldExpGate();if(!zone()[3])return;if(gateOpen()){glow(1250,490,70,'#c1d5b21f');return;}for(let x=1210;x<1280;x+=15){line(x,400,x,GROUND,'#718278',3);path([[x-5,420],[x,392],[x+5,420]],'#b1b69c');}line(1200,450,1280,450,'#a7ac91',3);};
const oldExpRender=render;
render=function(){oldExpRender();if(!started||!isExp())return;for(const s of room.shots){glow(s.x,s.y,23,({poison:'#a5df5944',water:'#87c9ec44',crystal:'#c3a4f544',wave:'#f5bc7844'})[s.kind]||'#dbc9f044');if(s.kind==='crystal')path([[s.x-10,s.y],[s.x,s.y-7],[s.x+12,s.y],[s.x,s.y+7]],'#d1baee','#8071a1');else if(s.kind==='wave'){ctx.strokeStyle='#e7c48c';ctx.lineWidth=4;ctx.beginPath();ctx.arc(s.x,s.y,22,Math.PI,0);ctx.stroke();}else ellipse(s.x,s.y,s.r,s.r,s.kind==='poison'?'#acd671':s.kind==='water'?'#9dd3e2':'#d0afd6');}};
const oldExpMap=map;
map=function(){if(!isExp())return oldExpMap();show('<section class="panel world-map"><span class="eyebrow">Cornifers Wegkarte</span><h2>Oberfläche und Tiefe</h2><div class="route-map"></div><p class="fine">↑ Höhleneingänge verbinden Oberfläche und Tiefe · ◇ Dein Standort</p><div class="buttons"></div></section>','map');const d=$('overlay').querySelector('.route-map');for(const [name,ids] of [['Desolate Wastes',[14,15,16,17,18]],['Moosboden · Abstieg bei der Höhlenmündung · Aufstieg bei Boon',[19,20,21,22,23]],['Heisse Asche · Abstieg und Aufstieg beim geteilten Wind',[24,25,26,27,28,29]]]){const row=document.createElement('div');row.className='map-band';const heading=document.createElement('p');heading.textContent=name;row.append(heading);const cells=document.createElement('div');cells.className='map-cells';for(const id of ids){const c=document.createElement('span');c.className='route-node'+(id===state.room?' current':'');c.textContent=state.visited.includes(id)?(id===state.room?'◇ ':'')+roomNames[id].split(' · ').pop():'?';cells.append(c);}row.append(cells);d.append(row);}addButtons([['Zurück',close,true]]);};
const maskSvg='<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M6 5 Q13 11 20 7 Q27 11 34 5 L32 32 Q27 43 20 45 Q13 43 8 32Z" fill="currentColor"/><ellipse cx="14" cy="24" rx="4" ry="7" fill="#10212a"/><ellipse cx="26" cy="24" rx="4" ry="7" fill="#10212a"/></svg>';
const oldExpHud=updateHud;
updateHud=function(){oldExpHud();$('health').innerHTML=Array.from({length:state.maxHealth||5},(_,i)=>'<span class="life-mask '+(i<state.health?'full':'empty')+'">'+maskSvg+'</span>').join('');if(isExp())$('geo').textContent+='   ·   '+state.wastes.bosses.length+'/4 Bosszeichen';};
function menuEmblem(type){return type==='sand'?'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M6 67 Q30 35 55 57 Q78 34 94 63 M10 73H90 M18 30Q45 13 76 27 M34 17Q55 8 87 19"/><path d="M48 58V25Q57 13 66 25V56 M54 55V29Q57 22 60 29V55"/></svg>':'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M11 70L22 27 42 11 73 17 91 70Z M30 70V47Q49 18 70 47V70 M12 71H90 M28 30L35 45 M69 24L65 39 M49 12L48 27"/></svg>';}
travelMenu=function(inTitle){const d=$('overlay').querySelector('.buttons');d.innerHTML='';d.className='buttons story-menu chapter-menu';if(inTitle){const freshButton=button('Neues Spiel',()=>{const launch=()=>{state=fresh();saved=null;keys={};abilityTime=0;started=false;begin(false);updateHud();save();};if(typeof playOptionalCinematic==='function')playOptionalCinematic('intro.mp4',launch);else launch();},true);freshButton.className='story-link new-game';d.append(freshButton);const go=button('Weiterspielen',()=>begin(false));go.className='story-link continue';d.append(go);}else{const go=button('Weiterspielen',close,true);go.className='story-link continue';d.append(go);}const settingsButton=button('Einstellungen',()=>settings(inTitle));settingsButton.className='story-link settings-link';d.append(settingsButton);};
title=function(){show('<section class="panel title illustrated-title"><span class="eyebrow">Ein Leseabenteuer</span><h1>QUIRREL</h1><p class="subtitle">Dem Wind entgegen</p><div class="title-flourish">◇</div><div class="buttons"></div><p class="fine">Ein inoffizielles Fan-Abenteuer · Mit Tastatur spielen</p></section>','title');travelMenu(true);};
$('pauseButton').onclick=()=>pause();
title();save();

const oldExpPlatform=drawPlatform;
drawPlatform=function(q){if(!isExp())return oldExpPlatform(q);const moss=zone()[1]==='moss',ash=zone()[1]==='ash';const depth=q.h>35?55:26;path([[q.x,q.y],[q.x+q.w,q.y],[q.x+q.w-12,q.y+depth*.65],[q.x+q.w*.72,q.y+depth],[q.x+q.w*.46,q.y+depth*.7],[q.x+q.w*.2,q.y+depth*1.2],[q.x+9,q.y+depth*.6]],ash?'#382e2b':'#293a3b','#53615b');line(q.x,q.y,q.x+q.w,q.y,moss?'#78926a':ash?'#968172':'#849089',3);for(let x=q.x+12;x<q.x+q.w-12;x+=29){line(x,q.y+3,x+8,q.y+depth*.7,'#111e24',1);if(moss){line(x,q.y-1,x-4,q.y-6,'#8d9e6b',2);line(x+6,q.y,x+10,q.y-4,'#75875c',2);}}};
