// Starfall Town — game entry (TypeScript source, zero dependencies, no network).
// Served by ../serve.ts with a JavaScript MIME type so desktop Chrome can run it as-is.
const cv=document.getElementById('c'),ctx=cv.getContext('2d');let W,H;function rs(){W=cv.width=innerWidth*devicePixelRatio;H=cv.height=innerHeight*devicePixelRatio}addEventListener('resize',rs);rs();
const WORLD={w:2400,h:1800};
const player={x:1200,y:1050,r:22,speed:340,face:1};
const keys={};let joy={x:0,y:0},running=false,timeLeft=180,score=0,starsGot=0,questStage=0,last=0,particles=[];
const landmarks=[
 {x:1200,y:300,name:'灯塔',emoji:'🗼',r:70},{x:420,y:420,name:'风车',emoji:'🎡',r:60},
 {x:1980,y:430,name:'城堡',emoji:'🏰',r:70},{x:480,y:1400,name:'湖畔小屋',emoji:'🏡',r:60},
 {x:1950,y:1420,name:'魔法树',emoji:'🌳',r:65},{x:1200,y:900,name:'中央喷泉',emoji:'⛲',r:60}];
const npcs=[
 {x:1250,y:980,name:'镇长阿婆',emoji:'👵',stage:0,talk:'星尘散落小镇啦！先去中央喷泉看看，再收集星尘点亮灯塔。'},
 {x:560,y:1350,name:'渔夫老陈',emoji:'🎣',stage:1,talk:'湖边有星尘，喷泉边也有。收集满 12 颗就去灯塔找我表妹！'},
 {x:1120,y:380,name:'灯塔守望者',emoji:'🧑‍🚀',stage:2,talk:'集齐 12 颗星尘了吗？靠近灯塔按互动，点亮它！'}];
let stars=[];function seedStars(){stars=[];const pts=[[1200,820],[700,700],[1700,700],[420,1000],[1980,1000],[900,1300],[1500,1300],[600,300],[1800,300],[1200,1500],[300,1600],[2100,1600]];
 stars=pts.map(p=>({x:p[0],y:p[1],got:false,ph:Math.random()*6}))}seedStars();
const trees=[];for(let i=0;i<140;i++){const x=Math.random()*WORLD.w,y=Math.random()*WORLD.h;if(Math.hypot(x-1200,y-900)>180)trees.push({x,y,s:.7+Math.random()*.8})}
const houses=[];for(let i=0;i<26;i++){houses.push({x:200+Math.random()*2000,y:200+Math.random()*1400,c:['#ff8fab','#ffd166','#8ecae6','#b8f1cc','#f4a261'][i%5]})}
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.style.opacity=1;clearTimeout(el._t);el._t=setTimeout(()=>el.style.opacity=0,2400)}
function setQuest(t){document.getElementById('quest').textContent='Quest: '+t}
function burst(x,y,col){for(let i=0;i<26;i++)particles.push({x,y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420-120,life:.8,col})}
function interact(){
 for(const n of npcs){if(Math.hypot(player.x-n.x,player.y-n.y)<95){
   toast(n.name+'：'+n.talk);
   if(n.stage===0&&questStage===0){questStage=1;score+=100;setQuest('收集 12 颗星尘（喷泉、湖边、四角都有）')}
   if(n.stage===1&&questStage===1){score+=50}
   if(n.stage===2&&starsGot>=12){win()}
   updateHud();return}}
 for(const l of landmarks){if(Math.hypot(player.x-l.x,player.y-l.y)<l.r+55){
   if(l.name==='灯塔'&&starsGot>=12){win();return}
   toast('到达地标：'+l.emoji+' '+l.name);score+=30;burst(l.x,l.y,'#ffd166');updateHud();return}}
 toast('附近没有可互动的，靠近 NPC 或地标再试');
}
function win(){if(!running)return;running=false;score+=Math.ceil(timeLeft)*10;
 document.getElementById('overlay').style.display='flex';
 document.querySelector('.card').innerHTML='<h1>🎉 灯塔点亮啦！</h1><p>星尘 '+starsGot+'/12 · 剩余时间 '+Math.ceil(timeLeft)+'s<br>最终得分 <b style="font-size:26px;color:#ffd166">'+score+'</b><br>'+(score>=2600?'S 级探险家！':score>=2000?'A 级探险家':'B 级探险家，再快一点冲 S！')+'</p><button onclick="location.reload()">再玩一次</button>'}
