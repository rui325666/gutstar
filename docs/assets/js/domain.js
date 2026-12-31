/* Geometry of the first single-goal TED, with a fixed pair of beacons.
   Distances are in the drawing's coordinates. The trees and paths are illustrative. */
function domainGeometry(start, first, second, goal, u) {
  const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
  const cs=dist(start,first),cl=dist(first,second),cg=dist(second,goal);
  const gamma=(cl+cg)/(cs+cl+cg), d=(1+gamma*u)*cl;
  const shape=(a,b,length)=>({
    cx:(a[0]+b[0])/2, cy:(a[1]+b[1])/2, rx:length/2,
    ry:Math.sqrt(Math.max(0,length**2-dist(a,b)**2))/2,
    angle:Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,
    contains:p=>dist(p,a)+dist(p,b)<length
  });
  return {gamma, d, forward:shape(start,second,cs+d),reverse:shape(first,goal,cg+d),link:shape(first,second,d)};
}
function seeded(seed){
  return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
}
/* The right-hand wall-gap experiment, 13.00–14.77 s of the 22 s edit.
   Coordinates are traced in a 716 x 378 crop at (988,304) of the HD recording.
   Branches are a visual reconstruction, not a planner log. Keep the two fans
   asymmetric and the uncertainty circles separate from traversable edges. */
