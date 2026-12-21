'use strict';
const paints=[
 ['#ffb56b','#ff5240','#cc1330'],['#a2f6ff','#27c1fc','#2357bd'],
 ['#fff7a0','#ffbb36','#ed601c'],['#ffcce9','#ff77ae','#d53977'],
 ['#e3d4ff','#a78aff','#6235ca'],['#bdffce','#36d698','#088b82']
];
const ringGap=46;
function halo(x,y,s){
 dot(x,y,s,spot(x,y,s,'#fff78596','#ffb74236','#ffb74200'))
}
function ring(){
 dot(0,0,19,null,ink,11);
 dot(0,0,19,null,grad(-21,43,'#fff488','#ffc22e','#ec7823'),6.7);
 path('M-15 -10Q-11 -18 -3 -18M10 -15L13 -12',null,'#fffeee',3.5)
}
function pet(id,face,blink){
 const [light,main,dark]=paints[id],pink='#ff8479';
 if(id===3)for(let d of [-1,1]){
  local(13*d,-20,.23*d);
  oval(0,-6,7,14,main,ink,2.6);oval(0,-8,3.3,9,'#ffead8');end()
 }
 for(let d of [-1,1]){
  local(0,0,0,d,1);
  if(id===0||id===4){
   path('M11 -22 Q22 -37 25 -29 Q29 -12 23 -6',main,ink,2.8);
   path('M15 -19 L22 -27 L23 -12',id?'#ffb2ce':'#742630')
  }
  if(id===2||id===5){
   dot(17,-20,9,main,ink,2.7);dot(17,-20,5,id===5?'#ccf995':'#b65c38')
  }
  end()
 }
 dot(0,0,28,spot(-9,-12,43,light,main,main,dark),ink,3);
 path('M-24 8Q-17 24 3 23Q16 20 23 13Q8 33 -12 22Z','#99226c2a');
 if(id===0)path('M-24 -4Q-15 -9 0 4Q14 -9 24 -4Q23 17 0 20Q-23 17 -24 -4','#fff5d2');
 if(id===1)path('M0 -6C9 -20 22 -10 22 2C22 24 -22 24 -22 2C-22 -10 -9 -20 0 -6','#fffce6');
 if(id===2||id===3)oval(0,7,12,9,'#fff7dc');
 if(id===4)for(let j=-1;j<=1;j++)oval(j*6,-18+abs(j),2,5,'#7042b1',null,0,.15*j);
 if(id===5)for(let d of [-1,1])oval(10*d,-6,7,8,'#fffcee');
 for(let d of [-1,1]){
  oval(15*d,4,5.5,3,pink);
  local(10*d,-3,0,d,1);
  if(face==='joy'||blink)path('M-4 0Q0 -7 4 0',null,ink,2.8);
  else if(face==='ouch')path('M3 -4L-2 0L3 3',null,ink,2.5);
  else{oval(0,0,3.3,5,ink);dot(-.7,-1.9,1.1,'#fff')}
  end()
 }
 if(id===1)path('M-5 3Q0 -1 5 3Q1 10 -5 3','#ffac12',ink,1.7);
 else if(face==='ouch')oval(0,5,3,3.5,ink);
 else{
  path('M-5 5Q0 7 5 5Q4 12 0 12T-5 5',ink,ink,1.4);
  oval(0,9.7,3.2,1.9,'#ff7575');
  if(id!==5)oval(0,2,2.8,1.9,ink)
 }
 oval(-16,-14,6.3,3.5,'#fff9',null,0,-.68);dot(-10,-19,2.2,'white');
 path('M-10 -25L-9 -31Q0 -34 9 -31L11 -25L7 -22L3 -25L-2 -22L-6 -25L-10 -22Z',grad(-31,10,'#ffed7c','#ffad22'),ink,2)
}
function bauble(id,x,y,s,angle,t,face='happy'){
 local(x,y,angle,s);ring();local(0,ringGap);
 pet(id,face,(t+id*.78)%3.28<.097);end();end()
}
function branch(h,on,lit){
 local(h.x,h.y,0,h.side,1);
 if(lit)halo(-4,15,43);
 const wood='M-48 30Q-9 36 -3 18Q1 10 0 0';
 path(wood,null,ink,19);path(wood,null,'#bc511a',13.5);
 path('M-47 28Q-7 33 -4 14L0 0',null,'#ffad38',10);
 path('M-46 26Q-9 30 -6 17',null,'#ffdd67',3);
 dot(0,0,8.4,lit?'#fffc8c':'#ffbd39',ink,2.3);dot(-2,-3,3,'#ffffbf');
 leaf(-40,33,-1,.56);leaf(-40,33,.01,.53);berry(-42,30,4.1);berry(-36,34,3.4);
 if(!on)flash(1,-1,lit?12:4);end()
}
function decorated(t,hung,aim=-1){
 treeLight(t);
 hooks.forEach((h,i)=>{
  const a=hung[i];
  if(a){
   const k=t-a.time;
   const rot=(sin(10*k)*Math.exp(-3.5*k)*.38+a.side*.045*sin(t*2+i));
   const settle=1-(1-clamp(k/.15))**2;
   const x=h.x-h.side*9,y=h.y+42+4*sin(14*k)*Math.exp(-4*k);
   bauble(a.id,mix(a.x??x,x,settle),mix(a.y??y,y,settle),1,rot,t,'joy')
  }
  branch(h,!!a,aim===i);
  if(aim===i){
   const r=25+3*sin(6*t);
   dot(h.x,h.y+8,r,null,'#ffdc57',2);
   flash(h.x+r*.76,h.y-7,8)
  }
 })
}
function hat(){
 path('M-38 -26Q-44 -90 17 -82Q56 -76 60 -38L29 -43L29 -23Z',grad(-85,60,'#ff8162','#ff313d','#ac1940'),ink,3);
 path('M16 -68Q32 -61 34 -41L53 -45Q34 -50 16 -68','#bf1a35');
 path('M-30 -53Q-24 -69 -9 -72',null,'#ff9b7b',4);
 dot(58,-39,13,'#fff',ink,3);
 path('M-42 -27Q-48 -39 -33 -45Q-10 -53 32 -42Q44 -39 41 -27Q38 -18 31 -20Q-4 -28 -33 -20Q-40 -19 -42 -27',grad(-39,22,'#fffffd','#cae9f8'),ink,3)
}
function bear(x,y,s,ang,t,wave=true){
 local(x,y,ang,s);
 oval(0,55,39,40,'#fcfff7',ink,3);
 for(let d of [-1,1]){
  dot(34*d,-17,14,'#fcfff7',ink,3);dot(34*d,-17,7,'#f59588');
  if(!wave)continue;
  local(33*d,40,d*(1.3+.38*sin(t*5)));
  oval(0,-14,12,24,'#effffc',ink,3);
  box(-13,-28,26,12,5,red,ink,2.5);
  end()
 }
 local(0,27,.12);
 box(-28,0,18,37,4,red,ink,3);box(-26,22,14,6,1,cream);
 box(-39,-8,78,20,10,'#e62847',ink,3);
 for(let j=-2;j<=2;j++)path('M'+(j*13)+' -6l-4 16',null,'#fff4cc',5);
 end();
 oval(0,0,43,33,grad(-12,46,'#fffffc','#fff9ec','#b5ddee'),ink,3);
 for(let d of [-1,1]){
  dot(16*d,-2,4,ink);dot(16*d-1,-3,1.3,'white');
  oval(25*d,7,7,4.4,'#ff9890')
 }
 oval(0,9,15,12,'#ffdfac');oval(0,3,6,4,ink);
 path('M-7 10Q-2 19 0 9Q3 17 7 10M0 8V4',null,ink,2);
 local(0,0,.078);hat();end();end()
}
function trampoline(x,y,compression,distance){
 shadow(x,757,92,13,.36);
 local(x,y);
 for(let d of [-1,1]){
  const u=d*52;
  path('M'+u+' 9v46',null,ink,7);
  for(let j=0;j<4;j++){
   const p=45-(j+1)*(33-compression)/4;
   local(u,p,-.18);
   box(-11,-4,22,8,4,gold,ink,2);box(-8,-2,13,2,1,'#fff7ae');end()
  }
 }
 box(-68,40,136,13,6,grad(40,14,'#ffe997','#f5821e'),ink,3);
 for(let d of [-1,1]){
  local(55*d,51,distance/14);
  dot(0,0,14,'#164476',ink,3);dot(0,0,10,'#3796cc',ink,1.8);
  star(0,0,7,cream,null,0);end()
 }
 local(0,compression,0,1+compression/180,1);
 oval(0,6,77,20,'#cb1641',ink,3.3);
 oval(0,0,77,20,'#ff4744',ink,3.3);
 local(0,0);c.clip(oval(0,0,75,18.6));
 for(let j=-4;j<=4;j++)path('M'+(j*19-6)+' -22l15 44',null,cream,9);
 end();
 oval(0,0,60,13,grad(-15,26,'#0e255c','#156faf'),ink,2.8);
 path('M-54 1Q-38 -14 41 -6',null,'#69c8ec',1.5);
 star(0,0,8,'#a2e7f7',null);ribbon(0,19,.57);
 end();end()
}
function gift(x,y,s,ang,f){
 local(x,y,ang,s);box(-29,-5,58,48,6,f,ink,2.8);box(-33,-7,66,16,4,f,ink,2.7);
 box(-6,-5,12,47,0,'#ffdf56',ink,1.5);ribbon(0,-9,.85);end()
}
function roundBtn(x,y){
 dot(x,y+3,21,'#080c34',ink,2);dot(x,y,21,'#111f5d','#9bc8ff',2)
}
function speaker(x,on){
 roundBtn(x,35);
 local(x,35);
 path('M-12 -4H-7L0 -10V10L-7 4H-12Z',cream,cream,1.5);
 path(on?'M5 -5Q10 0 5 5 M9 -8Q16 0 9 8':'M5 -4L13 4M5 4L13 -4',null,cream,2.5);
 end()
}
function button(y,text,down){
 local(210,y+(down?5:0),0,down?.97:1);
 box(-125,-30,250,78,34,'#971339',ink,4);
 box(-125,-37,250,76,34,grad(-37,78,'#ff9460','#ff4740','#db143b'),ink,4);
 box(-120,-32,240,66,30,null,'#ffdf85',3);
 c.setLineDash([3,5]);box(-114,-26,228,54,25,null,'#fff8c399',1.7);c.setLineDash([]);
 bold(text,-8,5,32,'#862038','#862038',4);bold(text,-8,0,32,'#ffffec','#a4202b',3);
 path('M74 -10L88 0L74 10Z','#fff5a5',ink,2.2);flash(-92,-11,8);end()
}
function logo(word,y,size,top){
 for(let pass=0;pass<4;pass++)for(let i=0;i<word.length;i++){
  const n=i-(word.length-1)*.5;
  local(210+n*size*.99,y+abs(n)*6,n*.115);
  if(pass===0)bold(word[i],0,11,size,ink,ink,24);
  if(pass===1)bold(word[i],0,7,size,'#a21041','#a21041',20);
  if(pass===2)bold(word[i],0,0,size,'#ee2844','#f0313e',18);
  if(pass===3){
   const fill=top?'#ffffef':grad(-40,81,'#fff9a3','#ffdc38','#ffa72e');
   label(word[i],0,0,size,fill,'#b22537',6,800);
   label(word[i],0,0,size,fill,fill,1.1,800)
  }
  end()
 }
}
function title(t,down,best){
 local(0,sin(2*t)*3);
 logo('弹弹',91,87,true);
 logo('圣诞树',195,88,false);
 local(110,68,-.55,.68);hat();end();
 leaf(306,117,-.57,1.45);leaf(310,116,.55,1.36);berry(311,109,10);berry(303,123,9);berry(321,123,8);
 for(let x of [74,205,296]){
  local(x,x===205?148:153,-.07);
  path('M-25 3Q-24 -9 -13 -7Q-6 -17 6 -8Q17 -10 19 0Q17 5 10 3L10 6Q6 13 2 3Q-1 1 -7 5Q-21 2 -25 3','#fff','#29355a',2);end()
 }
 end();
 local(174,221,0,.61);
 decorated(t,hooks.map((h,i)=>({id:[3,4,1,2,5,0][i],side:h.side,time:-3})));end();
 local(51,316,-.52);
 path('M-25 0Q19 -6 83 0Q35 2 -25 0','#fff7d5a6');
 star(85,0,11,gold,ink,2,.11);end();
 star(54,285,13,gold,ink,2,.18);star(350,83,11,cream,ink,2,-.1);
 bear(42,481,1.14,.24,t);
 gift(37,581,.87,-.12,'#17bb9a');gift(373,583,1.02,.13,'#ff5656');
 const jump=(t*.64)%1,arc=4*jump*(1-jump);
 const x=163+9*sin(t*4),y=440-86*arc;
 halo(x,y,105);
 for(let j=0;j<4;j++)flash(x+85*cos(j*1.62+.4),y+66*sin(j*1.62+.4),6+sin(t*6+j)*4);
 bauble(0,x,y,1.47,.16*sin(t*4),t,arc<.15?'ouch':'happy');
 trampoline(167,561,13*max(0,1-arc*3),1);
 box(18,634,384,173,32,grad(634,173,'#122e6fee','#0f215af9'),ink,3);
 box(23,639,374,163,27,null,'#678ecc',1.6);
 bold('左右拖动蹦床，弹起彩球',210,660,19,'#fcfcf5');
 bold('30 秒内挂上 6 颗彩球！',210,688,19,'#ffdf64');
 button(745,'开始游戏',down);
 if(best)bold('最佳  '+best+' / 6',210,814,14,cream,ink,3)
}
function glove(x,y){
 local(x,y,-.24,.79);
 local(3,5);oval(12,36,24,25,'#782d1433');end();
 path('M-7 54Q-9 48 -19 38Q-26 26 -17 26Q-13 25 -6 33L-6 7Q-6 -1 0 0Q6 0 6 7L6 23Q9 15 17 22Q23 18 28 26Q40 25 36 41L29 57Z',grad(0,57,'#fffff7','#fff5d7','#f5b77c'),ink,3);
 path('M6 23v6M17 22v7M28 26v5',null,'#8c502e',2.5);
 path('M-6 33q6 0 7 9',null,'#c47b51',2);
 box(-9,52,42,16,6,"#11997a",ink,3);
 for(let i=0;i<7;i++)box(-4+i*5,56,2,9,1,'#65c896');
 box(-9,49,42,7,4,cream,ink,2);
 berry(24,58,4);berry(29,62,3);leaf(26,58,.13,.29);end()
}
