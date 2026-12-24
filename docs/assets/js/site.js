'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const choose=(en,cn)=>zh?cn:en;
let zh=new URLSearchParams(location.search).get('lang')==='zh';
const localText=$$('[data-zh]').map(el=>[el,el.innerHTML,el.dataset.zh]);
const clips=[
  ['shelf-gut','Industrial shelf','工业货架','DARKO · 8D'],
  ['kitchen-gut','Kitchen shelf','厨房置物架','DARKO · 8D'],
  ['adam-gut','Kitchen pan','双臂揭盖','Adam · 31D'],
  ['DB','Dual-arm bookshelf','双臂书架','OpenRAVE · 14D'],
  ['DC','Dual-arm cage','双臂笼架','OpenRAVE · 14D'],
  ['SB','Single-arm bookshelf','单臂书架','OpenRAVE · 7D']
];
const scenes={
  NP:['Narrow passage','狭窄通道'],RR:['Random rectangles','随机矩形'],DW:['Dividing walls','分隔墙'],RP:['Repeating rectangles','重复矩形'],
  SB:['Single-arm bookshelf','单臂书架'],DB:['Dual-arm bookshelf','双臂书架'],DC:['Dual-arm cage','双臂笼架']
};
const labels={
  planner:['Planner','规划器'],median_first_s:['First path (s)','首次求解 (s)'],max_first_s:['Max. time (s)','最长时间 (s)'],
  median_initial_cost:['Initial cost','初始代价'],median_final_cost:['Final cost','最终代价'],success_pct:['Success rate','成功率']
};
const figureList=[['general_diagram_ted','Planner architecture','规划器架构'],['est_final_ted','Tri-ellipsoidal domain','三椭球域'],['biased_sampling_ted','Sampling weights','采样权重']];
const tasks={
  ILS:['shelf','Industrial shelf','工业货架','DARKO lifts a container from a conveyor and inserts it into a shelf slot with at most 5 mm of clearance. The 8D planner has 2 seconds.','DARKO 从传送带上提起料箱，将其放入容差不超过 5 毫米的货架槽。8 维规划的时限为 2 秒。'],
  KS:['kitchen','Kitchen shelf','厨房置物架','DARKO picks up food from a crowded shelf and puts it in a pot. The 8D planner has 1 second.','DARKO 从摆满物品的架子上取出食材并放入锅中。8 维规划的时限为 1 秒。'],
  KP:['adam','Kitchen pan','双臂揭盖','In simulation, Adam holds the pan with one arm and moves the lid with the other while avoiding collisions. The 31D planner has 8 seconds.','在仿真中，Adam 一只手臂握锅，另一只手臂移动锅盖，同时避开环境和自身的碰撞。31 维规划的时限为 8 秒。']
};
const hero=$('#heroVideo'),playHero=$('#playHero'),film=$('#film'),lightbox=$('#lightbox');
let active=0, step=1,scene='NP',dim=8,metric='median_first_s',sortBy=metric,reverse=false,task='ILS';
let playWanted=!matchMedia('(prefers-reduced-motion: reduce)').matches, inView=false;
const vid=n=>'assets/videos/'+n+'.mp4', img=n=>'assets/images/'+n+'.jpg';
function tryPlay(v){return v.play().catch(()=>{});}
function button(title,on,key,val){return '<button data-'+key+'="'+val+'" aria-pressed="'+on+'">'+title+'</button>'}
function renderThumbs(){
  $('#thumbs').innerHTML=clips.map(([id,en,cn],i)=>button('<img alt="'+choose(en,cn)+'" src="'+img(id)+'">',active===i,'clip',i)).join('');
  $$('#thumbs button').forEach((el,i)=>el.title=choose(clips[i][1],clips[i][2]));
  setTitle();
}
function setTitle(){
  const [id,en,cn,info]=clips[active];
  $('#heroTitle').textContent=choose(en,cn);$('#heroSub').textContent=info;
  hero.setAttribute('aria-label',choose(en,cn)+' · '+info);
  $$('#thumbs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
}
function playLabel(){
  const p=hero.paused;
  playHero.innerHTML=icon(p?'play':'pause');
  playHero.setAttribute('aria-label',p?choose('Play recording','播放录像'):choose('Pause recording','暂停录像'));
}
function updateHero(){
  if(inView&&playWanted&&!document.hidden&&!lightbox.open)tryPlay(hero);else hero.pause();
}
new IntersectionObserver(es=>{inView=es[0].isIntersecting;updateHero()},{threshold:.2}).observe(hero);
document.addEventListener('visibilitychange',updateHero);
hero.addEventListener('play',playLabel);hero.addEventListener('pause',playLabel);
hero.ontimeupdate=()=>$('.elapsed').style.transform='scaleX('+(hero.currentTime/hero.duration||0)+')';
playHero.onclick=()=>{playWanted=hero.paused;updateHero()};
$('#feature').onclick=e=>{if(!e.target.closest('button'))playHero.click()};
function pickClip(i){
  active=i;hero.pause();hero.poster=img(clips[i][0]);hero.src=vid(clips[i][0]);playWanted=true;setTitle();updateHero();
}
$('#thumbs').onclick=e=>{const target=e.target.closest('button');if(target)pickClip(+target.dataset.clip)};
$('#thumbs').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();pickClip((active+(e.key==='ArrowRight'?1:-1)+clips.length)%clips.length);
  $$('#thumbs button')[active].focus();
};
function showMedia(markup){
  $('#media').innerHTML=markup;lightbox.showModal();updateHero();
}
$('#enlarge').onclick=()=>{
  const t=hero.currentTime;showMedia('<video playsinline controls autoplay muted loop src="'+vid(clips[active][0])+'"></video>');
  $('#media video').currentTime=t;
};
lightbox.onclose=()=>{
  const v=$('#media video');if(v){hero.currentTime=v.currentTime;playWanted=!v.paused}
  $('#media').replaceChildren();updateHero();
};
lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()};
$('#figs').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  showMedia('<img src="'+b.querySelector('img').src+'" alt="'+b.innerText+'">');
};
function drawStep(){
  const stories=[
    ['An edge between the forward and reverse trees hits the wall. GUT* keeps the forward endpoint and selects a second beacon on the reverse tree.','前向树和反向树之间的连线撞上了墙。GUT* 保留前向端点作为第一信标，并从反向树中选出第二信标。'],
    ['Two beacons define three overlapping ellipsoids. Increase the uncertainty near the second beacon to see how the sampling region grows around the failed edge.','两个信标确定三个重叠的椭球。调高第二信标附近的不确定性，观察采样范围如何在碰撞边的周围扩展。'],
    ['The dashed route connects the trees through the gap. After finding a path, GUT* selects new beacon pairs along it to look for a shorter route, shown in orange.','虚线路径通过缺口连通了两棵树。找到首条路径后，GUT* 沿路径重新选择信标对，继续寻找更短的路径。橙色折线示意优化结果。']
  ];
  $('#narrative').textContent=choose(...stories[step]);
  $$('.steps button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.step===step)));
  $('.slider').hidden=step!==1;
  const u=Number($('#uncertainty').value);$('#uval').textContent=u.toFixed(2);illustrate(step,u,zh);
}
$('.steps').onclick=e=>{if(e.target.dataset.step){step=+e.target.dataset.step;drawStep()}};
$('#uncertainty').oninput=drawStep;
const isOpenRave=()=>['SB','DB','DC'].includes(scene);
const values=()=>measurements.filter(r=>r.scene===scene&&(isOpenRave()||r.dimensions===dim));
const metrics=()=>Object.keys(labels).filter(k=>k!=='max_first_s'||isOpenRave());
function selectScene(){
  if(!metrics().includes(metric)){metric='median_first_s';sortBy=metric;reverse=false}
  if(!metrics().includes(sortBy)){sortBy=metric;reverse=false}
  const createOption=(value,title,current)=>'<option value="'+value+'" '+(value===current?'selected':'')+'>'+title+'</option>';
  const list=Object.entries(scenes).map(([id,title],i)=>(i===0?'<optgroup label="'+choose('Geometric benchmarks','几何基准')+'">':i===4?'</optgroup><optgroup label="OpenRAVE">':'')+createOption(id,choose(...title),scene)).join('')+'</optgroup>';
  $('#scene').innerHTML=list;
  $('#metric').innerHTML=metrics().slice(1).map(k=>createOption(k,choose(...labels[k]),metric)).join('');
  $('#dims').hidden=isOpenRave();
  $('#dims').innerHTML=[4,8,16,32].map(d=>button(d+'D',d===dim,'dim',d)).join('');
  $('#csv').href='data/'+(isOpenRave()?'openrave':'benchmarks')+'.csv';
  const v=$('#sceneVideo');
  if(v.getAttribute('src')!==vid(scene)){v.poster=img(scene);v.src=vid(scene)}
  $('#plotLabel').textContent=choose(...scenes[scene])+' · '+(isOpenRave()?'OpenRAVE '+values()[0].dimensions+'D':choose('2D illustration','二维示意'));
  v.setAttribute('aria-label',$('#plotLabel').textContent);
  plot();
}
const fmt=(n,key)=>n===null?'∞':key==='planner'?n:key==='success_pct'?n+'%':n.toFixed(4);
function order(a,b,k){
  if(k==='planner')return a[k].localeCompare(b[k]);
  return k==='success_pct'?b[k]-a[k]:(a[k]??Infinity)-(b[k]??Infinity);
}
function plot(){
  const rows=values().sort((a,b)=>order(a,b,metric));
  const max=metric==='success_pct'?100:Math.max(...rows.map(r=>r[metric]||0));
  $('#bars').innerHTML=rows.map(r=>{
    const v=r[metric],pct=v==null?0:100*v/max;
    return '<div class="bar '+(r.planner==='GUT*'?'gut':'')+'"><span>'+r.planner+'</span><div class="track"><i style="width:'+pct+'%;min-width:'+(pct>0?'2px':'0')+'"></i></div><span>'+fmt(v,metric)+'</span></div>';
  }).join('');
  const head=rows[0].dimensions+'D · '+rows[0].budget_s+' s · ';
  $('#basis').textContent=head+choose('100 runs per planner. Failures count as ∞ for time and cost. Values are medians unless marked as maximum or success rate.','每种规划器 100 次。失败试验的时间和代价计为 ∞。除最长时间和成功率外，数值均为中位数。');
  rank();
}
function rank(){
  const rows=values().sort((a,b)=>order(a,b,sortBy)*(reverse?-1:1));
  const keys=metrics();
  const header=keys.map(k=>{
    const desc=(k==='success_pct')!==reverse;
    return '<th scope="col" '+(k===sortBy?'aria-sort="'+(desc?'descending':'ascending')+'"':'')+'><button data-field="'+k+'">'+choose(...labels[k])+(k===sortBy?(desc?' ▾':' ▴'):'')+'</button></th>'
  }).join('');
  $('#rankings').innerHTML='<thead><tr>'+header+'</tr></thead><tbody>'+rows.map(r=>'<tr class="'+(r.planner==='GUT*'?'gut':'')+'">'+keys.map(k=>'<td>'+fmt(r[k],k)+'</td>').join('')+'</tr>').join('')+'</tbody>';
  const odd=rows.find(r=>r.median_first_s!=null&&r.median_first_s>r.budget_s);
  $('#warning').textContent=odd?choose('Table II lists a first-path median above the time limit for ','论文表 II 中，首次求解时间中位数超过时限的规划器为 ')+odd.planner+choose('. The reported entry is preserved.','。此处保留原始记录。'):choose('Select a column heading to sort.','点击列名进行排序。');
}
$('#scene').onchange=e=>{scene=e.target.value;selectScene()};
$('#dims').onclick=e=>{if(e.target.dataset.dim){dim=+e.target.dataset.dim;selectScene();$('#dims [data-dim="'+dim+'"]').focus()}};
$('#metric').onchange=e=>{metric=e.target.value;sortBy=metric;reverse=false;plot()};
$('#rankings').onclick=e=>{
  const k=e.target.dataset.field;if(!k)return;
  reverse=k===sortBy?!reverse:false;sortBy=k;rank();$('#rankings [data-field="'+k+'"]').focus();
};
const trioVideos=()=>$$('#trio video');
function syncLabel(){
  const playing=trioVideos().some(v=>!v.paused&&!v.ended);
  $('#sync').innerHTML=icon(playing?'pause':'play')+(playing?choose('Pause all','全部暂停'):choose('Play together','同步播放'));
}
function robotPanel(){
  const [prefix,en,cn,story,storyCN]=tasks[task];$('#taskText').textContent=choose(story,storyCN);
  $('#tasks').innerHTML=Object.entries(tasks).map(([k,a])=>button(choose(a[1],a[2]),task===k,'task',k)).join('');
  $('#trio').dataset.task=task;
  $('#trio').innerHTML=robots.filter(r=>r.scene===task).map(r=>{
    const id=prefix+'-'+r.planner.slice(0,-1).toLowerCase();
    return '<figure><video playsinline controls muted preload="none" aria-label="'+r.planner+' · '+choose(en,cn)+'" src="'+vid(id)+'" poster="'+img(id)+'"></video><h3>'+r.planner+'</h3><div class="stats"><div><b>'+r.success_pct+'%</b><small>'+choose('Planning success','规划成功率')+'</small></div><div><b>'+r.median_path_cost.toFixed(4)+'</b><small>'+choose('Median cost','代价中位数')+'</small></div></div></figure>';
  }).join('');
  trioVideos().forEach(v=>{v.onplay=syncLabel;v.onpause=syncLabel;v.onended=syncLabel});syncLabel();
}
$('#tasks').onclick=e=>{if(e.target.dataset.task){task=e.target.dataset.task;robotPanel();$('#tasks [data-task="'+task+'"]').focus()}};
$('#sync').onclick=()=>{
  const videos=trioVideos();
  if(videos.some(v=>!v.paused)){videos.forEach(v=>v.pause());return}
  const restart=videos.some(v=>v.ended)||Math.max(...videos.map(v=>v.currentTime))-Math.min(...videos.map(v=>v.currentTime))>.3;
  videos.forEach(v=>{if(restart)v.currentTime=0;tryPlay(v)});
};
document.addEventListener('play',e=>{
  if(e.target.tagName!=='VIDEO'||e.target===hero)return;
  $$('main video').forEach(v=>{if(v!==e.target&&!(v.closest('#trio')&&e.target.closest('#trio')))v.pause()});
},true);
$('#citationText').textContent=`@unpublished{zhang2026gut,
  title  = {{GUT*}: High-Dimensional Motion Planning via Tri-Ellipsoidal Domains and Uncertainty Sampling},
  author = {Zhang, Liding and Xue, Rui and Bing, Zhenshan and Wu, Fan and Hu, Qinglei and Huang, Jian and Miao, Zhonghua and Sun, Fuchun and Knoll, Alois},
  year   = {2026},
  note   = {Research manuscript}
}`;
$('#citation').onclick=()=>{
  $('#bib').hidden=!$('#bib').hidden;$('#citation').setAttribute('aria-expanded',String(!$('#bib').hidden));
  if(!$('#bib').hidden)$('#bib').scrollIntoView({block:'nearest'});
};
$('#copy').onclick=async()=>{
  const el=$('#citationText'),b=$('#copy span');let ok=false;
  try{await navigator.clipboard.writeText(el.textContent);ok=true}
  catch{const s=window.getSelection();s.selectAllChildren(el);try{ok=document.execCommand('copy')}catch{}if(ok)s.removeAllRanges()}
  b.textContent=ok?choose('Copied','已复制'):choose('Selected · copy manually','已选中，请手动复制');
  setTimeout(()=>b.textContent=choose('Copy citation','复制引用'),2200);
};
function menu(open){
  $('#links').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',String(open));$('#burger').innerHTML=icon(open?'close':'menu');
}
$('#burger').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function updateNav(){
  const links=$$('nav a');
  const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=window.innerHeight*.36).pop();
  links.forEach(a=>a.classList.toggle('active',a===current));
}
document.addEventListener('scroll',updateNav,{passive:true});
$('.lead a[href="#video"]').onclick=()=>tryPlay(film);
function localize(){
  document.documentElement.lang=zh?'zh':'en';
  localText.forEach(([el,en,cn])=>el.innerHTML=choose(en,cn));
  $('#lang').setAttribute('aria-label',choose('切换到中文','Switch to English'));
  $('#enlarge').setAttribute('aria-label',choose('Enlarge recording','放大录像'));
  $('#source').title=$('#source').hasAttribute('download')?choose('Download the C++17 reference equations and tests','下载 C++17 参考公式与测试'):choose('Open the GitHub repository','打开 GitHub 仓库');
  $('#figs').innerHTML=figureList.map(([id,en,cn])=>'<button><img loading="lazy" src="assets/images/'+id+'.webp" alt="">'+choose(en,cn)+'</button>').join('');
  drawStep();renderThumbs();playLabel();selectScene();robotPanel();updateNav();sky();
}
$('#lang').onclick=()=>{
  zh=!zh;localize();
  const url=new URL(location.href);url.searchParams.set('lang',zh?'zh':'en');try{history.replaceState(null,'',url)}catch{}
};
if(location.hostname.endsWith('.github.io')){
  const owner=location.hostname.split('.')[0],name=location.pathname.split('/')[1];
  if(name&&name!=='index.html'){
    $('#source').href='https://github.com/'+owner+'/'+encodeURIComponent(decodeURIComponent(name));
    $('#source').removeAttribute('download');$('#source').target='_blank';$('#source').rel='noopener';
  }
}
new ResizeObserver(sky).observe($('.hero'));
localize();

