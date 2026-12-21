'use strict';
const $=s=>document.querySelector(s),canvas=$('canvas');
let c=canvas.getContext('2d');
const W=420,H=828,PI=Math.PI,TAU=2*PI,{sin,cos,min,max,abs,hypot,pow,floor}=Math;
const ink='#202040',cream='#fff5d7',gold='#ffcc4b',red='#e54037';
const font='"Arial Rounded MT Bold","PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,sans-serif';
const clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
let seed=778;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function local(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function color(g,stops){stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function grad(y,h,...s){return color(c.createLinearGradient(0,y,0,y+h),s)}
function spot(x,y,r,...s){return color(c.createRadialGradient(x,y,0,x,y,r),s)}
function draw(d,f,b,w=2){
 if(f){c.fillStyle=f;c.fill(d)}
 if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(d)}
 return d
}
function path(s,f,b,w){return draw(new Path2D(s),f,b,w)}
function oval(x,y,a,b,f,k,w,r=0){let d=new Path2D();d.ellipse(x,y,a,b,r,0,TAU);return draw(d,f,k,w)}
function box(x,y,w,h,r,f,b,t){let d=new Path2D();d.roundRect(x,y,w,h,r);return draw(d,f,b,t)}
function dot(x,y,r,f,b,w){oval(x,y,r,r,f,b,w)}
function label(s,x,y,size,fill=cream,edge=ink,line=4,weight=900){
 c.font=weight+' '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';
 if(edge){c.lineWidth=line;c.strokeStyle=edge;c.strokeText(s,x,y)}
 if(fill){c.fillStyle=fill;c.fillText(s,x,y)}
}
function bold(s,x,y,size,f=ink,b=null,w=3){
 if(b)label(s,x,y,size,null,b,w+size*.075);
 label(s,x,y,size,f,f,size*.065)
}
function star(x,y,r,f=gold,b=ink,w=1.5,ang=0){
 local(x,y,ang);let p=new Path2D();
 for(let i=0;i<10;i++){const a=i*PI/5,t=r*(i%2?.55:1);p.lineTo(sin(a)*t,-cos(a)*t)}
 p.closePath();draw(p,f,b,w);end()
}
function flash(x,y,r,f='#fffce2',a=0){
 local(x,y,a,r);path('M0 -1 Q.09 -.13 .74 0 Q.09 .09 0 1 Q-.1 .1 -.74 0 Q-.09 -.1 0 -1',f);end()
}
function shadow(x,y,a,b,strength=.33){
 local(x,y,0,a,b);dot(0,0,1,spot(0,0,1,'rgba(35,66,154,'+strength+')','#2641af00'));end()
}
function cache(w,h,paint,ratio=2){
 const image=document.createElement('canvas'),prev=c;
 image.width=w*ratio;image.height=h*ratio;c=image.getContext('2d');
 c.scale(ratio,ratio);c.lineJoin=c.lineCap='round';paint();c=prev;
 return image
}
function berry(x,y,r){
 dot(x,y,r,grad(y-r,2*r,'#ff7960','#e22f2a','#8d1e1f'),'#592b1e',1.2);
 dot(x-r*.27,y-r*.37,r*.27,'#ffdfae')
}
function leaf(x,y,r,k=1){
 local(x,y,r,k);
 path('M0 0 Q8 -15 12 -11 Q13 -16 20 -15 Q21 -19 30 -15 Q28 -5 21 -5 Q23 1 13 -2 Q11 4 0 0',grad(-18,20,'#51af68','#19674e','#0a4b41'),'#163f32',1.4);
 path('M4 -1Q13 -7 24 -12',null,'#9ddb73',1.4);end()
}
function ribbon(x,y,s){
 local(x,y,-.08,s);
 for(let d of [-1,1]){
  local(0,0,0,d,1);
  path('M1 3 L12 26 L15 19 L23 20 L12 0',red,ink,2);
  path('M3 -4 Q22 -21 24 -11 Q28 0 25 8 Q22 14 4 6Z',grad(-13,24,'#ff7361','#ed3430','#ad2424'),ink,2);
  path('M9 0 Q16 -4 18 0 Q18 4 10 3','#a62a23');
  path('M12 -7 Q19 -12 21 -9',null,'#ffc08b',2);
  end()
 }
 box(-6,-7,13,15,5,'#fc5144',ink,1.8);box(-3,-5,7,2.3,1,'#ffb789');end()
}
function flake(x,y,r,a,f){
 local(x,y,a,r);
 for(let j=0;j<6;j++){
  c.rotate(PI/3);
  path('M0 0V-1M-.23 -.78L0 -.56L.23 -.78',null,f,.106)
 }
 end()
}
function cottage(x,y,s,wall){
 local(x,y,0,s);
 const edge='#263562';
 box(-29,-43,58,45,2,wall,edge,2);
 box(12,-68,9,24,1,'#a7464d',edge,1.8);box(10,-69,14,6,2,'#f6fcff',edge,1.5);
 path('M-32 -42L0 -75L32 -42',wall,edge,3);
 path('M-35 -41L0 -75L35 -41',null,edge,10);
 path('M-35 -43L0 -76L35 -43',null,'#a4d7ff',8);
 path('M-35 -46L0 -79L35 -46',null,'#ffffff',7);
 dot(0,-51,8,'#ffb941',edge,2);dot(0,-51,6,'#ffee9c');
 path('M0 -57v12M-6 -51h12',null,'#b96a53',1.6);
 box(-7,-26,14,28,5,edge);box(-4,-22,8,11,2,'#ffcd5b');
 for(let d of [-1,1]){
  dot(18*d,-22,21,spot(18*d,-22,21,'#ffcf578a','#ffbe3100'));
  box(18*d-6,-30,12,17,2,'#ffed81',edge,1.75);
  path('M'+18*d+' -30v16m-6 -8h12',null,'#bf6453',1.3);
  box(18*d-8,-15,16,4,2,'#f8ffff');
 }
 for(let j=-3;j<=3;j++)dot(j*8,-36+4*cos(j*.56),1.7,j%2?'#fb464d':'#fffabe');
 end()
}
function spruce(x,y,s,tint){
 local(x,y,0,s);
 box(-4,-20,8,24,1,tint);
 for(let j=0;j<4;j++){
  local(0,-j*16,0,1-j*.16);
  path('M0 -51Q-8 -29 -28 -13Q-31 -6 -19 -8Q-13 -2 -6 -7Q0 1 7 -6Q15 -3 19 -8Q30 -5 28 -13Q10 -27 0 -51',tint);
  path('M0 -52Q-6 -34 -24 -18Q-19 -13 -13 -17Q-8 -10 -2 -15Q6 -10 11 -17Q20 -12 23 -18Q7 -36 0 -52','#afe6ff');
  path('M0 -52Q-8 -33 -23 -20Q-16 -16 -9 -22Q0 -16 7 -21Q13 -19 19 -20Q5 -35 0 -52','#fff');
  end()
 }
 end()
}
function sky(){
 box(0,0,W,H,0,grad(0,700,'#0a1444','#162879','#2749a3','#428bce','#87c9e9','#fdb9c4'));
 // Two translucent ribbons of winter light.
 for(let j=0;j<2;j++){
  for(let x=0;x<W;x++){
   const y=262+j*67+83*sin(x*.011+j*2.1)+x*.24,h=173+44*sin(x*.052+j)+rand()*16;
   const color=j?'#c7acff':'#45ffd5';
   box(x,y-h,1,h,0,grad(y-h,h,color+'00',color+'22',color+'46',color+'00'))
  }
 }
 dot(58,142,81,spot(58,142,81,'#ffdf8670','#ffd37100'));
 path('M68 111 A32 32 0 1 0 88 155 A30 30 0 0 1 68 111',grad(110,60,'#fffcd6','#ffd776'));
 for(let i=0;i<185;i++){
  const x=rand()*W,y=rand()*565;
  dot(x,y,rand()*1.26+.15,i%5?'#ffffffa8':'#ffcb7cce')
 }
 for(let i=0;i<10;i++)flake(rand()*420,rand()*492,rand()*12+4,i,'#c1deff39');
 for(let j=0;j<2;j++)for(let x=-35;x<520;x+=65+rand()*68){
  const y=467+rand()*87+j*55;
  local(x,y);
  path('M-136 157L-9 3Q0 -9 9 3L136 157Z',j?'#5376b7':'#779bcd');
  path('M-68 76L-6 0Q0 -6 7 0L55 59L27 47L20 58L-4 32L-28 55L-30 40Z',j?'#d5f0fa':'#c2ebfc');
  path('M0 0L-4 32L20 58L27 47L55 59Z','#a5cae9');end()
 }
 for(let i=0;i<35;i++)spruce(i*14-20,629+10*sin(i),.46+rand()*.45,'#35548f');
 path('M0 613Q115 571 205 615T420 585V828H0',grad(595,114,'#8fc7f3','#e9f9ff'));
 for(const t of [[43,631,1.18,'#de6651'],[108,635,.8,'#408896'],[313,627,.98,'#894884'],[376,625,1.32,'#d8464a']])cottage(...t);
 for(const t of [[6,650,1.28],[81,638,.8],[139,636,.66],[276,638,.7],[342,648,.77],[412,653,1.45]])spruce(...t,'#0a5365');
 path('M0 628Q85 647 173 622T420 633V790H0',grad(620,124,'#d9f7ff','#8ac4ec','#fff'));
 path('M0 667Q90 623 230 666T420 646V815H0',grad(660,117,'#fff','#d7f4ff','#9ad1fe'));
 for(let j=0;j<55;j++)oval(rand()*420,680+rand()*90,rand()*6,1.3,'#fffcffbb');
 box(0,763,W,65,0,grad(763,65,'#a22042','#e53843','#b32037'));
 for(let i=0;i<21;i++){
  const x=i*21;
  path('M'+x+' 774l5 4l5 -4l5 4l5 -4 M'+x+' 820l5 4l5 -4l5 4l5 -4',null,'#ffa677',2);
  path('M'+x+' 781l5 4l5 -4l5 4l5 -4',null,'#781c3677',1.3)
 }
 path('M0 756Q110 765 216 756T420 756V766H0Z','#fff');
 for(let x=0;x<=430;x+=16)oval(x,764,12,5+rand()*5,'#fff')
}
const scene=cache(W,H,sky);
const flakes=Array.from({length:92},()=>({x:rand()*430,y:rand()*830,a:rand()*6,s:rand()*2.2+.45}));
function snowfall(t){
 c.drawImage(scene,0,0,W,H);
 for(let j=0;j<18;j++){
  const x=(j*147.5)%415,y=22+(j*67.2)%500;
  flash(x,y,3.8+3*sin(t*2+j*4),j%3?'#fff':'#ffdb66',.1)
 }
 for(const f of flakes){
  const y=(f.y+t*(23+f.s*8))%778-12;
  dot(f.x+sin(t+f.a)*14,y,f.s,'#ffffffbd')
 }
}
function tier(y,w,h){
 local(210,y,0,w/145,h/146);
 const edge='#102543';
 const shape='M0 -15C-27 36 -71 62 -132 94Q-160 118 -128 128Q-114 135 -92 126Q-73 148 -51 136Q-29 133 -27 136Q0 157 27 136Q46 130 51 136Q72 149 92 126Q114 135 128 128Q160 118 132 94C71 62 27 36 0 -15Z';
 path(shape,grad(5,140,'#105351','#0b967a','#046050','#044453'),edge,4);
 path('M-137 103Q-103 42 0 12Q122 58 137 103Q141 118 115 117Q78 111 76 106Q73 131 24 121Q0 141 -26 121Q-65 130 -84 108Q-131 130 -137 103',grad(61,70,'#128473','#15b37d','#079068'));
 for(let i=-3;i<=3;i++){
  local(31*i,108-abs(i)*5,.22*-i);
  path('M-11 -9Q-8 12 0 9Q7 8 11 -8Q4 -1 0 -4Q-5 -2 -11 -9','#71e6a85c');
  end()
 }
 local(0,4,0,.89,.84);
 path('M0 -14C-29 36 -72 58 -132 92Q-149 103 -137 110Q-125 118 -91 100Q-78 116 -60 93Q-37 112 -18 94Q1 112 21 93Q36 111 56 92Q76 112 93 99Q122 116 136 110Q147 103 132 92C72 58 29 36 0 -14',grad(21,92,'#bdefff','#faffff','#e9faff','#a5d9fa'),edge,2.5);
 path('M0 -9Q37 49 127 93Q138 104 113 99Q92 90 86 81Q69 107 54 79Q38 105 21 80Q-1 103 -20 80Q-35 99 -59 79Q-77 105 -91 86Q-110 100 -129 100Q-126 90 -94 74Q-29 43 0 -9','#fff');
 end();

 end()
}
function tree(){
 shadow(210,493,138,20,.35);
 oval(210,482,111,17,'#bed8ff',ink,3);oval(210,479,110,14,'#fffcf6');
 oval(210,480,79,8,'#acd6f7');
 box(195,409,30,52,4,'#8d441f',ink,3);
 path('M157 435L166 473Q210 482 254 473L263 435Z',grad(435,41,'#c41d3b','#fc4f42','#c11838'),ink,3);
 box(201,438,18,38,2,gold,'#a32916',1.6);
 box(151,426,118,23,7,'#ff5f41',ink,3);
 ribbon(210,453,.92);
 tier(252,162,191);
 tier(167,128,154);
 tier(94,94,118);
}
const treeArt=cache(W,520,tree);
const hooks=[];
for(let row=0;row<3;row++)for(let side of [-1,1]){
 hooks.push({x:210+side*[75,113,149][row],y:123+row*118,side,row})
}
function treeLight(t){
 c.drawImage(treeArt,0,0,W,520);
 for(let j=0;j<3;j++){
  const y=[169,281,398][j],w=[43,77,111][j];
  path('M'+(210-w)+' '+(y-21)+'q'+w+' 50 '+(2*w)+' 0',null,'#634018',3);
  path('M'+(210-w)+' '+(y-22)+'q'+w+' 50 '+(2*w)+' 0',null,'#ffcb47',1.5);
  for(let i=-j-2;i<=j+2;i++){
   const f=i/(j+2),x=210+w*f,py=y+5-25*f*f;
   dot(x,py,12+4*sin(4*t+i),spot(x,py,14,'#ffeb7eaa','#ffe36200'));
   dot(x,py,4.6,['#ffe649','#ff6a48','#70edff'][abs(i+j)%3],ink,1.4);dot(x-1,py-1,2.15,'#fffbbd')
  }
 }
 local(210,90,.05*sin(2*t));
 dot(0,0,55,spot(0,0,55,'#ffff7daa','#ffcb1300'));
 star(0,4,37,'#ef6f18',ink,3.7);
 star(0,0,37,grad(-28,60,'#fff17a','#ffcd12','#ff9217'),ink,3.6);
 star(0,-1,32,null,'#fff8ac',2);
 oval(-9,0,2.6,4.4,ink);oval(9,0,2.6,4.4,ink);
 oval(-14,5,4,2,'#ff894c');oval(14,5,4,2,'#ff894c');
 path('M-4 4Q0 12 4 4',null,ink,2.3);
 flash(-21,-9,5+2*sin(t*5));end()
}
