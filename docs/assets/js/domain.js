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
function illustrate(step,u,zh){
  const A=[80,204],B=[249,164],C=[391,165],D=[560,138];
  const {forward,reverse,link}=domainGeometry(A,B,C,D,u);
  const teal='#008d80',blue='#426acb',amber='#da8120',ink='#162941',seed=seeded(885);
  const seg=(a,b,c,w=1.6,line='')=>'<line x1="'+a[0]+'" x2="'+b[0]+'" y1="'+a[1]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'" '+line+'/>';
  const dot=(p,c,r=3.3,ex='')=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'" '+ex+'/>';
  const label=(p,s,c=ink)=>'<text x="'+p[0]+'" y="'+p[1]+'" font-size="21" font-family="Georgia, serif" fill="'+c+'" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="5" font-weight="600">'+s+'</text>';
  const oval=(shape,c,fill,alpha)=>'<ellipse cx="'+shape.cx+'" cy="'+shape.cy+'" rx="'+shape.rx+'" ry="'+shape.ry+'" transform="rotate('+shape.angle+' '+shape.cx+' '+shape.cy+')" stroke="'+c+'" stroke-width="1.8" fill="'+fill+'" fill-opacity="'+alpha+'" stroke-dasharray="6 4"/>';
  const wall=p=>p[0]>=296&&p[0]<=344&&(p[1]<83||p[1]>119);
  const tree=(pts,col)=>{
    let edges='',nodes='';
    for(let i=0;i<pts.length;i++){
      const [x,y,j]=pts[i];
      if(i)edges+=seg(pts[j],pts[i],col,1.9);
      nodes+=dot(pts[i],col,4.2,'stroke="white" stroke-width="1"');
      for(let k=0;k<2;k++){
        const next=[x+seed()*72-36,y+seed()*72-36];
        if(next[0]>25&&next[0]<615&&(next[0]<288||next[0]>352)&&next[1]>22&&next[1]<316){
          edges+=seg(pts[i],next,col,1.2,'opacity=".58"');nodes+=dot(next,col,2.7,'opacity=".8"');
        }
      }
    }
    return edges+nodes;
  };
  let s='<defs><pattern id="stripes" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(42)"><rect width="7" height="7" fill="#dbe3eb"/><path d="M0 0v7" stroke="#abb8c7" stroke-width="2"/></pattern></defs>';
  for(let i=0;i<145;i++){
    const p=[15+seed()*610,17+seed()*304];
    if(!wall(p))s+=dot(p,'#ccd5e0',1.9);
  }
  if(step===1){
    s+=oval(forward,teal,'#49d7bb',.16)+oval(reverse,blue,'#669aff',.15)+oval(link,amber,'#ffe5a0',.63);
    for(let i=0;i<200;i++){
      const p=[47+seed()*549,36+seed()*263];
      if((forward.contains(p)||reverse.contains(p))&&!wall(p))
        s+=dot(p,link.contains(p)?'#d78515':(p[0]<320?teal:blue),link.contains(p)?3.1:2.1,'opacity=".6"');
    }
  }
  s+=tree([A,[117,159,0],[147,188,1],[176,148,2],[218,176,3],[249,164,4],[119,241,0],[169,225,6],[207,248,7],[242,215,8],[110,107,1],[155,79,10],[198,92,11],[224,61,12],[198,120,3],[66,133,10],[184,286,8],[91,283,6],[258,264,8],[238,114,14]],teal);
  s+=tree([D,[516,169,0],[492,134,1],[451,174,2],[419,147,3],[391,165,4],[548,91,0],[501,69,6],[458,92,7],[411,69,8],[378,104,9],[473,217,3],[517,216,1],[551,246,12],[450,268,11],[410,240,14],[391,285,15],[374,209,15],[589,190,0],[499,282,14]],blue);
  s+='<g stroke="#adb9c8" stroke-width="1.15" fill="url(#stripes)"><rect x="296" y="12" width="48" height="71" rx="3"/><rect x="296" y="119" width="48" height="206" rx="3"/></g>';
  if(step<2){
    s+=seg(B,C,'#c24f39',2.4,'stroke-dasharray="6 5"')+dot([320,165],'#fff',12)+seg([314,159],[326,171],'#df5948',3)+seg([314,171],[326,159],'#df5948',3);
    for(const [p,name] of [[B,'b₁'],[C,'b₂']]){
      s+=dot(p,'white',8,'stroke="'+amber+'" stroke-width="3"')+dot(p,amber,4)+label([p[0],p[1]-17],name,'#9b5709');
    }
  }else{
    const route=[A,[117,159],[147,188],[176,148],[198,120],[238,114],[283,101],[354,100],[378,104],[411,69],[458,92],[501,69],[548,91],D];
    const shorter=[A,[198,120],[283,101],[354,100],[458,92],D];
    s+='<polyline points="'+route.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#777" stroke-width="3.3" stroke-dasharray="6 5"/><polyline points="'+shorter.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#e2801b" stroke-width="4.4" stroke-linejoin="round"/>';
    for(const p of shorter.slice(1,-1))s+=dot(p,amber,5.5,'stroke="white" stroke-width="1.4"');
  }
  s+=dot(A,teal,9,'stroke="white" stroke-width="2"')+dot(D,blue,9,'stroke="white" stroke-width="2"')+label([67,235],zh?'起点':'Start')+label([567,117],zh?'目标':'Goal');
  document.querySelector('#domain').innerHTML=s;
  const keys=[[teal,'Forward tree','前向树'],[blue,'Reverse tree','反向树'],step===2?[amber,'Shorter path','优化路径']:[amber,'Beacons','信标'],step===2?['#777','First path','首条路径']:['#df5948','Collision','碰撞']];
  document.querySelector('#keys').innerHTML=keys.map(([c,en,cn])=>'<span style="--c:'+c+'">'+(zh?cn:en)+'</span>').join('');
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
