// Stuck in a shirt: a parable about pluralistic ignorance. Invented story.
import{PI,C,clamp,lerp,ramp,ss,outC,wob,hash,pick,at,S,L,P,ell,box,dot,glow,grad,rgba,mix,dark,person,stars,sky,bubble,rain}from'./kit.js';
const RED='#f0503c',WARM='#ffd9a0';
const YOU={coat:'#b9b3a2',jacket:true,pants:'#2b3346',skin:'#e0ab86',hair:'#4a3324',style:'short',seed:4};
const BOY={kid:true,coat:'#5f8a86',jacket:true,pants:'#2b2e3a',skin:'#d8a07a',hair:'#2a211c',style:'short',seed:3};
const FOLK=[
 {style:'bun',dress:true,coat:'#5a4b66',skin:'#e0ab86',hair:'#77706a',seed:11},
 {style:'bald',beard:true,coat:'#3e5a52',skin:'#c98f6b',hair:'#1c1a1c',s:1.08,seed:14},
 {style:'long',dress:true,coat:'#3d4a66',skin:'#a96f4e',hair:'#1c1a1c',seed:13},
 {style:'short',beard:true,coat:'#6a5a45',skin:'#a96f4e',hair:'#2a211c',s:1.04,seed:17},
 {style:'long',dress:true,coat:'#4b5f4a',skin:'#d8a07a',hair:'#8a6a44',seed:21},
 {style:'short',coat:'#54465a',skin:'#7d4f38',hair:'#1c1a1c',seed:16},
 {style:'bun',dress:true,coat:'#6b6350',skin:'#e0ab86',hair:'#a39c92',old:true,seed:18},
 {style:'short',coat:'#3d4454',skin:'#d8a07a',hair:'#8a6a44',seed:12}];

// the shirt. k: 0 in the hands, 1 stuck over the head. w: 1 worn the right way. big: size. xr: see through
function shirt(g,p,t,o={}){const k=o.k??1,w=o.w||0,n=o.seed||0,big=o.big||1,c=o.c||RED,lift=-74*(1-ss(k,.35,1)),[sx,sy]=p.shoulder,lean=p.lean;
 const top=(-66+68*w)+lift,len=78*big,hw=lerp(25,24,w)*big,xr=o.xr||0;
 const pt=(x,y)=>{const a=Math.cos(lean),b=Math.sin(lean);return[sx+x*a-y*b,sy+x*b+y*a]};
 const sleeve=(h,sd,el)=>{const a=pt(sd*lerp(17,big<1.2?7:17,w)*Math.sqrt(big),top+lerp(24,12,w)),up=1-w,sw=wob(t,o.calm?1.2:5.5,n+sd)*(o.calm?3:11);
  const e=w>.5?[h[0]+sd*2,h[1]+(big-1)*62]:[h[0]+sd*(12+4*up)+sw*.5,h[1]-17*up],tip=w>.5?[e[0]+sd*(big-1)*5+sw*(big-1)*.5,e[1]+6+(big-1)*18]:[h[0]+sd*(25+5*up)+sw,h[1]+lerp(8,6,up)+Math.abs(sw)*.5];
  const own=w>.5&&big<1.2,q=own?[lerp(el[0],h[0],.72),lerp(el[1],h[1],.72)]:0;
  const d=new Path2D(own?`M${a[0]} ${a[1]}L${el[0]} ${el[1]}L${q[0]} ${q[1]}`:`M${a[0]} ${a[1]}${w>.5&&big<1.2?`L${el[0]} ${el[1]}`:''}L${h[0]} ${h[1]-3}Q${e[0]} ${e[1]} ${tip[0]} ${tip[1]}`);g.lineJoin=g.lineCap='round';g.save();g.globalAlpha*=1-xr*.45;g.strokeStyle=rgba(C.line,.92);g.lineWidth=(17+6*(big-1))+5;g.stroke(d);g.strokeStyle=dark(c,sd<0?.3:.08);g.lineWidth=17+6*(big-1);g.stroke(d);g.restore();if(own){S(g,ell(h[0],h[1],7),o.skin||'#e0ab86',{a:.9})}};
 g.save();if(k<1)g.globalAlpha*=ss(k,.05,.2);
 sleeve(p.back,-1,p.backElbow);
 at(g,sx,sy,lean,1,g=>{const y=top,b=top+len,jig=o.calm?0:wob(t,9,n)*1.5,neck=lerp(13,11,w);g.save();g.globalAlpha*=1-xr*.72;
  S(g,`M${-neck} ${y}C${-hw-4} ${y+6} ${-hw-3+jig} ${y+30} ${-hw+1} ${b}Q0 ${b+7} ${hw+1} ${b}C${hw+4+jig} ${y+30} ${hw+5} ${y+6} ${neck} ${y}Z`,c,{a:.95});g.restore();
  if(xr<.5){L(g,`M${-hw+7} ${y+28}q7 8 3 20M${hw-8} ${y+22}q-7 10 -2 24M-4 ${b-16}q6 4 3 14`,.4,.9,'#5a1712');S(g,ell(0,y+1,neck-1,3.6),'#5a1712',{a:.8});if(w<.2&&k>.8)for(let i=-2;i<3;i++)L(g,`M${i*3} ${y}q${i*1.5} -6 ${i*3+wob(t,6,i+n)*1.5} -10`,.95,1.5,o.hair||'#4a3324')}
  else{const cy=-7-12-16.5;dot(g,9,cy,5.4,6.4,'#fff6e4');dot(g,9+2.2*wob(t,2.4,n),cy+1,2.3,2.8,'#17131a');L(g,`M4 ${cy-11}L13 ${cy-13}`,.9,1.1,'#2a211c')}});
 sleeve(p.hand,1,p.elbow);g.restore()}
