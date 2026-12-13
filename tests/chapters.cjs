const vm=require('vm'),fs=require('fs'),assert=require('assert');
const context=new Proxy({}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});return t[k]||(()=>{})},set(t,k,v){t[k]=v;return true}});
const elements={};
function el(){return {style:{setProperty(){}},className:'',innerHTML:'',textContent:'',children:[],append(...nodes){this.children.push(...nodes)},focus(){},setAttribute(){},getContext(){return context},querySelector(selector){return selector==='.buttons'?elements.buttons:selector==='.area small'?elements.chapterLabel:el()}}}
const box={Image:function(){this.complete=false},console,Math,JSON,Set,document:{getElementById:id=>elements[id]||(elements[id]=el()),createElement:el,addEventListener(){},hidden:false},window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},requestAnimationFrame(){},setInterval(){}};
elements.buttons=el();elements.chapterLabel=el();
vm.createContext(box);
for(const file of ['game.js','visuals.js','animation.js','journey.js','wastes.js'])vm.runInContext(fs.readFileSync(__dirname+'/../dist/'+file,'utf8'),box);
const run=code=>vm.runInContext(code,box);
run('startAudio=()=>{}');
function click(label){const btn=elements.buttons.children.find(b=>b.textContent===label);assert(btn,'Button nicht gefunden: '+label);btn.onclick()}
function menu(){elements.buttons.children=[];run('title()')}

menu();assert(!elements.buttons.children.some(b=>b.textContent==='Zur Wüstenreise'||b.textContent==='Zu den alten Höhlen'));
run('state.geo=123;state.inventory.push("Alter Fund");state.room=14');
click('Neues Spiel');assert(run('state.room===0&&state.geo===0&&state.inventory.length===0&&state.visited.length===1'));
assert.equal(elements.chapterLabel.textContent,'KAPITEL I · ALTE HÖHLEN');

run('state.geo=38;state.energy=60;state.key=true;state.inventory.push("Alter Fund")');
elements.buttons.children=[];run('win()');click('Reise in die Wüste fortsetzen');
assert(run('state.room===14&&state.won&&state.geo===63&&state.energy===60&&state.inventory.includes("Alter Fund")'));
assert.equal(elements.chapterLabel.textContent,'KAPITEL II · WÜSTENREISE');

run('state.room=22;state.geo=88;started=false');menu();click('Weiterspielen');
assert(run('state.room===22&&state.geo===88'),'Weiterspielen muss den gespeicherten Raum übernehmen');
console.log('PASS: einheitlicher Kapitelpfad, Neues Spiel in den Höhlen, Übergang mit Fortschritt, Weiterspielen im gespeicherten Raum.');
