// Run with Node.js. Simulates input and the frame loop without a display.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const code=html.split('<script>')[1].split('</script>')[0];
const store={supercar_bank:'4500'};
function load(block=false){
 const els={},noop=()=>{},canvas=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(t,k)=>t[k]||noop});
 function register(src){for(const [,id] of src.matchAll(/id="(\w+)"/g))els[id]={style:{setProperty:noop},blur:noop,classList:{add:noop,remove:noop},setPointerCapture:noop,getBoundingClientRect:()=>({left:0,width:100}),getContext:()=>canvas,set innerHTML(v){register(v)}}}
 register(html.split('<script>')[0]);
 const env=vm.createContext({document:{addEventListener:noop,getElementById:id=>els[id],querySelectorAll:()=>[]},window:{},requestAnimationFrame:noop,setTimeout:noop,localStorage:{getItem:k=>{if(block)throw Error();return store[k]},setItem:(k,v)=>{if(block)throw Error();store[k]=String(v)}},assert,console});
 vm.runInContext('Math.random=()=>0.45',env); vm.runInContext(code,env);
 return s=>vm.runInContext(s,env)
}
const run=load();
run(`
let time=0;START.time=1; // fullt tempo gör testet enklare att räkna på
function advance(n){for(let i=0;i<n;i++)frame(time+=1000/60)}
advance(5);
// Ingen åldersfråga: första knappen leder direkt till loppen.
$('career').onclick();$('race0').onclick();assert.equal(mode,'race');menu();
assert.equal(bank,4500);assert.ok($('sky').disabled);
$('city').onclick();$('visit0').onclick();$('drivecity').onclick();const finger=(type,x,y,id='gas',n=1)=>$('pedals')['onpointer'+type]({pointerId:n,clientX:x,clientY:y,target:{id}});
finger('down',100,100);assert.ok(gas&&!turbo&&!brake);
finger('move',100,60);assert.ok(gas&&turbo);finger('move',100,95);assert.ok(gas&&!turbo);
finger('move',100,150);assert.ok(brake&&!gas);finger('move',100,112);assert.ok(gas&&!brake);
finger('up',100,112);assert.ok(!gas);finger('down',0,0,'turbo');assert.ok(gas&&turbo);finger('up',0,0);
finger('down',100,100);
advance(100);assert.equal(stage,1);volt();advance(60);assert.equal(money,100);
advance(120);assert.equal(stage,2);
$('bank').onclick();let pos=y;advance(90);assert.equal(y,pos);
money=1500;$('in').onclick();assert.equal(bank,5500);$('out').onclick();assert.equal(bank,4500);$('back').onclick();
input('gas',1);
for(let i=0;i<1800&&stage<4;i++)advance(1);
console.log(stage,x,y,goal,clock);assert.equal(stage,4);assert.ok(!unlocked);
for(let i=0;i<1500&&mode==='city';i++){
 // Kör längs gatorna: först upp till rätt tvärgata, sedan i sidled till målet.
 let onStreet=Math.abs(y-goal[1])<25,tx=onStreet?goal[0]:grid(x),ty=onStreet?goal[1]:goal[1];
 let delta=Math.atan2(tx-x,y-ty)-a;
 input('wheel',clamp(Math.atan2(Math.sin(delta),Math.cos(delta))*4,-1,1));
 advance(1)
}
assert.equal(mode,'sky');assert.ok(unlocked);assert.ok($('turbo').disabled);
input('gas',1);input('turbo',1);assert.ok(!turbo);advance(160);assert.ok(chase);
advance(80);assert.ok(chase>2);
input('wheel',1);advance(320);assert.ok(!chase);
start('sky');advance(270);input('gas',1);advance(165);assert.ok(!chase);assert.ok(signal>375);
// Framtidsvärlden: fångad tre gånger = slut, i mål = rekord.
start('sky');for(let i=0;i<5;i++){assert.equal(mode,'sky');chase=1;gap=-1;advance(1)}assert.equal(mode,'menu');
start('sky');let before=money;traffic=[];clock=50;p.speed=190;dist=D().sky-2;signal=1e9;advance(2);assert.equal(mode,'menu');assert.equal(money-before,5000);assert.ok(bests[0]>0);assert.equal(skyWins,1);start('sky');assert.equal(D().sky,6700);
// Banan: bara gas räcker inte till vinst, men den som ligger först får fullt pris.
start('race',4);input('gas',1);advance(2400);assert.equal(mode,'menu');assert.ok(!$('title').textContent.includes('VANN'));
for(let n of [4,10]){start('race',n);advance(160);p.progress=n-.001;p.speed=300;let prev=money;advance(5);assert.equal(mode,'menu');assert.equal(money-prev,FREE.prize)}
// Karriär: ett rent vunnet lopp ger två stjärnor, som bara betalas ut en gång.
const finish=i=>{let e=RACES[i];start('race',e.laps,e);advance(160);p.progress=e.laps-.001;p.speed=300;opponents.forEach(o=>o.progress=0);let was=money;advance(5);assert.equal(mode,'menu');return money-was};
stars=0;assert.equal(finish(0),4000);assert.equal(stars,3);assert.equal(finish(0),2000);
career();$('race2').onclick();assert.equal(mode,'menu');$('race1').onclick();assert.equal(mode,'race');
finish(1);finish(2);assert.ok(bossOpen());stars=0b001011011;assert.ok(!bossOpen());stars=0b011011011;assert.ok(bossOpen());
career();$('race3').onclick();assert.ok(event.boss&&opponents.length===1);
// Bossen lägger olja, och oljan gör att man sladdar.
advance(160);p.progress=1;opponents[0].progress=1.1;opponents[0].oilTime=0;advance(2);assert.equal(oils.length,1);
p.speed=300;p.air=0;p.slip=0;p.lane=oils[0].lane;p.progress=1+oils[0].at-.0005;advance(2);assert.ok(p.slip>0&&p.crashes>0);
finish(3);assert.ok(boss&&owned&16);
// "En gång till" startar samma lopp igen.
$('again').onclick();assert.equal(mode,'race');assert.ok(event.boss);
// Dubbelvolt: två tryck i rad räcker.
start('race');advance(150);jump(1.42,true);let had=money;volt();volt();advance(80);assert.ok(p.double);assert.equal(money-had,400);
// Ratten är rättvänd: höger på ratten är bilens höger runt hela varvet.
for(let f of [0,.25,.5,.75]){start('race');p.wait=0;p.progress=f;let h=angle(f),q=point(f,0);steer=1;race(.1);let w=point(f,p.lane);assert.ok((w.x-q.x)*Math.cos(h)+(w.y-q.y)*Math.sin(h)>0)}
// Nivå 1 är snäll: en sen volt ger ingen krasch. Senare nivåer är snabbare, hårdare och ger mer.
let keep=[stars,beaten,round];round=1;start('race',3,RACES[0]);let easy=opponents[0].pace;advance(200);
start('race',3,RACES[0]);round=4;start('race',3,RACES[0]);assert.ok(opponents[0].pace>easy&&D().cops===5&&D().soft===2);
round=1;start('race',3,RACES[0]);p.wait=0;
let c0=p.crashes;p.air=0;p.roll=0;jump(.2,false);volt();let sp=p.speed;flight(.21);assert.equal(p.crashes,c0);assert.equal(p.speed,sp);
// Paus stoppar spelet och går att fortsätta från.
p.speed=200;let at=p.progress;$('pause').onclick();advance(60);assert.equal(p.progress,at);$('resume').onclick();advance(10);assert.ok(p.progress>at);
// Förlorar man blir nästa försök lite lättare.
start('race',3,RACES[0]);let hard=opponents[0].pace;fails[RACES[0].name]=3;start('race',3,RACES[0]);assert.ok(opponents[0].pace<hard);fails={};
// Pilen följer gatorna.
start('city');goal=[840,-420];x=0;y=-100;assert.equal(guide().join(),'0,-420');y=-420;assert.equal(guide()[0],840);
// Isvärlden och vulkanen: egna banor, bossar och bilar.
let k3=[beaten,round,owned,vehicle,levels.map(l=>[...l])];
for(let n of [2,3]){
 round=n;let e=RACES[3];start('race',e.laps,e);assert.equal(world,WORLDS[n-1]);
 for(let f=0;f<1;f+=.05){let q=point(f),w=point(f+.0005),h=angle(f);assert.ok(Math.abs(Math.atan2(Math.sin(Math.atan2(w.x-q.x,q.y-w.y)-h),Math.cos(Math.atan2(w.x-q.x,q.y-w.y)-h)))<.05);
  assert.ok(q.x>40&&q.x<400&&q.y>40&&q.y<440)}
 p.wait=0;p.speed=0;p.progress=1;opponents[0].progress=1.1;opponents[0].oilTime=0;race(1/60);
 assert.equal(oils.length,n===2?1:2);
 let o=oils[0];p.lane=o.lane;p.progress=1+(o.at%1)-.01;race(1/60);for(let i=0;i<40&&!p.slip;i++){p.speed=250;p.lane=o.lane;race(1/60)}
 assert.ok(p.slip>0);
 finish(3);assert.ok(owned&(1<<WORLDS[n-1].car));
}
round=4;assert.equal(worldOf(round),WORLDS[0]);
[beaten,round,owned,vehicle,levels]=k3;start('city');assert.equal(world,WORLDS[0]);
// Efter bossen kommer nästa nivå. Stjärnorna nollställs men figurerna är kvar.
stars=0b011011011;finish(3);assert.equal(beaten,1);let had2=figures;assert.ok(had2>0);$('next').onclick();assert.equal(round,2);assert.equal(stars,0);assert.equal(figures,had2);
finish(0);assert.ok(figures>had2);[stars,beaten,round]=keep;menu();
// Uppgraderingar kostar pengar och gör bilen snabbare.
menu();money=1000;bank=0;garage();$('part0').onclick();assert.equal(level(0),1);assert.equal(money,0);$('part0').onclick();assert.equal(level(0),1);
levels[0]=[0,0,0,0];
// Turbon tar slut. En sen volt misslyckas.
start('race');advance(150);input('gas',1);input('turbo',1);advance(170);assert.ok(p.empty);
p.roll=0;jump(.3,false);let cashBefore=money;volt();advance(25);assert.equal(money,cashBefore);
// Husen stoppar bilen.
start('city');x=135;y=0;clock=-99;input('gas',1);advance(200);assert.ok(y>-90&&p.speed<30);
start('city');input('gas',1);input('wheel',1);advance(155);assert.ok(storm>0);
menu();money=0;bank=100;garage();$('car3').onclick();assert.equal(vehicle,0);
money=10000;bank=9500;garage();$('car3').onclick();$('back').onclick();assert.equal(vehicle,3);assert.equal(money+bank,4500);levels[3]=[2,0,1,5];save();
`);
load()('assert.ok(unlocked);assert.equal(bank,4500);assert.equal(beaten,1);assert.equal(vehicle,3);assert.equal(levels[3].join(),"2,0,1,5");assert.ok(boss);assert.ok(bossOpen())');
load(true)('assert.ok(!saved);start("race");frame(20)');
const gal=load();
gal(`
START.time=1;menu();$('airplane').onclick();assert.equal(mode,'plane');
$('dropcar').onclick();assert.equal(drops.length,1);$('special').onclick();assert.ok(parked);$('special').onclick();assert.ok(!parked);
$('galaxy').onclick();assert.equal(galaxTime,.5);for(let n=0;n<31;n++)tick(1/60);assert.equal(galaxTime,0);assert.ok(galaxCool>0);
drawGalaxy();menu();$('rocket').onclick();assert.equal(mode,'space');
x=planets[0].x;y=planets[0].y;$('special').onclick();assert.equal(mode,'planet');
x=planetPrize[0];y=planetPrize[1];tick(.01);assert.ok(owned&(1<<7));assert.ok(planetFound);drawGalaxy();
$('special').onclick();assert.equal(mode,'space');menu();garage();$('car7').onclick();assert.equal(vehicle,7);
start('city');activateGalaxy();assert.ok(p.air);drawGalaxy();cityGalaxy(.01);
`);
const adv=load();
adv(`
START.time=1;menu();money=30000;bank=0;beaten=0;shipParts=0;
$('adventure').onclick();$('advCity').onclick();$('visit1').onclick();assert.equal(cityIndex,0);
$('visit0').onclick();$('visitshop').onclick();$('buyship0').onclick();assert.equal(shipParts,1);$('buyship0').onclick();assert.equal(money,27500);$('buyship1').onclick();assert.equal(shipParts,3);
beaten=2;menu();cityMenu();$('visit1').onclick();$('visitshop').onclick();$('buyship2').onclick();cityMenu();$('visit2').onclick();$('visitshop').onclick();$('buyship3').onclick();assert.ok(shipReady());assert.equal(money,7500);
menu();adventure();$('advFinal').onclick();assert.equal(mode,'menu');owned|=(1<<7)|(1<<8)|(1<<9);$('advFinal').onclick();assert.equal(mode,'final');activateUltra();assert.equal(ultraTime,10);assert.equal(ultraCharge,0);
for(let stage=0;stage<3;stage++){assert.equal(finalStage,stage);let pts=finalPoints();for(let i=0;i<pts.length;i++){x=pts[i].x;y=pts[i].y;tick(.01)}}
assert.ok(finalLoop>0);drawFinal();for(let i=0;i<300&&mode==='final';i++)tick(.02);assert.ok(champion);assert.equal(mode,'menu');
start('race');p.wait=0;activateUltra();assert.equal(ultraTime,10);drawUltra();for(let i=0;i<550&&mode==='race';i++)tick(.02);assert.equal(ultraTime,0);
`);
console.log('PASS');