// feet that follow the floor
const feet=(x,dir,st=24,lift=26)=>{const f=dir*x/(4*st)*PI*2;return{fL:[Math.cos(f)*st,Math.max(0,-Math.sin(f))*lift],fR:[-Math.cos(f)*st,Math.max(0,Math.sin(f))*lift],hip:-3-2*Math.abs(Math.cos(f))}};
// one person with or without the shirt
function guy(g,t,who,o){const k=o.k||0,w=o.w||0,n=who.seed||0,a=ss(k,0,.4)*(1-ss(w,.35,1)),q=o.calm?.15:1,mv=o.v?feet(o.x,o.dir||1,o.st||24,o.lift||24):{fL:[-11,0],fR:[11,0],hip:0};
 const rest=o.rest||{hL:[-13,70],hR:[13,71]},hL=[lerp(rest.hL[0],-25+wob(t,6.1,n)*5*q,a),lerp(rest.hL[1],-58+wob(t,7.3,n+1)*5*q,a)],hR=[lerp(rest.hR[0],27+wob(t,5.7,n+2)*5*q,a),lerp(rest.hR[1],-58+wob(t,6.7,n+3)*5*q,a)];
 if(o.xr){const q=o.xr;hL[0]=-33+wob(t,5,n)*2;hL[1]=-61;hR[0]=36+wob(t,5.6,n)*2;hR[1]=-60}
 const pose={lean:(o.lean||0)+(o.v?.06:0)+a*wob(t,3.3,n)*.05*q,head:o.head||0,...mv,...(o.feet||{}),hL,hR};
 return person(g,t,{...who,x:o.x,y:o.y||0,s:(o.s||1)*(who.s||1),dir:o.dir||1,tilt:o.tilt||0,pose,shadow:o.shadow,hold:(g,p)=>{if(k>.05)shirt(g,p,t,{k,w,seed:n,xr:o.xr,big:o.big,calm:o.calm,hair:who.hair,skin:who.skin});if(o.hold)o.hold(g,p)}})}
const path=(t,q)=>{if(t<=q[0][0])return[q[0][1],0];for(let i=1;i<q.length;i++)if(t<q[i][0]){const a=q[i-1],b=q[i];return[lerp(a[1],b[1],(t-a[0])/(b[0]-a[0])),(b[1]-a[1])/(b[0]-a[0])]}return[q.at(-1)[1],0]};