function lose(){if(!running)return;running=false;document.getElementById('overlay').style.display='flex';
 document.querySelector('.card').innerHTML='<h1>🌙 夜幕降临</h1><p>收集到星尘 '+starsGot+'/12，得分 '+score+'<br>星尘分布在喷泉、湖边和地图四角，<br>先找镇长阿婆，再按路线收集会更快！</p><button onclick="location.reload()">再试一次</button>'}
function updateHud(){document.getElementById('stars').textContent=starsGot;document.getElementById('score').textContent=score;document.getElementById('time').textContent=Math.max(0,Math.ceil(timeLeft))}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e'&&running)interact()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.getElementById('act').addEventListener('click',()=>{if(running)interact()});
const joyEl=document.getElementById('joy'),knob=document.getElementById('knob');let joyId=null;
joyEl.addEventListener('pointerdown',e=>{joyId=e.pointerId;joyEl.setPointerCapture(joyId);moveJoy(e)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joyId)moveJoy(e)});
const endJoy=e=>{if(e.pointerId===joyId){joyId=null;joy={x:0,y:0};knob.style.left='34px';knob.style.top='34px'}};
joyEl.addEventListener('pointerup',endJoy);joyEl.addEventListener('pointercancel',endJoy);
function moveJoy(e){const r=joyEl.getBoundingClientRect();let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const d=Math.hypot(dx,dy),max=42;if(d>max){dx*=max/d;dy*=max/d}knob.style.left=(34+dx)+'px';knob.style.top=(34+dy)+'px';joy={x:dx/max,y:dy/max}}
document.getElementById('start').onclick=()=>{document.getElementById('overlay').style.display='none';running=true;last=performance.now();requestAnimationFrame(loop);toast('先去中央广场找镇长阿婆 👵')};
function loop(t){if(!running)return;const dt=Math.min(.033,(t-last)/1000);last=t;timeLeft-=dt;if(timeLeft<=0){updateHud();lose();return}
 let vx=joy.x,vy=joy.y;
 if(mouseDown){const dx=mouseX-innerWidth/2,dy=mouseY-innerHeight/2;const d=Math.hypot(dx,dy);if(d>24){vx+=dx/d;vy+=dy/d}}
 if(keys['a']||keys['arrowleft'])vx-=1;if(keys['d']||keys['arrowright'])vx+=1;
 if(keys['w']||keys['arrowup'])vy-=1;if(keys['s']||keys['arrowdown'])vy+=1;
 const m=Math.hypot(vx,vy);if(m>0){vx/=Math.max(1,m);vy/=Math.max(1,m);player.x+=vx*player.speed*dt;player.y+=vy*player.speed*dt;if(vx)player.face=vx>0?1:-1}
 player.x=Math.max(40,Math.min(WORLD.w-40,player.x));player.y=Math.max(40,Math.min(WORLD.h-40,player.y));
 for(const s of stars){if(!s.got&&Math.hypot(player.x-s.x,player.y-s.y)<46){s.got=true;starsGot++;score+=150;burst(s.x,s.y,'#ffe066');toast('⭐ 星尘 +1（'+starsGot+'/12）');if(starsGot===12){questStage=2;setQuest('星尘集齐！去北方灯塔按互动点亮它 🗼')}}}
 particles=particles.filter(p=>(p.life-=dt)>0);particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt});
 updateHud();draw(t/1000);requestAnimationFrame(loop)}