function searchSketch(){
  const start=[146,222],goal=[578,222],fork=[211,135],elbow=[554,202];
  const b1=[333,146],b2=[437,162];
  const edges=[];
  function edge(side,a,b,at,weight=1){
    edges.push({side,a,b,at,weight});
  }
  function fan(side,from,tips,at,dt=46){
    tips.forEach((tip,i)=>edge(side,from,tip,at+dt*i));
  }
  // The branch layout follows the video. The event order follows the planner.
  const parent=[478,179],near=[282,144];
  const candidate=[goal,elbow,parent,b2,b1,near,fork,start];
  fan(0,start,[[282,188],[255,219],[260,226],[193,251],[224,275],[200,266],
    [177,266],[165,356],[133,314],[60,316],[87,234],[31,199],[57,200],
    [101,173],[127,191],[146,209],[163,171],[211,135]],80,38);
  edge(0,[163,171],[166,158],860);
  edge(0,[166,158],[204,139],1170);
  edge(1,goal,[497,226],180);
  fan(1,goal,[[461,205],[461,208],[461,260],[471,276],[571,245],[585,178],
    [594,254],elbow],710,66);
  fan(1,[571,245],[[470,305],[487,311],[540,281]],1270,68);
  edge(1,elbow,parent,920,2);
  edge(1,parent,b2,1260,2);
  edge(1,elbow,[492,162],1610);
  edge(1,elbow,[458,185],1730);
  // A second hub grows up and left of the entrance.
  fan(0,fork,[[129,75],[135,62],[155,36],[163,29],[181,75],[191,52],
    [205,68],[237,43],[281,49],[278,119],[237,151],[281,166],
    [282,189],[256,220],[225,276]],1440,58);
  edge(0,[181,75],[275,112],2340);
  edge(0,[205,68],[281,119],2460);
  edge(0,[191,52],[280,107],2410);
  edge(0,start,[231,201],1860);
  edge(0,[231,201],[281,193],2280);
  edge(0,fork,[282,144],2370,2);
  edge(0,[282,144],b1,2670,2);
  edge(0,[281,166],[262,183],2780);
  edge(0,[278,119],[278,155],2650);
  const local=[
    [0,[282,144],[310,152]],[0,[310,152],[327,150]],[0,b1,[357,150]],
    [0,[278,155],[305,148]],[0,[305,148],[338,152]],
    [1,elbow,[476,184]],[1,[476,184],[443,171]],[1,[443,171],[438,151]],
    [1,[438,151],[403,146]],[1,[403,146],[371,148]],
    [1,elbow,[481,207]],[1,[481,207],[442,191]],[1,goal,[512,190]],
    [0,fork,[281,159]],[0,[281,159],[304,151]],[0,[304,151],[345,146]]
  ];
  // A feasible tree route followed by one possible shortcut, both clear the wall.
  const first=[start,fork,[281,159],[304,151],[345,146],[371,148],[403,146],[438,151],[443,171],[476,184],elbow,goal];
  const shorter=[start,[288,153],[436,153],goal];
  return {start,goal,fork,elbow,parent,candidate,b1,b2,edges,local,first,shorter};
}
// The playhead drives the SVG and its captions together. Scrubbing back hides
// all later events, including the collision marker and the two beacons.
function traceRenderer(svg){
  if(!svg.querySelectorAll)return ()=>{};
  const timed=Array.from(svg.querySelectorAll('[data-cue]'),el=>{
    const [at,ms,out,kind]=el.dataset.cue.split(',').map(Number);
    const lines=kind===1?Array.from(el.querySelectorAll('path')):[];
    for(const p of lines)p.setAttribute('stroke-dasharray','1 1');
    return {el,at,ms,out,lines,previous:null};
  });
  const markers=Array.from(svg.querySelectorAll('[data-move]'),el=>({el,coords:el.dataset.move.split(',').map(Number)}));
  return t=>{
    for(const e of timed){
      const frac=t<e.at||(e.out&&t>=e.out)?-1:Math.min(1,(t-e.at)/e.ms);
      if(frac===e.previous)continue;
      e.previous=frac;
      e.el.setAttribute('visibility',frac<=0?'hidden':'visible');
      if(frac<0)continue;
      if(e.lines.length){
        for(const p of e.lines)p.setAttribute('stroke-dashoffset',1-frac);
      }else e.el.style.opacity=frac;
    }
    for(const {el,coords:[x,y,x2,y2,from,to]} of markers){
      if(t<from||t>=to){if(el.getAttribute('visibility')!=='hidden')el.setAttribute('visibility','hidden');continue}
      const f=(t-from)/(to-from);
      el.setAttribute('visibility','visible');
      el.setAttribute('transform','translate('+(x+(x2-x)*f)+' '+(y+(y2-y)*f)+')');
    }
  };
}
function illustrate(step,u,zh,panel=null){
  const eit=panel&&panel.id==='eitDrawing';
  const scene=searchSketch(),{start:A,goal:D,b1:B,b2:C}=scene;
  const {forward,reverse,link}=domainGeometry(A,B,C,D,u);
  const colors=['#be681d','#2168a5'],green='#008b76',red='#dc442f',pink='#c52379';
  const seed=seeded(885),wall=p=>p[0]>=290&&p[0]<=434&&(p[1]<=141||p[1]>=156);
  const when=(at,kind='appear',ms=200,out=0)=>' data-cue="'+[at,ms,out,kind==='line'?1:0].join(',')+'" visibility="hidden"';
  const dot=(p,c,r,extra='')=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'" '+extra+'/>';
  const stroke=(pts,c,w,extra='')=>'<path d="M'+pts.map(p=>p.join(' ')).join(' L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+extra+'/>';
  const word=(x,y,t,c,outline,size=20)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" stroke="'+outline+'" stroke-width="5" paint-order="stroke" font-size="'+size+'" font-weight="650">'+t+'</text>';
  const wallColor='#12283b';
  let s='<g stroke-linecap="round" stroke-linejoin="round"><path fill="'+wallColor+'" d="M290 5h144v136H290z M290 156h144v222H290z"/>';
  // Sparse background samples and a few of the circular uncertainty contours.
  for(let i=0;i<136;i++){
    const p=[10+seed()*696,9+seed()*359];
    s+=dot(p,wall(p)?'#a6b8c5':'#8298ab',1.45,'opacity="'+(wall(p) ? .36 : .55)+'"');
  }
  s+='<g fill="none" stroke="#90a5b6" stroke-width="1.05" opacity="'+(step===0 ? .23 : .14)+'">';
  for(const [x,y,r] of [[146,222,127],[211,135,125],[278,119,63],[497,226,127],
    [578,222,132],[434,156,76],[282,188,60],[260,226,95],[461,205,81],[333,146,34],[357,150,28]]){
    s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  }
  s+='</g>';
  for(let i=0;i<72;i++){
    const p=[262+seed()*200,90+seed()*116];
    s+=dot(p,wall(p)?'#e0a37c':'#375774',1.5,'opacity=".45"');
  }
  const oval=(shape,c,delay,width)=>'<g'+when(delay)+'><ellipse cx="'+shape.cx+'" cy="'+shape.cy+'" rx="'+shape.rx+'" ry="'+shape.ry+'" transform="rotate('+shape.angle+' '+shape.cx+' '+shape.cy+')" stroke="'+c+'" stroke-width="'+width+'" fill="'+c+'" fill-opacity=".065" stroke-dasharray="1 5"/></g>';
  if(step===1){
    s+=oval(forward,'#ce841e',100,2.4)+oval(reverse,'#2d8bc5',340,2.4)+oval(link,'#13b998',560,3);
    s+='<g'+when(900)+'>';
    for(let i=0;i<280;i++){
      const p=[110+seed()*490,48+seed()*226];
      if(!wall(p)&&(forward.contains(p)||reverse.contains(p)||link.contains(p)))
        s+=dot(p,link.contains(p)?green:colors[Number(p[0]>354)],1.9,'opacity=".65"');
    }
    for(let i=0;i<50;i++){
      const p=[267+seed()*199,142.5+seed()*12];
      if(link.contains(p))s+=dot(p,green,1.7,'opacity=".7"');
    }
    s+='</g>';
  }
  function branch(side,a,b,at=null){
    const c=colors[side];
    const line=stroke([a,b],c,1.55,'pathLength="1"'),tip=dot(b,c,2.35);
    if(at===null)return line+tip;
    return '<g'+when(at,'line',280)+'>'+line+'</g><g'+when(at+280,'appear',100)+'>'+tip+'</g>';
  }
  s+='<g opacity="'+(step===2 ? .35 : 1)+'">';
  for(const {side,a,b,at} of scene.edges){
    if(scene.candidate.some(p=>b[0]===p[0]&&b[1]===p[1]))continue;
    // The orange fan must wait until the candidate has reached Start.
    const delay=side===1 ? (at>1500 ? at-240 : at*.85) : 4980+at*.69;
    if(step===0&&side===0){
      // These are also vertices of the reverse tree. Show their proposed
      // connections first, then replace them with verified forward edges.
      const fanTime=at===1860?3960:at===2280?4200:at<1400?3750+at*.36:at<2100?3140+(at-1440)*.38:3620+(at-2100)*.42;
      s+='<g opacity=".42"><g'+when(fanTime,'line',175,delay+280)+'>'+
        stroke([a,b],colors[1],1.45,'pathLength="1"')+'</g><g'+when(fanTime+175,'appear',100,delay+280)+'>'+
        dot(b,colors[1],2.2)+'</g></g>';
    }
    s+='<g opacity="'+(side===1 ? .75 : .68)+'"'+(eit&&side===1?when(0,'appear',10,9240):'')+'>'+branch(side,a,b,step===0?delay:null)+'</g>';
  }
  if(step>0)scene.local.forEach(([side,a,b],i)=>{
    s+=branch(side,a,b,step===1 ? 1450+i*118 : null);
  });
  // Overlay one ordered route. The lazy edge is part of the blue proposal only.
  const proposal=scene.candidate, timings=[350,840,1260,1640,2180,2580,3070,3750];
  const checks=[4660,5620,6390,7150],ends=[5540,6310,6940,7950];
  const entry=[B[0]+(156-B[1])*(C[0]-B[0])/(C[1]-B[1]),156];
  function cursor(a,b,from,to,c){
    return '<g data-move="'+[...a,...b,from,to].join(',')+'" visibility="hidden">'+
      dot([0,0],c,10.5,'opacity=".16"')+dot([0,0],'white',5.3,'stroke="'+c+'" stroke-width="2.8"')+'</g>';
  }
  if(step===0){
    // Draw the same graph edges from Goal to Start, then verify them in reverse.
    s+='<g id="reverseCandidate"'+(eit?when(0,'appear',10,9240):'')+'>';
    for(let i=0;i<proposal.length-1;i++){
      const a=proposal[i],b=proposal[i+1],at=timings[i],end=timings[i+1];
      const out=i<3?0:i===3?7950:ends[6-i]+30;
      s+='<g'+when(at,'line',end-at,out)+'>'+stroke([a,b],'white',5.6,'pathLength="1"')+
        stroke([a,b],colors[1],3.1,'pathLength="1"')+'</g>';
      if(i<6)s+='<g'+when(end-6,'appear',100,out)+'>'+dot(b,colors[1],3.8,'stroke="white" stroke-width="1.2"')+'</g>';
      s+=cursor(a,b,at,end,colors[1]);
    }
    s+='</g>';
    // Only the three collision-free edges can enter the forward tree.
    s+='<g id="forwardChain">';
    for(let i=0;i<3;i++){
      const a=proposal[7-i],b=proposal[6-i];
      s+='<g'+when(ends[i]-200,'line',200)+'>'+stroke([a,b],'white',5.8,'pathLength="1"')+
        stroke([a,b],colors[0],3.5,'pathLength="1"')+'</g>';
      s+='<g'+when(ends[i],'appear',110)+'>'+dot(b,colors[0],4.6,'stroke="white" stroke-width="1.3"')+'</g>';
      s+=cursor(a,b,checks[i],ends[i]-200,colors[0]);
    }
    s+='</g>'+cursor(B,entry,checks[3],ends[3],colors[0]);
    const x=entry[0];
    s+='<g id="failedEdge"'+when(7950,'appear',120,eit?9830:0)+'>'+stroke([B,C],red,3.1,'stroke-dasharray="6 5"')+
      dot(entry,'white',9.4)+stroke([[x-4.8,151.2],[x+4.8,160.8]],red,3)+stroke([[x-4.8,160.8],[x+4.8,151.2]],red,3)+'</g>';
    if(!eit)for(const [i,p] of [C,scene.parent,scene.elbow].entries()){
      s+='<g'+when(8580+i*145,'appear',130,9460)+'>'+dot(p,'none',7.9,'stroke="'+colors[1]+'" stroke-width="1.8"')+'</g>';
    }
  }else{
    s+=stroke(proposal.slice(4).reverse(),colors[0],2.65);
    s+=stroke(proposal.slice(0,4),colors[1],2.65);
    s+=dot(scene.fork,colors[0],4.6,'stroke="white" stroke-width="1.3"')+dot(scene.elbow,colors[1],3.7,'stroke="white" stroke-width="1"');
  }
  s+='</g>'; // Dim only the search trees behind the final routes.
  if(eit){
    // In this example the failed edge belongs to the reverse tree. After
    // invalidation EIT* restarts that search with denser sparse checks.
    // The branch fans follow the second panel at 45.55 and 48.5 seconds.
    const tree=(root,children,at,dt)=>children.map((p,i)=>branch(1,root,p,at+i*dt)).join('');
    const rays=[[477,192],[463,187],[448,205],[462,259],[477,309],[524,272],[555,326],
      [605,290],[642,273],[674,254],[691,203],[678,183],[642,140]];
    const upper=[539,129],lower=[556,285],fork=[625,147];
    s+='<g'+when(9240,'appear',100,14150)+'>';
    s+=tree(D,[upper,[488,172],...rays,lower],9240,64);
    s+=tree(upper,[[535,45],[521,55],[488,52],[515,83],[483,89]],9600,120);
    s+=tree([488,172],[[469,141],[446,133],[451,110]],9910,140);
    s+=tree(lower,[[508,341],[563,367],[606,355],[625,368]],10600,135);
    s+=tree(D,[fork],11050,90)+tree(fork,[[635,42],[679,74],[683,110],[610,90],[654,39]],11420,110);
    s+='</g>';
    // Probe a new candidate at several locations. It never enters the
    // forward tree or becomes a beacon pair in the EIT* panel.
    function testEdge(a,b,at,until,n){
      let line='<g'+when(at,'appear',100,until)+'>'+stroke([a,b],'#2686c9',2.2,'stroke-dasharray="4 5"');
      for(let i=1;i<=n;i++){
        const f=i/n,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
        line+='<g'+when(at+100+i*100)+'>'+dot(p,'white',3.3,'stroke="#2679ab" stroke-width="1.8"')+'</g>';
      }
      const x=b[0],y=b[1];
      line+='<g'+when(at+300+n*100)+'>'+dot(b,'white',8)+stroke([[x-4,y-4],[x+4,y+4]],red,2.7)+stroke([[x-4,y+4],[x+4,y-4]],red,2.7)+'</g>';
      return line+'</g>';
    }
    s+=testEdge([488,172],[428,167],11950,14150,4);
    s+='<g'+when(14150,'appear',150)+'>';
    const high=[542,148],low=[598,307],top=[643,170],left=[485,152];
    s+=tree(D,[left,high,[455,224],low,[476,324],[533,287],top,[685,185],[694,209],[652,275],[696,254]],14150,85);
    s+=tree(high,[[448,94],[487,32],[532,33],[583,89],[566,65],[603,41]],14700,125);
    s+=tree(top,[[667,66],[695,87],[623,58],[694,135],[681,116]],15400,125);
    s+=tree(low,[[581,361],[625,357],[672,333],[603,374],[657,367]],15500,130);
    s+=tree(left,[[444,111],[455,101],[446,138],[465,116]],14800,115);
    s+=testEdge(left,[426,139],16600,18900,6);
    s+=tree(D,[[486,257],[481,232],[683,233],[597,116],[561,61]],18780,180);
    s+='</g>';
  }
  else if(step<2){
    s+='<g id="beaconPair"'+(step===0?when(9460):'')+'>';
    for(const [pt,txt,x,y] of [[B,'b₁',333,118],[C,'b₂',413,199]]){
      s+=stroke([pt,[x,y<pt[1]?y+6:y-20]],'#55dfba',1.45);
      s+=dot(pt,'white',6.6,'stroke="'+green+'" stroke-width="2.6"')+dot(pt,green,3.2);
      s+=word(x,y,txt,'#89f4d8',wallColor,22);
    }
    s+='</g>';
  }else{
    s+='<g'+when(100)+'>'+stroke(scene.first,'white',5.7)+stroke(scene.first,'#4d5b75',2.9,'stroke-dasharray="6 5"')+'</g>';
    s+='<g'+when(1190,'line',1200)+'>'+stroke(scene.shorter,'white',6.6,'pathLength="1"')+stroke(scene.shorter,pink,3.9,'pathLength="1"');
    for(const p of scene.shorter.slice(1,-1))s+=dot(p,pink,4.2,'stroke="white" stroke-width="1.4"'+when(2410));
    s+='</g>';
  }
  for(const [p,c,x,txt] of [[A,'#559425',90,zh?'起点':'Start'],[D,'#bd4132',625,zh?'目标':'Goal']]){
    s+=dot(p,c,7.3,'stroke="white" stroke-width="2.3"')+word(x,260,txt,'#112841','white');
  }
  const svg=panel||document.querySelector('#domain');
  svg.innerHTML=(panel?s.replace(/ id="([a-zA-Z]+)"/g,' data-part="$1"'):s)+'</g>';
  if(panel)return traceRenderer(svg);
  svg.setAttribute('aria-label',zh?['反向树先抵达起点，前向树逐边检查候选路径','前向、连接和反向椭球在狭缝附近重叠','首条路径和优化路径穿过同一条狭缝'][step]:
    ['Reverse search reaches Start before forward validation','Forward, link and reverse domains overlap near the gap','Both routes pass through the same narrow gap'][step]);
  const keys=[[colors[1],'Reverse tree','反向树',0],[colors[0],'Forward tree','前向树',4660]];
  if(step===0)keys.push([red,'Collision','碰撞',7950],[green,'Beacon pair','信标对',9460]);
  if(step===1)keys.push([green,'Link ellipsoid','连接椭球']);
  if(step===2)keys.push(['#4d5b75','First path','首条路径'],[pink,'Shorter path','优化路径']);
  document.querySelector('#keys').innerHTML=keys.map(([c,en,cn,at])=>'<span data-keytime="'+(step===0?at:0)+'" style="--c:'+c+'">'+(zh?cn:en)+'</span>').join('');
  const paint=traceRenderer(svg);
  const keysEl=document.querySelector('#keys');
  const legend=keysEl.querySelectorAll?Array.from(keysEl.querySelectorAll('[data-keytime]')):[];
  return ms=>{
    paint(ms);
    for(const key of legend){
      const visible=ms>=Number(key.dataset.keytime);
      if(key.hidden===visible)key.hidden=!visible;
    }
  };
}
/* Static background inspired by the search trees and intersecting ellipses. */
function sky(){
  const el=document.querySelector('#sky'),w=el.offsetWidth,h=el.offsetHeight,dpr=Math.min(devicePixelRatio,2);
  el.width=w*dpr;el.height=h*dpr;
  const g=el.getContext('2d');g.scale(dpr,dpr);const r=seeded(112377);
  const mesh=[];
  for(let i=0;i<Math.round(w*h/5300);i++){
    const x=r()*w,y=r()*h;
    const fade=(y<h*.15||y>h*.79||x<w*.075||x>w*.91)?1:.23;
    const nearest=mesh.map(p=>[p,Math.hypot(p[0]-x,p[1]-y)]).sort((a,b)=>a[1]-b[1]).slice(0,3);
    for(const [p,d] of nearest)if(d<156){
      g.strokeStyle='rgba(117,193,215,'+(.146*fade)+')';g.lineWidth=.85;g.beginPath();g.moveTo(x,y);g.lineTo(...p);g.stroke();
    }
    mesh.push([x,y]);g.beginPath();g.fillStyle='rgba(130,236,227,'+((.22+.48*r())*fade)+')';g.arc(x,y,r()*1.7+.6,0,Math.PI*2);g.fill();
  }
  for(const [x,y,ra,rb,a,blue] of [[w*.12,h*1.14,w*.52,h*.25,-.16,false],[w*.86,h*.03,w*.4,h*.3,-.24,true]]){
    g.save();g.translate(x,y);g.rotate(a);
    for(let i=0;i<22;i++){
      g.lineWidth=.7;g.strokeStyle=blue?'rgba(130,170,231,.135)':'rgba(77,214,199,.185)';
      g.beginPath();g.ellipse(0,0,ra-i*2.7,rb+i*2.7,i*.007,0,Math.PI*2);g.stroke();
    }g.restore();
  }
}