function hanger(g,x,y,c,t,n,len=86){at(g,x,y,wob(t,1.3,n)*.02,1,g=>{L(g,'M0 -12Q7 -12 5 -5L0 0',.7);S(g,`M-8 0L-20 8L-30 40L-21 44L-16 28V${len}H16V28L21 44L30 40L20 8L8 0Q0 7 -8 0Z`,c,{a:.75})})}
function rack(g,t,x,n,left){L(g,`M${x-120} 0V-150H${x+120}V0M${x-138} 0h36M${x+102} 0h36`,.8,1.8,'#b9b3a8');for(let i=0;i<n;i++){const X=x-96+i*(192/(n-1));if(i<left)hanger(g,X,-138,i%2?RED:mix(RED,'#7a201a',.25),t,i+x);else L(g,`M${X} -150q7 0 5 7l-5 5l-16 10h32l-16 -10`,.55)}}
function mannequin(g,x,r){at(g,x,0,r,1,g=>{dot(g,0,1,30,5,'rgba(0,0,0,.45)');S(g,ell(0,-4,28,6),'#3a3c46',{a:.7});S(g,box(-3,-90,6,88),'#4a4c56',{a:.6});S(g,'M-20 -150C-26 -130 -18 -108 -20 -84H20C18 -108 26 -130 20 -150Q0 -162 -20 -150Z','#3c5a6a',{a:.85});L(g,'M0 -154V-84M-20 -148L-30 -104M20 -148L30 -104',.6);S(g,ell(0,-178,14,18),'#c9c0ae',{a:.85});S(g,box(-5,-164,10,12),'#c9c0ae',{a:.7})})}
const lampAt=(g,t,x,y,k=1)=>at(g,x,y-500,wob(t,.9,x)*.008,1,g=>{L(g,'M0 -900V466',.35);S(g,'M-44 500Q-38 466 0 462Q38 466 44 500Z','#3a342c',{a:.75});dot(g,0,501,24,7,'#fff0cf');glow(g,0,520,430,WARM,.26*k)});

function shop(g,t,f,o={}){const l=f.left-40,r=f.right+40;g.fillStyle=grad(g,0,-900,0,0,'#0c0d17','#1b1a29','#262233');g.fillRect(l,f.top-40,r-l,-f.top+60);
 for(let x=Math.floor(l/110)*110;x<r;x+=110)L(g,`M${x} ${f.top-40}V0`,.06);L(g,`M${l} -22H${r}`,.25);
 // high shelves with folded clothes
 const cols=['#3a4358','#4a3f55','#3f5049','#57503f','#46404a'];for(const y of[-330,-450,-570,-690])if(y>f.top-60)for(let b=0;b<7;b++){const X=230+b*330;if(!f.sees(X+130,200))continue;S(g,box(X,y,270,9),'#43382f',{a:.45});for(let i=0;i<5;i++){const h=2+Math.floor(3*hash(b*7+i+y));for(let j=0;j<h;j++)S(g,box(X+12+i*51,y-15*(j+1),42,13,3),pick(cols,b+i*3+j+(y/10|0)),{a:.35})}}
 // floor
 g.fillStyle=grad(g,0,0,0,900,'#2a2430','#15121c','#0b0a10');g.fillRect(l,0,r-l,f.bottom+60);L(g,`M${l} 0H${r}`,.7);for(let i=1;i<9;i++)L(g,`M${l} ${i*i*12+8*i}H${r}`,.07);for(let x=Math.floor((l-900)/170)*170;x<r+900;x+=170)L(g,`M${x} 0L${(x-f.cam.x)*2.2+f.cam.x} 900`,.06);
 // fitting rooms
 for(const X of[-330,0])if(f.sees(X,260)){S(g,box(X-150,-330,300,332,4),'#342a24',{a:.8});S(g,box(X-132,-312,264,312),grad(g,0,-312,0,0,'#4a4150','#332d3c','#241f2b'),{a:.5});glow(g,X,-290,300,WARM,X?.1:.32);
  if(X===0){S(g,box(42,-262,74,222,5),grad(g,42,-262,116,-40,'#8ea6b8','#4b6072','#7d95a8'),{a:.85});L(g,'M54 -210L84 -246M56 -176L104 -238',.5);S(g,box(-118,-46,66,9,3),'#6b5038',{a:.7});L(g,'M-110 -37V0M-60 -37V0',.7,1.6);for(const q of[-96,-62]){L(g,`M${q} -236v12q0 8 8 6`,.8,1.4)}S(g,'M-104 -222Q-90 -232 -78 -222L-72 -150H-112Z','#3c5a6a',{a:.7})}
  const cw=X?232:40;L(g,`M${X-136} -306H${X+136}`,.8,1.8);for(let i=0;i<(X?9:4);i++){const q=cw/(X?9:4);S(g,`M${X-134+i*q} -306Q${X-134+i*q+q/2+wob(t,1.1,i)*1.5} -150 ${X-134+i*q} -14H${X-134+(i+1)*q}Q${X-134+(i+1)*q+4} -150 ${X-134+(i+1)*q} -306Z`,i%2?'#3a5450':'#334a47',{a:.55})}}
 for(const x of[-165,330,690,1050,1410,1770,2130])if(f.sees(x,500))lampAt(g,t,x,-395);
 const taken=o.taken||0;if(f.sees(840,200))rack(g,t,840,9,9-Math.min(9,taken));if(f.sees(1310,200))rack(g,t,1310,9,9-clamp(taken-4,0,9));if(f.sees(1760,200))rack(g,t,1760,9,9-clamp(taken-5,0,9));
 if(f.sees(455,160))mannequin(g,455,o.rock||0)}