function draw(t){const dpr=devicePixelRatio,camX=Math.max(0,Math.min(WORLD.w-W/dpr,player.x-W/dpr/2)),camY=Math.max(0,Math.min(WORLD.h-H/dpr,player.y-H/dpr/2));
 ctx.save();ctx.scale(dpr,dpr);ctx.translate(-camX,-camY);
 const g=ctx.createLinearGradient(0,0,0,WORLD.h);g.addColorStop(0,'#7ec850');g.addColorStop(1,'#3e9b4f');ctx.fillStyle=g;ctx.fillRect(0,0,WORLD.w,WORLD.h);
 ctx.strokeStyle='rgba(255,240,200,.55)';ctx.lineWidth=46;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(1200,180);ctx.lineTo(1200,1650);ctx.moveTo(200,900);ctx.lineTo(2200,900);ctx.stroke();
 ctx.fillStyle='#57b7e8';ctx.beginPath();ctx.ellipse(480,1500,300,150,0,0,7);ctx.fill();
 ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(1200,900,120,0,7);ctx.fill();
 for(const h of houses){ctx.fillStyle=h.c;ctx.fillRect(h.x-34,h.y-26,68,52);ctx.fillStyle='#8d5524';ctx.beginPath();ctx.moveTo(h.x-42,h.y-26);ctx.lineTo(h.x,h.y-62);ctx.lineTo(h.x+42,h.y-26);ctx.fill()}
 ctx.font='34px serif';ctx.textAlign='center';
 for(const tr of trees){ctx.font=(34*tr.s)+'px serif';ctx.fillText('🌲',tr.x,tr.y)}
 for(const l of landmarks){ctx.font='72px serif';ctx.fillText(l.emoji,l.x,l.y+10);ctx.font='bold 20px system-ui';ctx.fillStyle='#fff';ctx.shadowColor='#000';ctx.shadowBlur=6;ctx.fillText(l.name,l.x,l.y+58);ctx.shadowBlur=0}
 for(const s of stars){if(s.got)continue;const bob=Math.sin(t*3+s.ph)*8;ctx.font='40px serif';ctx.fillText('⭐',s.x,s.y+bob)}
 for(const n of npcs){ctx.font='52px serif';ctx.fillText(n.emoji,n.x,n.y+Math.sin(t*2+n.x)*4);ctx.font='bold 17px system-ui';ctx.fillStyle='#fff';ctx.shadowColor='#000';ctx.shadowBlur=5;ctx.fillText(n.name,n.x,n.y+42);ctx.shadowBlur=0;
  if(Math.hypot(player.x-n.x,player.y-n.y)<95){ctx.font='26px serif';ctx.fillText('💬',n.x+34,n.y-42)}}
 for(const p of particles){ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,5,0,7);ctx.fill()}ctx.globalAlpha=1;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(player.x,player.y+26,24,9,0,0,7);ctx.fill();
 ctx.font='56px serif';ctx.save();ctx.translate(player.x,player.y);ctx.scale(player.face,1);ctx.fillText('🧒',0,14+Math.abs(Math.sin(t*8))* -4);ctx.restore();
 ctx.restore();
 // minimap
 const mw=132,mh=99,mx=W/dpr-mw-12,my=64;ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(mx,my,mw,mh);
 ctx.fillStyle='#ffd166';for(const s of stars)if(!s.got)ctx.fillRect(mx+s.x/WORLD.w*mw-2,my+s.y/WORLD.h*mh-2,4,4);
 ctx.fillStyle='#ff6b9d';ctx.beginPath();ctx.arc(mx+player.x/WORLD.w*mw,my+player.y/WORLD.h*mh,5,0,7);ctx.fill();
}

// Mouse controls: hold left button to walk toward pointer; right-click or double-click to interact.
let mouseDown=false,mouseX=0,mouseY=0;
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){mouseDown=true;mouseX=e.clientX;mouseY=e.clientY}});
addEventListener('pointermove',e=>{if(mouseDown){mouseX=e.clientX;mouseY=e.clientY}});
addEventListener('pointerup',e=>{if(e.button===0)mouseDown=false});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(running)interact()});
cv.addEventListener('dblclick',()=>{if(running)interact()});

draw(0);
