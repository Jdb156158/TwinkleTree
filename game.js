'use strict';
const play=$('#main'),pause=$('#pause'),sound=$('#sound'),back=$('#home'),statusText=$('[role=status]');
let audio,audible=true,best=0,pressed=false;
try{best=Number(localStorage.getItem('twinkle-tree-best'))||0}catch{}
function startAudio(){
 if(!audible||!window.AudioContext)return;
 audio??=new AudioContext();
 if(audio.state==='suspended')audio.resume()
}
function tone(f,to,seconds,delay=0,gain=.056,wave='sine'){
 if(!audio||!audible)return;
 const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+delay;
 o.type=wave;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+seconds);
 v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(gain,t+.009);v.gain.exponentialRampToValueAtTime(.001,t+seconds);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+seconds)
}
function chime(notes){notes.forEach((f,i)=>tone(f,f,.28,.095*i))}
function layout(){
 const size=min(innerWidth/W,innerHeight/H);
 $('main').style.width=W*size+'px';$('main').style.height=H*size+'px';
 $('#controls').style.transform='scale('+size+')';
 const k=clamp(size*devicePixelRatio,1,3);
 canvas.width=Math.round(W*k);canvas.height=Math.round(H*k);
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 c.lineCap=c.lineJoin='round'
}
window.addEventListener('resize',layout);
layout();
const bedY=692,contact=bedY-28,step=1/120;
let mode='home',remaining=30,clock=0,count=0,hung=[],ball=null,pad=210;
let wait=0,shake=0,miss=0,finish=0,person=0,side=-1,pointer=null,keys=0;
let sparkles=[],trail=[],elapsed=0,combo=0,popping=0;
function show(name){
 mode=name;pressed=false;pointer=null;keys=0;
 const game=name==='play';
 play.hidden=game;pause.hidden=!game;
 back.hidden=game||name==='home';
 play.textContent=({home:'开始游戏',pause:'继续游戏',over:'再来一次'})[name]||'';
 play.style.top=(name==='home'?706:534)+'px';
 sound.style.left=(game?140:366)+'px';
 canvas.style.cursor=game?'ew-resize':'default';
 statusText.textContent=name==='over'?'本局挂上 '+count+' 颗彩球，最佳 '+best+' 颗。':''
}
function start(){
 startAudio();
 if(mode!=='pause'){
  remaining=30;count=0;pad=210;hung=Array(6).fill(null);side=1;
  combo=finish=person=miss=shake=elapsed=popping=0;
  wait=.26;ball=null;sparkles=[];trail=[];
  chime([523,659,784])
 }
 show('play')
}
function stop(){
 if(mode==='play'&&!finish)show('pause')
}
play.onclick=start;
play.onpointerdown=()=>pressed=true;
pause.onclick=stop;
back.onclick=()=>show('home');
sound.onclick=()=>{
 audible=!audible;
 sound.setAttribute('aria-label',audible?'关闭音效':'开启音效');
 if(audible){startAudio();tone(690,920,.17)}
};
function movePad(x){pad=clamp(x,76,344)}
function steer(e){
 const rect=canvas.getBoundingClientRect();
 movePad((e.clientX-rect.left)*W/rect.width)
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||mode!=='play'||finish)return;
 startAudio();pointer=e.pointerId;canvas.setPointerCapture(pointer);canvas.style.cursor='none';steer(e)
};
canvas.onpointermove=e=>{if(pointer===e.pointerId)steer(e)};
function release(e){pressed=false;if(pointer===e.pointerId){pointer=null;canvas.style.cursor='ew-resize'}}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('blur',()=>{keys=0;pointer=null});
const directions={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};
window.addEventListener('keydown',e=>{
 if(directions[e.code]&&mode==='play'){keys=directions[e.code];e.preventDefault()}
 if(e.repeat)return;
 if(e.code==='Space'||e.code==='Escape'){
  e.preventDefault();
  if(mode==='play')stop();
  else if(e.code==='Space'||mode==='pause')start()
 }
 if(e.code==='KeyM')sound.click()
});
window.addEventListener('keyup',e=>{if(keys===directions[e.code])keys=0});
function serve(){
 side=-side;person=1.33;
 ball={x:210+side*156,y:577,vx:-side*(39+Math.random()*25),vy:-232,g:385,flight:false,spin:0};
 tone(260,570,.18,0,.04)
}
// The guide and the live shot share a fixed-step trajectory, including wall reflections.
function advance(a,center){
 a.vy+=a.g*step;a.x+=a.vx*step;a.y+=a.vy*step;
 let event='';
 if(a.x<29||a.x>391){
  a.x=a.x<29?58-a.x:782-a.x;
  a.vx=-a.vx;event='wall'
 }
 if(a.flight){
  for(let i=0;i<6;i++){
   const h=hooks[i];
   if(!hung[i]&&hypot(a.x-h.x,a.y-ringGap-h.y-9)<30)return i
  }
 }
 if(a.vy>0&&a.y>=contact&&a.y-a.vy*step<contact){
  const dx=a.x-center;
  if(abs(dx)>84)return 'drop';
  a.y=contact;a.vx=clamp(dx/72,-1,1)*496;
  a.vy=-937;a.g=850;a.flight=true;
  return 'bounce'
 }
 return event
}
function predict(x){
 const a={...ball},line=[];
 let hit=-1,landing=null,bounced=false;
 for(let i=0;i<480;i++){
  const e=advance(a,x);
  if(typeof e==='number'){hit=e;break}
  if(e==='bounce'||e==='drop'){
   if(bounced)break;
   landing={x:a.x,ok:e==='bounce'};
   if(!landing.ok)break;
   bounced=true
  }
  if(i%4===0)line.push({x:a.x,y:bounced?a.y-ringGap:a.y,up:bounced});
  if(bounced&&a.y<235&&a.vy>0)break
 }
 return {hit,line,landing}
}
function burst(x,y,n,colors){
 for(let i=0;i<n;i++){
  const a=TAU*i/n,v=65+Math.random()*126;
  sparkles.push({x,y,vx:v*cos(a),vy:v*sin(a)-42,time:0,color:colors[i%colors.length]})
 }
}
function hang(i){
 const h=hooks[i];
 hung[i]={id:count,side:h.side,time:clock,x:ball.x,y:ball.y-ringGap};
 count++;combo++;popping=.65;
 burst(h.x,h.y,17,['#fff5ad','#ffd12f','#fff','#ff8bb2']);
 statusText.textContent='已挂上 '+count+' 颗彩球';
 const note=[523,587,659,784,880,1047][count-1];
 chime([note,note*1.25,note*1.5]);
 ball=null;wait=.37;
 if(count===6){
  finish=1.9;
  for(const v of hooks)burst(v.x,v.y,12,['#ffec62','#f6798c','#a1faff']);
  chime([523,659,784,1047,1319,1568])
 }
}
function update(){
 if(mode==='pause')return;
 clock+=step;
 if(mode!=='play')return;
 for(const s of sparkles){
  s.time+=step;s.vy+=step*345;s.x+=s.vx*step;s.y+=s.vy*step
 }
 sparkles=sparkles.filter(s=>s.time<.68);
 trail=trail.filter(p=>clock-p.time<.19);
 shake=max(0,shake-step);miss=max(0,miss-step);person=max(0,person-step);
 popping=max(0,popping-step);
 if(finish){
  finish-=step;
  if(finish<=0){
   best=max(best,count);
   try{localStorage.setItem('twinkle-tree-best',best)}catch{}
   show('over')
  }
  return
 }
 elapsed+=step;
 const sec=Math.ceil(remaining);
 remaining=max(0,30-elapsed);
 if(remaining===0){finish=.7;chime([523,392,330]);return}
 if(sec!==Math.ceil(remaining)&&sec<=6)tone(900,630,.105);
 if(keys)movePad(pad+keys*460*step);
 if(!ball){wait-=step;if(wait<=0)serve();return}
 if(ball.dropped){
  ball.y+=ball.vy*step;ball.spin+=step*7;
  if(ball.y>885){ball=null;wait=.08}
  return
 }
 const event=advance(ball,pad);
 if(typeof event==='number'){hang(event);return}
 if(event==='bounce'){
  shake=.33;
  tone(160,650,.22,0,.089,'triangle');tone(480,870,.12,.04);
  burst(ball.x,bedY,9,[cream,'#fff47a'])
 }
 if(event==='wall')tone(690,480,.1);
 if(event==='drop'){
  ball.dropped=true;miss=.95;combo=0;tone(490,117,.28)
 }
 if(ball.flight&&ball.vy<0)trail.push({x:ball.x,y:ball.y,time:clock});
 ball.spin=mix(ball.spin,clamp(ball.vx/2600,-.18,.18),.12)
}
function hud(){
 const seconds=Math.ceil(remaining),alert=seconds<=5;
 for(let x of [12,300]){
  box(x,14,108,49,24,'#101b4f','#94ceff',2);
  box(x+4,18,100,40,20,'#172865')
 }
 dot(39,38,16,gold,ink,1.8);dot(39,38,12,'#213262');
 box(35,18,8,6,2,gold,ink,1.5);
 path('M39 28V38L46 42',null,cream,2.5);
 bold(String(seconds),83,39,28,alert?'#ff6c73':cream);
 local(326,38,0,.58);ring();dot(0,9,20,red,ink,3);star(0,10,11,gold,null);end();
 bold(count+' / 6',371,39,22,cream);
 speaker(162,audible);roundBtn(258,35);
 for(let x of [250,261])box(x,26,5,18,2,cream);
 if(alert&&!finish){
  const k=seconds-remaining;
  if(k<.6){
   c.save();c.globalAlpha=(.6-k)*.56;
   bold(seconds+'',210,303,127-32*k,'#fffef7',ink,12);end()
  }
 }
}
function guide(g){
 const {line,landing,hit}=g;
 if(!landing)return;
 for(let j=0;j<line.length;j++){
  const p=line[j];
  if(p.up&&p.y<130)continue;
  if(!p.up&&p.y<ball.y+25)continue;
  if(j&&hypot(p.x-line[j-1].x,p.y-line[j-1].y)<13&&j%2)continue;
  const color=!p.up?'#fff':hit<0?'#e8faff':'#ffed72';
  dot(p.x,p.y,2.85,color,'#2f356cbd',1.25)
 }
 const x=landing.x;
 if(!landing.ok){
  local(x,bedY-6+3*sin(clock*8));
  oval(0,8,25,6,'#f8455144','#ef3955',2);
  path('M-10 -13L0 -5L10 -13',null,'#f33643',5);end()
 }else{
  oval(x,bedY-4,13,5,'#fff69392','#fffdd0',1.5)
 }
}
function drawGame(){
 const aiming=ball&&!ball.dropped&&ball.vy>-65&&ball.y>320&&!finish;
 const g=aiming?predict(pad):null;
 decorated(clock,hung,g?g.hit:-1);
 if(person>0){
  const k=clamp(person*2.6)*clamp((1.33-person)*8);
  local(0,0);
  c.clip(path('M0 649Q110 605 231 652Q320 680 420 649V392H0Z'));
  local(210+side*(309-136*k),599,-side*.25,.82);
  bear(0,0,1,0,clock);end();end()
 }
 trampoline(pad,bedY,16*sin((.33-shake)*27)*pow(shake/.33,2),pad);
 if(g)guide(g);
 if(!finish&&mode==='play'&&(pointer!==null||elapsed<1.75)){
  const dx=pointer===null?26*sin(4*clock):0;
  glove(pad+dx,bedY+9+shake*12)
 }
 for(let j=0;j<trail.length;j+=2){
  const p=trail[j],k=1-(clock-p.time)/.19;
  dot(p.x,p.y,14*k,'rgba(255,217,59,'+(.56*k)+')');
  dot(p.x,p.y,6*k,'#fff996')
 }
 if(ball){
  halo(ball.x,ball.y-11,56);
  bauble(count,ball.x+sin(ball.spin)*ringGap*.55,ball.y-cos(ball.spin)*ringGap,1,ball.spin,clock,ball.dropped?'ouch':'happy')
 }
 for(const s of sparkles){
  const r=8*(1-s.time/.68);
  star(s.x,s.y,r,s.color,'#47327570',1,s.time*11)
 }
 if(popping>0){
  const h=hooks[hung.findIndex(a=>a&&a.id===count-1)];
  bold('+1',h.x,h.y-15-(.65-popping)*36,26,'#ffeb5b',ink,5)
 }
 if(count===6&&mode==='play'){
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){
   const h=hooks[i];
   const k=.5+.5*sin(10*clock+i);
   dot(h.x,h.y+80,61,spot(h.x,h.y+80,61,'rgba(255,201,100,'+(.15+.15*k)+')','#ffcc5500'))
  }
  c.restore();
  for(let i=0;i<20;i++){
   const x=(i*89+42)%415,y=150+(clock*105+i*119)%470;
   flash(x,y,8+6*sin(clock*8+i),cream,clock)
  }
 }
 hud();
 const msg=finish?(count===6?'亮灯啦！':'时间到！'):miss?'没接住，再来一颗！':combo>1&&popping>0?combo+' 连挂！':elapsed<3?'←   左右拖动蹦床接球   →':'看准虚线，用蹦床两侧改变方向';
 bold(msg,210,799,18,cream,'#87213a',3)
}
function panel(){
 const win=count===6,paused=mode==='pause';
 box(0,0,W,H,0,'#0a103e99');
 box(39,193,342,485,37,'#6686c6',ink,4);
 box(39,184,342,485,37,grad(184,463,'#fffdf4','#d4edff'),ink,4);
 c.setLineDash([5,6]);box(49,194,322,464,30,null,'#7aaacf',2);c.setLineDash([]);
 ribbon(210,189,1.65);
 bold(paused?'休息一下':win?'圣诞树点亮啦！':'时间到啦！',210,252,32,win?'#c72143':ink);
 for(let j=0;j<6;j++){
  const x=131+j%3*79,y=303+Math.floor(j/3)*104;
  if(j<count)bauble(j,x,y,.88,.06*sin(clock*3+j),clock,'joy');
  else{
   dot(x,y+40,25,'#b4d2e7','#799fc3',2);
   star(x,y+40,13,'#e6f7ff',null);
   dot(x,y+6,12,null,'#799fc3',5)
  }
 }
 bold('已挂上 '+count+' / 6 颗',210,492,23,ink);
 const info=paused?'拖动蹦床，让虚线穿过空挂钩':win?'用时 '+(30-remaining).toFixed(1)+' 秒':'最佳纪录  '+best+' / 6';
 bold(info,210,520,16,'#376494');
 button(574,play.textContent,pressed);
 bold('返回首页',210,644,18,'#325283')
}
function render(){
 snowfall(clock);
 if(mode==='home'){title(clock,pressed,best);speaker(388,audible);return}
 drawGame();
 if(mode!=='play')panel()
}
let last=performance.now(),carry=0;
function frame(now){
 carry+=clamp((now-last)/1000,0,.15);last=now;
 while(carry>=step){update();carry-=step}
 render();requestAnimationFrame(frame)
}
show('home');requestAnimationFrame(frame)