const icon=(g,t,s=1)=>at(g,0,30,0,s,g=>person(g,t,{...YOU,x:0,y:22,s:.5,shadow:false,pose:{hL:[-25,-58],hR:[27,-58]},hold:(g,p)=>shirt(g,p,t,{seed:2,calm:1,hair:YOU.hair})}));
const qmark=(g,x,y,s,a=1)=>{if(a<=0)return;g.save();g.globalAlpha*=clamp(a);g.font=`${s}px Fr`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=RED;g.fillText('?',x,y);g.restore()};

const sc={
 shop(g,t,f){const A=m=>f.on(m),b4=f.since('L4:mannequin')-.02,rock=b4>0?Math.sin(b4*9)*.20*Math.exp(-b4*1.6):0,froz=t>A('L13'),talk=f.since('L14');
  const on=[A('L7:pulls')-.1,A('L8:people')-.15,A('L8:couple')+.35,A('L8:couple')+.75,A('L9')+.0,A('L9')+.35,A('L9')+.7,A('L9')+1.05],kk=i=>ss(t,on[i],on[i]+.85);
  shop(g,t,f,{rock,taken:on.filter(q=>t>q).length});
  const w=i=>{const q=A('L15:one')+i*.17;return ss(t,q,q+.5)};
  // the crowd. everybody has a home, and bumps into the neighbour
  const H=[690,965,1120,1190,1420,1510,1610,1700],party=ss(t,A('L9:whole')-.2,A('L9:whole')+.6)*(1-ss(t,A('L11')-.2,A('L11')+.3));
  const wander=i=>{const ph=(t-A('L9:whole'))*2.1+(i>>1)*.9,c=Math.cos(ph);return(i%2?1:-1)*(Math.abs(c)**.8*34-8)*party};
  FOLK.forEach((p,i)=>{let x=H[i],dir=i===0?-1:-1,o={};if(i===0){const pq=path(t,[[A('L7')-.5,690],[A('L7:pulls')-.15,745],[A('L8'),745],[A('L8')+.6,690]]);x=pq[0];o.v=pq[1];if(pq[1])dir=pq[1]>0?1:-1;const see=f.since('L5:looks');o.head=see<0?0:-.12+(t>A('L6')&&t<A('L7')-.5?.22*wob(t,7):0);if(t>A('L6')&&t<A('L7')-.5)dir=Math.sin((t-A('L6'))*3.6)>-.2?-1:1;if(see>0&&t<A('L6'))o.rest={hL:[-13,70],hR:[18,-6]}}
   if(i===1&&t<on[1]){o.head=-.1;o.rest={hL:[-13,70],hR:[20,-8]}}if((i===2||i===3)&&t<on[i]){dir=i===2?-1:-1;o.rest={hL:[-13,70],hR:[34,16]}}
   if(i>3&&t<on[i]){const q=path(t,[[A('L8')-1,x+60],[on[i]-.1,x]]);x=q[0];o.v=q[1]}
   if(party>.02){const d=wander(i),e=.02,ph=Math.sin((t-A('L9:whole'))*2.1+(i>>1)*.9);x+=d;dir=i%2?-1:1;const hit=Math.exp(-(((((t-A('L9:whole'))*2.1+(i>>1)*.9)/PI+.5)%1)**2)*40);o.lean=-.28*hit*party;o.v=40;o.st=17;o.lift=30}
   if(t>A('L11')&&t<A('L13'))dir=i%2?-1:1;if(t>A('L13'))dir=x<905?1:-1;if(t>A('L15end')-.3)dir=i%2?-1:1;
   const xr=ss(t,A('L11:shirt')-.1,A('L11:shirt')+.5)*(1-ss(t,A('L13')-.35,A('L13')));
   if(i===1&&t>A('L13')-.6)x=965;guy(g,t,p,{x,dir,k:kk(i),w:w(i+1),xr,calm:froz,...o})});
  // YOU
  const pq=path(t,[[A('L3:walk')-.15,0],[A('L4:mannequin'),420],[A('L4:and')-.1,404],[A('L5')-.3,404],[A('L5')+.7,560],[A('L8'),560],[A('L9'),560],[A('L11')-.2,585]]);let yx=pq[0],yv=pq[1],yo={},d=1;
  const st=f.since('L2');
  if(t<A('L2')){const q=Math.floor(t*1.25);d=q%2?-1:1;yo={lean:.20*wob(t,11),feet:{fL:[-14,0],fR:[16+8*wob(t,12),Math.max(0,wob(t,12))*40],hip:-4-6*Math.abs(wob(t,12))},y:-Math.max(0,wob(t,8.5))*9};yx=wob(t,5)*13}
  else if(t<A('L3:walk')-.15){const e=ss(t,A('L2:but'),A('L2:but')+.4);yo={calm:1,lean:.05+.14*e,feet:{fL:[-9,0],fR:[9,0],hip:-10*e}}}
  else if(yv>60)yo={v:yv,st:30,lift:44,lean:-.14,calm:0};
  else if(t>A('L4:mannequin')&&t<A('L5')-.3){const s=ss(t,A('L4:say')-.15,A('L4:say')+.25)*(1-ss(t,A('L4end')+.05,A('L4end')+.35));yo={lean:-.22*Math.exp(-b4*5)+.62*s,feet:{fL:[-15,0],fR:[12,0],hip:-4*s}}}
  else if(t<A('L8'))yo={lean:-.1+.08*wob(t,4.2),feet:{fL:[-14,0],fR:[20,7+7*wob(t,8.4)],hip:-3}};
  if(t>A('L8')&&t<A('L9:whole')-.2)yo={lean:.06*wob(t,3)};
  if(t>A('L9:whole')-.2&&t<A('L11')){yo={v:30,st:18,lift:36,lean:-.12};yx=575+wob(t,2.3)*34;d=Math.cos(t*2.3)>0?1:-1}
  const yxr=ss(t,A('L11:shirt')-.1,A('L11:shirt')+.5)*(1-ss(t,A('L13')-.35,A('L13')));
  if(t>A('L14end'))yo={...yo,calm:1};guy(g,t,YOU,{x:yx,dir:d,k:1,w:w(0),xr:yxr,calm:froz,...yo});
  // the small boy next to his mother (the woman of the couple)
  if(t>A('L8')-1.2){const ask=ss(talk,-.1,.25);guy(g,t,BOY,{x:1052,dir:t>A('L13')?(t>A('L14')-.5?-1:1):Math.sin(t*1.7)>0?1:-1,head:-.22,rest:{hL:[-13,70],hR:[lerp(13,36,ask),lerp(71,-30+wob(t,8)*5,ask)]}})}
  // thoughts
  const th=(m0,m1)=>ss(t,A(m0),A(m0)+.3)*(1-ss(t,A(m1)-.25,A(m1)));
  let a=th('L2+.1','L3-.05');if(a>0)at(g,lerp(14,14,a),-292,0,a,g=>bubble(g,0,0,190,92,g=>{for(let i=0;i<3;i++)person(g,t,{...FOLK[i+1],x:-52+i*52,y:40,s:.42,dir:i===2?-1:1,shadow:false,pose:'laugh',dress:false})},{side:1}));
  a=th('L5:she','L6+.1');if(a>0)at(g,690,-298,0,a,g=>bubble(g,0,0,128,104,g=>icon(g,t,.86),{side:-.1}))},

 inside(g,t,f){shop(g,t,f,{taken:9});const WHO=[FOLK[0],FOLK[5],FOLK[3],FOLK[4],YOU];WHO.forEach((p,i)=>{const x=2450+i*168;glow(g,x,-125,190,RED,.20);guy(g,t,p,{x,dir:i%2?-1:1,k:1,xr:1,head:.05*wob(t,2.2,i*2),lean:.04*wob(t,2.7,i)})})},

 street(g,t,f){sky(g,f.left,f.top,f.right,120,'#05070f','#0b1120','#172033');stars(g,t,f.left,f.top,f.right,-900,60,.7);
  S(g,box(f.left-20,-760,f.right-f.left+40,800),'#17161f',{a:.5});for(let y=-740;y<-560;y+=36)for(let x=-900+((y/36)%2?30:0);x<900;x+=74)L(g,`M${x} ${y}h60`,.07);
  S(g,box(-470,-560,940,66,6),'#3a5450',{a:.85});for(let i=0;i<12;i++)S(g,`M${-480+i*80} -500h80v22q-40 34 -80 0Z`,i%2?'#c9c0ae':'#3a5450',{a:.6});
  g.save();g.clip(P(box(-440,-470,880,440)));g.fillStyle=grad(g,0,-470,0,-30,'#3a2f35','#5a4740','#3a2e33');g.fillRect(-440,-470,880,440);for(const x of[-260,0,260]){glow(g,x,-440,420,WARM,.34)}
  for(let b=0;b<3;b++)for(const y of[-330,-400])S(g,box(-400+b*280,y,230,7),'#43382f',{a:.4});
  const sh=f.since('L17');const X=[-365,-245,-125,0,120,245,365],WHO=[FOLK[1],FOLK[0],YOU,FOLK[2],BOY,FOLK[3],FOLK[6]];X.forEach((x,i)=>{const p=WHO[i],look=Math.sin(t*1.6+i*1.9)>0?1:-1;guy(g,t,p,{x,y:-34,s:1.28,dir:look,k:p===BOY?0:1,w:p===BOY?0:1,calm:1,shadow:false,head:.10+.10*wob(t,1.6,i)})});
  g.restore();S(g,box(-440,-470,880,440),null,{a:.9,lw:2});L(g,'M-147 -470V-30M147 -470V-30',.55,1.4);L(g,'M-400 -250L-300 -400M-380 -200L-250 -390M190 -260L290 -420',.18,2);
  S(g,box(f.left-20,0,f.right-f.left+40,1200),grad(g,0,0,0,800,'#232533','#12131c','#08090e'),{a:.5});g.save();g.globalCompositeOperation='lighter';g.fillStyle=grad(g,0,0,0,420,'rgba(255,205,140,.22)','rgba(255,205,140,0)');g.beginPath();g.moveTo(-440,0);g.lineTo(440,0);g.lineTo(640,420);g.lineTo(-640,420);g.fill();g.restore();
  rain(g,t,f.left,f.top,f.right,f.bottom,120,1)},

 school(g,t,f){g.fillStyle=grad(g,0,-900,0,0,'#10131c','#1c2230','#232a38');g.fillRect(f.left,f.top,f.right-f.left,-f.top+20);g.fillStyle=grad(g,0,0,0,800,'#2b2530','#131019','#0a090e');g.fillRect(f.left,0,f.right-f.left,f.bottom);L(g,`M${f.left} 0H${f.right}`,.7);
  S(g,box(-420,-470,560,300,6),'#1d3a33',{a:.9,lw:2});g.save();g.translate(-400,-440);L(g,'M20 40q20 -30 40 0t40 0t40 0M170 20v50M150 45h40M220 60q30 -60 60 0M310 30h60M310 50h60M400 20l30 50l30 -50ZM30 120q60 40 120 -10q40 -40 90 10M260 100l50 50M310 100l-50 50M350 130q20 -50 50 0q20 50 60 0M40 200h200M270 190q40 -40 80 20q30 30 90 -20',.8,1.3,'#dfe9e2');g.restore();
  lampAt(g,t,150,-560,1.2);const q=f.since('L18:questions');person(g,t,{x:-215,y:0,s:1.25,dir:1,coat:'#54607a',style:'bun',dress:true,hair:'#77706a',skin:'#c98f6b',seed:41,pose:'talk',to:{hL:[30,26],hR:[40,16],head:-.05},k:ss(q,.1,.5)});
  const K=[{style:'long',coat:'#4b5f4a',skin:'#e0ab86',hair:'#8a6a44'},{style:'short',coat:'#54465a',skin:'#7d4f38',hair:'#1c1a1c'},{style:'bun',coat:'#6a5a45',skin:'#d8a07a',hair:'#2a211c'},{style:'short',coat:'#3d4a66',skin:'#a96f4e',hair:'#2a211c'}];
  K.forEach((p,i)=>{const x=10+i*122;L(g,`M${x+32} -92V-46M${x+32} -46H${x-8}M${x+28} -46V0M${x-4} -46V0`,.7,1.7,'#a58b66');person(g,t,{...p,x:x+6,y:0,s:.98,dir:-1,seed:50+i,shadow:false,pose:{hip:-38,lean:.06,head:.05+.0*i,fL:[30,0],fR:[38,0],hL:[32,30],hR:[38,30]}});S(g,box(x-66,-78,62,8,2),'#6b5038',{a:.8});L(g,`M${x-60} -70V0M${x-10} -70V0`,.6,1.5,'#a58b66');
   const a=ss(q,.25+i*.16,.5+i*.16);if(a>0)at(g,x-2,-232+wob(t,1.6,i)*4,0,a,g=>bubble(g,0,0,66,62,g=>qmark(g,0,2,52),{side:-.6}))})},

 meeting(g,t,f){g.fillStyle=grad(g,0,-900,0,0,'#0d1018','#171c29','#1e2433');g.fillRect(f.left,f.top,f.right-f.left,-f.top+20);g.fillStyle=grad(g,0,0,0,800,'#262230','#12101a','#0a090e');g.fillRect(f.left,0,f.right-f.left,f.bottom);L(g,`M${f.left} 0H${f.right}`,.7);
  S(g,box(-290,-500,580,250,4),'#dfe3ea',{a:.9,lw:2});glow(g,0,-370,520,'#bcd0ee',.24);const dr=clamp(f.since('L19-.3')/2.2);g.save();g.beginPath();g.rect(-290,-500,580*dr,250);g.clip();L(g,'M-250 -290Q-200 -480 -120 -330T-20 -460Q60 -520 40 -400T-60 -340Q-40 -270 90 -330T150 -470Q220 -500 210 -390T120 -300Q190 -270 250 -440',1,2.6,'#34405a');for(let i=0;i<7;i++)L(g,`M${-240+i*78} ${-300-60*hash(i)}l24 -14m-24 14l10 12`,1,2,'#7a869e');g.restore();
  const yes=f.since('L19:everybody'),P5=[{style:'bun',coat:'#5a4b66',skin:'#e0ab86',hair:'#2a211c'},{style:'bald',beard:true,coat:'#3e5a52',skin:'#a96f4e',hair:'#1c1a1c'},{style:'short',coat:'#3d4a66',skin:'#d8a07a',hair:'#8a6a44'},{style:'long',coat:'#6a5a45',skin:'#7d4f38',hair:'#1c1a1c'},{style:'short',beard:true,coat:'#54465a',skin:'#e0ab86',hair:'#a39c92'}];
  P5.forEach((p,i)=>{const x=-232+i*116,nod=yes>0?.20+.20*Math.sin(yes*9+i*.5):.02;person(g,t,{...p,x,y:20,s:1.12,dir:i<3?1:-1,seed:60+i,shadow:false,pose:{head:nod,lean:.03,hL:[10,56],hR:yes>.15&&i%2===0?[34,-2]:[22,54]},hold:(g,h)=>{if(yes>.15&&i%2===0)S(g,box(h.hand[0]-3,h.hand[1]-15,6,13,3),p.skin,{a:.9})}});const a=ss(f.since('L19:nobody'),i*.12,.25+i*.12);if(a>0)at(g,x+4,-252+wob(t,1.6,i)*3,0,a*.8,g=>bubble(g,0,0,66,62,g=>qmark(g,0,2,52),{side:.3}))});
  S(g,`M-330 -84H330L380 -52H-380Z`,'#5a4330',{a:.9});S(g,box(-380,-52,760,20),'#3f2e21',{a:.8});S(g,box(-300,-32,40,34),'#2e2118',{a:.5});S(g,box(260,-32,40,34),'#2e2118',{a:.5});for(const x of[-210,-90,40,170]){S(g,`M${x-9} -86h18l-3 20h-12Z`,'#c9c0ae',{a:.8})}lampAt(g,t,0,-620,1)},

 last(g,t,f){const A=m=>f.on(m);shop(g,t,f,{taken:9});const ask=ss(t,A('L20:boy')-.15,A('L20:boy')+.3);
  const e=outC(ramp(t,A('L21:bigger')-.05,A('L21:bigger')+.35)),big=lerp(1,2.15,e)+.12*Math.sin(Math.max(0,t-A('L21:bigger'))*14)*Math.exp(-Math.max(0,t-A('L21:bigger'))*4)*(e>0?1:0);
  [[FOLK[1],-250],[FOLK[0],-150],[FOLK[2],165],[FOLK[3],262],[FOLK[6],352]].forEach(([p,x],i)=>{x+=900;guy(g,t,p,{x,dir:x<920?1:-1,k:1,w:1,calm:1,head:.16,rest:t>A('L20:ask')-.1&&i%2?{hL:[-13,70],hR:[24,-56]}:undefined})});
  guy(g,t,YOU,{x:855,dir:1,k:1,w:1,calm:e<=0,big,head:e>0?.3:.12,lean:e>0?.03*wob(t,5):0,rest:e>0?{hL:[-27,57+3*wob(t,7)],hR:[29,57+3*wob(t,7,1)]}:undefined});
  guy(g,t,BOY,{x:960,dir:-1,head:-.15,rest:{hL:[-13,70],hR:[lerp(13,18,ask),lerp(71,-62+wob(t,7)*3,ask)]},feet:{fL:[-10,0],fR:[10,0],hip:3*ask}});
  if(ask>0)glow(g,960,-120,260,WARM,.25*ask)}
};
export default{
 accent:RED,tail:2.2,captionY:.785,captionSize:112,yellow:true,strong:[],fadeOut:.0,
 scenes:sc,
 cuts:[[0,'shop'],['L11:shirt-.1','inside',.45],['L13-.25','shop',.4],['L16-.2','street',.6],['L18-.15','school',.4],['L19-.15','meeting',.4],['L20-.2','last',.5]],
 title:{at:'L16:pluralistic',until:'L17end+.1',lines:['Pluralistic','Ignorance'],y:.13,size:118},
 camera:{
  shop:[[0,0,-118,3.5],['L1end',4,-125,3.1],['L2:help',10,-165,2.75],['L2end',8,-140,3.1],['L3:walk',60,-140,2.7],['L4:mannequin',425,-128,2.9],['L4end',420,-120,3.2],['L5:looks',620,-135,2.55],['L5end',640,-165,2.6],['L6end',640,-140,2.9],['L7:over',740,-130,3.0],['L8:people',880,-140,2.35],['L8:sees',1090,-130,2.5],['L9:whole',1130,-150,1.75],['L9end',1040,-150,1.6],['L10:into',1130,-125,2.2],['L10:lovely',1480,-125,2.3],['L10end',1540,-125,2.5],['L11:shirt+.3',1560,-130,2.9],['L12end-.3',1120,-115,2.9],['L13:boy',1050,-95,3.1],['L14',1052,-95,3.6],['L14end+.2',1040,-110,2.7],['L15:heads',1060,-130,2.0],['L16',1080,-140,1.8]],
  inside:[['L11-.3',2440,-130,3.0],['L11end',2740,-136,3.3],['L12:only',3105,-118,3.8],['L12end+.5',3122,-116,3.95]],
  street:[['L16-.4',0,-240,1.22],['L17',10,-245,1.18],['L17:only',-100,-215,1.5],['L17end+.3',-120,-210,1.62]],
  school:[['L18-.4',-130,-185,2.0],['L18:questions',-70,-180,1.85],['L18:nobody',150,-165,2.1],['L18end+.3',185,-160,2.3]],
  meeting:[['L19-.4',0,-235,1.45],['L19:everybody',0,-215,1.65],['L19end+.4',-60,-190,1.95]],
  last:[['L20-.4',920,-130,2.3],['L20:boy',955,-110,3.0],['L20end',945,-118,2.8],['L21:bigger',865,-125,3.1],['end',868,-122,2.7]]},
 values:{},
 sounds:[[.1,'whoosh',.5],['L1:stuck','wobble',.5],['L1:arms','whoosh',.5],['L1:completely','thud',.5],['L2:help','pop',.5],['L2:but','low',.5],['L3:walk','step',.7],['L3:walk+.8','step',.7],['L3:walk+1.6','step',.6],['L4:mannequin','thud',1],['L4:mannequin+.05','boing',.5],['L5','step',.5],['L5:looks','pop',.4],['L5:she','pop',.5],['L6','low',.5],['L7:pulls','whoosh',.8],['L8:people','whoosh',.7],['L8:couple+.35','whoosh',.6],['L8:couple+.75','whoosh',.6],['L9','whoosh',.6],['L9+.35','whoosh',.6],['L9+.7','whoosh',.6],['L9:whole','murmur',.8],['L10:bumps','thud',.8],['L10:into','thud',.7],['L10:and','boing',.4],['L10:says','thud',.7],['L10:lovely','murmur',.6],['L11','low',.9],['L12','low',.8],['L13','low',.5],['L14end+.25','tick',.5],['L15:one','pop',.9],['L15:one+.17','pop',.8],['L15:one+.34','pop',.9],['L15:one+.51','pop',.8],['L15:one+.68','pop',.9],['L15:one+.85','pop',.8],['L15:one+1.02','pop',.9],['L15:one+1.19','pop',.8],['L16','bell',.5],['L17','wind',.5],['L18:questions+.3','pop',.5],['L18:nobody','tick',.8],['L18end-.3','tick',.7],['L19:nobody','pop',.5],['L19:everybody','murmur',.6],['L20:boy','ding',.6],['L21:bigger','poof',1],['L21:bigger+.1','boing',.6]],
};
