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
let active=0, step=0,scene='NP',dim=8,metric='median_first_s',sortBy=metric,reverse=false,task='ILS';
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
  if(inView&&playWanted&&methodVideo.paused&&!document.hidden&&!lightbox.open)tryPlay(hero);else hero.pause();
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
// Both language tracks have the same two 11-second chapters.
const methodVideo=$('#methodVideo'),methodPlayer=$('#methodPlayer'),methodPlay=$('#methodPlay');
const methodSeek=$('#methodSeek'),methodExpand=$('#methodExpand'),chapters=$$('#methodChapters button');
let methodStartOnView=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let methodInView=false;
const methodClock=t=>'0:'+String(Math.floor(t)).padStart(2,'0');
function methodProgress(){
  const t=methodVideo.currentTime||0;
  methodSeek.value=String(t);
  methodSeek.setAttribute('aria-valuetext',methodClock(t));
  $('#methodTime').textContent=methodClock(t)+' / 0:22';
  chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===(t<11?0:1))));
}
function methodButtons(){
  const paused=methodVideo.paused;
  methodPlay.innerHTML=icon(paused?'play':'pause');
  methodPlay.setAttribute('aria-label',paused?choose('Play method video','播放方法讲解'):choose('Pause method video','暂停方法讲解'));
  methodExpand.setAttribute('aria-label',document.fullscreenElement===methodPlayer?choose('Exit fullscreen','退出全屏'):choose('Fullscreen','全屏'));
}
// Some static servers ignore MP4 range requests. A local blob keeps seeking reliable.
const methodSources=new Map();
let loadingMethod=null;
async function methodSource(path){
  if(!/^https?:$/.test(location.protocol)||path.startsWith('blob:'))return path;
  if(!methodSources.has(path)){
    const source=fetch(path).then(r=>{
      if(!r.ok)throw Error('Video unavailable');
      return r.blob();
    }).then(b=>URL.createObjectURL(b)).catch(()=>path);
    methodSources.set(path,source);
  }
  return methodSources.get(path);
}
function seekMethod(t,play){
  if(loadingMethod){loadingMethod.t=t;loadingMethod.play=play;return}
  methodVideo.currentTime=t;
  methodProgress();
  if(play)tryPlay(methodVideo);
}
async function setupMethod(){
  const name=choose('GUT-method-en','GUT-method-zh'),t=methodVideo.currentTime||0;
  const next=loadingMethod||{t,play:!methodVideo.paused};
  const pending=loadingMethod={...next};
  methodVideo.pause();
  $('#methodChapters').setAttribute('aria-label',choose('Video chapters','视频章节'));
  methodVideo.setAttribute('aria-label',choose('Estimated GuILD sets and biased sampling','EGS 采样域与偏置采样'));
  methodSeek.setAttribute('aria-label',choose('Seek in method video','讲解视频进度'));
  methodVideo.controls=false;
  methodVideo.poster=img(name);
  $('#methodDownload').href=vid(name);
  $('#methodDownload').download=name+'.mp4';
  methodButtons();
  const src=await methodSource(vid(name));
  if(loadingMethod!==pending)return;
  loadingMethod=null;
  methodVideo.src=src;
  if(pending.t>0)methodVideo.currentTime=pending.t;
  if(pending.play)tryPlay(methodVideo);
  methodButtons();methodProgress();
}
chapters.forEach(b=>b.onclick=()=>{
  methodStartOnView=false;
  seekMethod(+b.dataset.start,true);
});
methodVideo.onclick=methodPlay.onclick=()=>{
  methodStartOnView=false;
  if(loadingMethod){loadingMethod.play=true;return}
  if(methodVideo.paused)tryPlay(methodVideo);else methodVideo.pause();
};
methodSeek.oninput=()=>seekMethod(+methodSeek.value,!methodVideo.paused);
['timeupdate','seeking','loadedmetadata','ended'].forEach(event=>methodVideo.addEventListener(event,methodProgress));
['play','pause','ended'].forEach(event=>methodVideo.addEventListener(event,methodButtons));
methodExpand.onclick=async()=>{
  if(document.fullscreenElement===methodPlayer)await document.exitFullscreen();
  else if(methodPlayer.requestFullscreen)await methodPlayer.requestFullscreen();
  else if(methodVideo.webkitEnterFullscreen)methodVideo.webkitEnterFullscreen();
};
document.addEventListener('fullscreenchange',methodButtons);
function updateMethodVisibility(){
  if(!methodInView||document.hidden){
    if(loadingMethod&&loadingMethod.play){methodStartOnView=true;loadingMethod.play=false}
    if(!methodVideo.paused){methodStartOnView=true;methodVideo.pause()}
  }else if(methodStartOnView&&film.paused&&!lightbox.open){
    methodStartOnView=false;
    if(loadingMethod)loadingMethod.play=true;else tryPlay(methodVideo);
  }
}
new IntersectionObserver(es=>{
  methodInView=es[0].intersectionRatio>=.55;
  updateMethodVisibility();
},{threshold:.55}).observe(methodPlayer);
document.addEventListener('visibilitychange',updateMethodVisibility);
const interactive=$('#interactive'),searchReplay=$('#searchReplay'),seekSearch=$('#searchTime'),searchToggle=$('#toggleSearch');
const stageStart=[0,12000,17000,21000];
const searchNotes=[
  [0,'Reverse search','反向搜索','The blue tree grows from Goal toward Start. Its edges still need collision checks.','蓝色反向树从目标向起点延伸。蓝色边表示候选连接，还没有完成碰撞检测。'],
  [3750,'Candidate reaches Start','反向树到达起点','The blue route now reaches Start. It may still cross the wall.','蓝色候选路径已经到达起点。接下来，前向树将从起点沿这条路径逐边检查。'],
  [4660,'Forward validation','前向逐边验证','The forward search follows the blue route from Start. Each edge turns orange after it passes its collision check.','前向树从起点沿蓝色候选路径逐边检查。只有通过碰撞检测的边才会变成橙色。'],
  [7950,'Collision detected','碰撞检测失败','The next edge hits the lower wall. The forward tree stops at the last reachable vertex.','下一条边碰到了狭缝下沿。前向树停在最后一个已验证的顶点，红色虚线表示失败的边。'],
  [9460,'Beacon pair selected','选取信标对','The reachable endpoint becomes b₁. Here the opposite endpoint has a higher regional weight than its parent and grandparent, so it becomes b₂.','最后可达的前向端点成为 b₁。本例中，失败边反向端点的区域权重高于其父节点和祖父节点，因此选作 b₂。'],
  [12000,'Build the domain','构建三椭球域','The two beacons define the green link ellipsoid. Increase local uncertainty to widen the sampling domain near the gap.','两个信标是绿色连接椭球的焦点。调高局部不确定性，观察狭缝附近的采样范围如何扩大。'],
  [17000,'Refine the path','优化路径','After resampling, a feasible path passes through the gap. The shorter path reduces the detours at both ends.','重新采样并修复反向树后，首条可行路径穿过狭缝。优化后的路径减少了入口和出口附近的绕行。']
];
let searchAt=0,searchEnd=21000,searchFrame=0,searchPaint=null,paintedStep=-1,notice=-1;
const clockText=t=>'0:'+String(Math.floor(t/1000)).padStart(2,'0');
function replayLabel(){
  const running=Boolean(searchFrame);
  searchToggle.innerHTML=icon(running?'pause':'play');
  searchToggle.title=running?choose('Pause','暂停'):choose('Play','播放');
  searchToggle.setAttribute('aria-label',searchToggle.title);
  searchReplay.textContent=choose('Replay all','从头播放');
}
function paintSearch(){
  const newStep=searchAt<stageStart[1]?0:searchAt<stageStart[2]?1:2;
  if(paintedStep!==newStep){step=newStep;drawStep();return}
  searchPaint(searchAt-stageStart[step]);
  const index=searchNotes.reduce((i,x,j)=>searchAt>=x[0]?j:i,0);
  if(index!==notice){
    const row=searchNotes[index];
    $('#searchPhase').textContent=choose(row[1],row[2]);
    $('#narrative').textContent=choose(row[3],row[4]);
    $('#domain').setAttribute('aria-label',choose(row[3],row[4]));
    notice=index;
  }
  seekSearch.value=String(searchAt);
  $('#searchClock').textContent=clockText(searchAt)+' / 0:21';
  seekSearch.setAttribute('aria-valuetext',clockText(searchAt));
}
function drawStep(){
  if(searchAt<stageStart[step]||(step<2&&searchAt>=stageStart[step+1]))searchAt=stageStart[step];
  $$('.steps button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.step===step)));
  $('.steps').setAttribute('aria-label',choose('Planning stages','搜索阶段'));
  seekSearch.setAttribute('aria-label',choose('Search replay time','搜索过程进度'));
  $('.slider').hidden=step!==1;
  const u=Number($('#uncertainty').value);
  $('#uval').textContent=u.toFixed(2);
  searchPaint=illustrate(step,u,zh);
  paintedStep=step;notice=-1;
  paintSearch();replayLabel();
}
function stopSearch(){
  if(searchFrame)cancelAnimationFrame(searchFrame);
  searchFrame=0;replayLabel();
}
function seekTrace(t){
  searchAt=Math.max(0,Math.min(21000,t));paintSearch();
}
function playSearch(from,until=21000){
  if(cmpState.playing)cmpPause();
  stopSearch();seekTrace(from);searchEnd=until;
  let previous=null;
  function tick(now){
    const delta=previous===null?0:Math.min(100,now-previous);
    previous=now;
    seekTrace(Math.min(searchEnd,searchAt+delta));
    if(searchAt>=searchEnd){stopSearch();return}
    searchFrame=requestAnimationFrame(tick);
  }
  searchFrame=requestAnimationFrame(tick);replayLabel();
}
function playChapter(index){
  const end=index<2?stageStart[index+1]-1:21000;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    stopSearch();seekTrace(end);
  }else playSearch(stageStart[index],end);
}
searchToggle.onclick=()=>{
  if(searchFrame)stopSearch();
  else playSearch(searchAt>=21000?0:searchAt);
};
searchReplay.onclick=()=>playSearch(0);
seekSearch.oninput=()=>{stopSearch();seekTrace(Number(seekSearch.value))};
$('.steps').onclick=e=>{if(e.target.dataset.step!==undefined)playChapter(+e.target.dataset.step)};
$('#uncertainty').oninput=()=>{stopSearch();seekTrace(16999);drawStep()};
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
// The diagram is a matched example. The clip is a single synchronized crop
// of panels 2 and 4, with no speed adjustment or interpolated planner data.
const cmpBox=$('#comparison'),cmpFilm=$('#cmpFilm'),cmpSeek=$('#cmpTime');
const cmpLeft=$('#eitDrawing'),cmpRight=$('#gutDrawing');
const cmpState={film:false,playing:false,t:0,speed:1,raf:0,stamp:null,stage:-1,e:null,g:null,note:-1,loaded:false};
function compareNotes(){
  return cmpState.film?[
    [0,'50 ms limit','时限 50 ms','50 ms limit','时限 50 ms','The same narrow passage, with a 50 ms planning limit. Both panels come from the same frame of the original recording.','同一个狭窄通道，规划时限均为 50 毫秒。左右画面取自原片的同一帧。'],
    [980,'Searching','搜索中','Sampling near the gap','在狭缝附近采样','On the left, branches spread out on both sides of the wall. On the right, samples concentrate near the slit.','左图的分支在墙的两侧展开。右图的新样本集中在狭缝附近。'],
    [1800,'Searching','搜索中','First path · 5.021 ms','首解 5.021 ms','The magenta line crosses the gap on the right. The first GUT* path cost 0.6264. EIT* is still searching.','右图的洋红色路径穿过狭缝。GUT* 在 5.021 毫秒时得到首解，初始路径代价为 0.6264。左图仍在搜索。'],
    [7140,'No path in 50 ms','50 ms 内未找到路径','Final cost · 0.4852','最终代价 0.4852','In this run, EIT* found no path within 50 ms. GUT* reduced the path cost to 0.4852. These are individual results, not benchmark medians.','本次实验中，EIT* 在 50 毫秒内未找到路径。GUT* 将路径代价降至 0.4852。这里展示的是单次运行结果。']
  ]:[
    [0,'Reverse search','反向搜索','Reverse search','反向搜索','Both blue trees trace the same proposed route from Goal to Start. These edges still need collision checks.','两幅图使用相同的候选路径。蓝色反向树先从目标到达起点，此时路径还没有通过完整的碰撞检测。'],
    [4660,'Forward validation','前向逐边检查','Forward validation','前向逐边检查','The forward searches follow the proposed route from Start. Edges turn orange after passing the collision check.','前向树从起点出发，沿蓝色候选路径逐边检查。已通过碰撞检测的边变为橙色。'],
    [7950,'Blocked edge','碰撞检测失败','Blocked edge','碰撞检测失败','The same edge clips the wall in both panels. Watch what each planner does after this failed check.','两图中同一条边碰到狭缝下沿，红叉标出了碰撞点。接下来观察两种方法如何处理这条失败边。'],
    [9240,'Restart reverse search','重启反向搜索','Select beacons','选取信标对','EIT* removes the invalid edge and restarts reverse search with denser checks. GUT* uses this failure to select two beacons.','EIT* 排除无效边，在重启反向搜索时增加沿边检查点。GUT* 根据这次失败选择一对信标。'],
    [12000,'Rechecking edges','加密碰撞检查','Build the domain','构建三椭球域','On the left, the reverse search checks more points along candidate edges. On the right, the two beacons define a link ellipsoid that guides sampling near the gap.','左图以更密的间隔检查候选边，检查点以蓝圈标出。右图以信标对为焦点构建连接椭球，引导采样靠近狭缝。'],
    [14800,'Searching again','继续搜索','Resample and repair','重采样并修复反向树','The left tree explores alternatives. The right search adds samples in the new domain before repairing the reverse tree.','左图继续探索其他候选连接。右图在新采样域内增加样本，随后修复反向树。'],
    [17000,'Still searching','仍在搜索','Path through the gap','路径穿过狭缝','Here GUT* finds a path through the slit and shortens it. Switch to Original footage to see the measured outcome of the recorded trial.','本例中，GUT* 在狭缝中连通路径并继续优化。切换到“原片对照”可以查看两种算法的单次实测结果。']
  ];
}
let cmpNotes=[];
const cmpDuration=()=>cmpState.film?11000:21000;
function cmpLabel(){
  const p=cmpState.playing;
  $('#cmpToggle').innerHTML=icon(p?'pause':'play');
  $('#cmpToggle').setAttribute('aria-label',p?choose('Pause comparison','暂停对比'):choose('Play comparison','播放对比'));
  $('#cmpSpeed').textContent=cmpState.speed+'×';
}
function cmpPaint(ms){
  const c=cmpState;
  c.t=Math.min(cmpDuration(),Math.max(0,ms));
  if(!c.film){
    const stage=c.t<12000?0:c.t<17000?1:2;
    if(!c.e)c.e=illustrate(0,.60,zh,cmpLeft);
    if(stage!==c.stage){c.g=illustrate(stage,.60,zh,cmpRight);c.stage=stage}
    c.e(c.t);c.g(c.t-stageStart[stage]);
  }
  const i=cmpNotes.reduce((n,row,index)=>c.t>=row[0]?index:n,0);
  if(i!==c.note){
    const row=cmpNotes[i];
    $('#eitStatus').textContent=choose(row[1],row[2]);
    $('#gutStatus').textContent=choose(row[3],row[4]);
    $('#cmpCaption').textContent=choose(row[5],row[6]);
    c.note=i;
  }
  cmpSeek.value=String(c.t);
  $('#cmpClock').textContent=clockText(c.t)+' / '+clockText(cmpDuration());
  cmpSeek.setAttribute('aria-valuetext',clockText(c.t));
}
function cmpPause(){
  const c=cmpState;
  if(c.raf)cancelAnimationFrame(c.raf);
  c.playing=false;c.raf=0;c.stamp=null;cmpFilm.pause();cmpLabel();
}
function cmpTick(now){
  const c=cmpState;
  if(!c.playing)return;
  if(c.film){
    if(c.loaded&&cmpFilm.readyState>=1)cmpPaint(cmpFilm.currentTime*1000);
  }else{
    cmpPaint(c.t+(c.stamp===null?0:Math.min(now-c.stamp,100)*c.speed));
    if(c.t>=cmpDuration()){cmpPause();return}
  }
  c.stamp=now;
  c.raf=requestAnimationFrame(cmpTick);
}
function cmpSeekTo(ms){
  cmpPaint(ms);
  if(cmpState.film&&cmpState.loaded)cmpFilm.currentTime=cmpState.t/1000;
}
function cmpPlay(){
  const c=cmpState;
  if(c.playing)return;
  if(c.t>=cmpDuration()-1)cmpSeekTo(0);
  stopSearch();methodStartOnView=false;if(loadingMethod)loadingMethod.play=false;
  methodVideo.pause();
  c.playing=true;cmpLabel();
  if(c.film&&c.loaded)playRecording();
  c.raf=requestAnimationFrame(cmpTick);
}
function cmpLocalize(){
  const c=cmpState;
  cmpNotes=compareNotes();
  c.note=-1;c.e=null;c.stage=-1;

  $('#cmpExplain').setAttribute('aria-pressed',String(!c.film));
  $('#cmpRecord').setAttribute('aria-pressed',String(c.film));
  $('#cmpDrawings').hidden=c.film;cmpFilm.hidden=!c.film;
  cmpFilm.setAttribute('aria-label',choose('Narrow passage experiment','狭窄通道实验'));
  cmpSeek.setAttribute('aria-label',choose('Comparison time','对比进度'));
  $('#cmpSpeed').setAttribute('aria-label',choose('Change playback speed','切换播放速度'));
  $('#cmpFull').setAttribute('aria-label',choose('Toggle fullscreen','切换全屏'));
  $('#cmpNote').textContent=c.film?choose('Source 0:43.6–0:54.6 · One run','原片 0:43.6–0:54.6 · 单次实验'):choose('Shared example · Illustrative timing','同一条候选路径 · 动画时长仅作示意');
  const jumps=c.film?[[0,'Original run','实验开始'],[1850,'First path','观察首解'],[7420,'Outcome','查看结果']]:[[0,'Reverse search','反向搜索'],[7460,'Collision','碰撞时刻'],[11800,'Next search','后续搜索']];
  ['#cmpFirst','#cmpMiddle','#cmpLast'].forEach((id,i)=>{
    const [ms,en,cn]=jumps[i];$(id).textContent=clockText(ms)+'  '+choose(en,cn);
    $(id).onclick=()=>{cmpPause();cmpSeekTo(ms);cmpPlay()};
  });
  cmpSeek.max=String(cmpDuration());
  cmpLabel();cmpPaint(c.t);
}
function playRecording(){
  const video=cmpFilm;
  video.playbackRate=cmpState.speed;
  video.play().catch(err=>{
    if(err.name!=='AbortError'&&cmpState.film&&video.paused)cmpPause();
  });
}
async function loadRecording(){
  const url=await methodSource(vid('GUT-EIT-passage'));
  if(!cmpState.film||cmpState.loaded)return;
  cmpFilm.src=url;cmpState.loaded=true;
  if(cmpState.t)cmpFilm.currentTime=cmpState.t/1000;
  if(cmpState.playing)playRecording();
}
cmpFilm.onerror=()=>{
  if(!cmpState.film)return;
  cmpPause();
  $('#cmpCaption').textContent=choose('The recording could not load. Select the animation or reload this page.','原片加载失败，可以切换到原理动画或刷新页面。');
};
$('#cmpToggle').onclick=cmpFilm.onclick=()=>cmpState.playing?cmpPause():cmpPlay();
cmpSeek.oninput=()=>{cmpPause();cmpSeekTo(+cmpSeek.value)};
$('#cmpSpeed').onclick=()=>{
  const c=cmpState;
  c.speed=c.speed===1 ? .5 : c.speed===.5 ? 2 : 1;
  cmpFilm.playbackRate=c.speed;cmpLabel();
};
function expandWithinPage(){
  const b=$('#compareBody');
  const on=b.classList.toggle('expanded');
  document.body.classList.toggle('overlay',on);
  $('#cmpFull').setAttribute('aria-pressed',String(on));
}
$('#cmpFull').onclick=async()=>{
  const b=$('#compareBody');
  if(document.fullscreenElement){await document.exitFullscreen();return}
  if(!b.classList.contains('expanded')&&b.requestFullscreen){
    try{await b.requestFullscreen();return}catch{}
  }
  expandWithinPage();
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#compareBody').classList.contains('expanded'))expandWithinPage();
});
cmpFilm.onended=()=>{cmpPause();cmpPaint(11000)};
cmpFilm.onpause=()=>{if(cmpState.film&&cmpState.playing&&cmpFilm.paused)cmpPause()};
// The original #interactive URL opens the integrated comparison on the project page.
const guidePanel=$('#gutGuide');
let demoView='compare';
function labelDemo(){
  $('#cmpModes').setAttribute('aria-label',choose('Interactive views','交互视图'));
  for(const [id,mode] of [['#cmpGuide','guide'],['#cmpExplain','compare'],['#cmpRecord','footage']]){
    $(id).setAttribute('aria-pressed',String(demoView===mode));
  }
  if(demoView==='guide'){
    $('#cmpNote').textContent=choose('Drag the timeline to inspect each edge','拖动进度条，逐边查看搜索过程');
  }else cmpLocalize();
}
function stopDemo(){
  stopSearch();cmpPause();
}
function showDemo(mode,autoplay=true){
  stopDemo();
  methodStartOnView=false;
  if(loadingMethod)loadingMethod.play=false;
  methodVideo.pause();
  demoView=mode;
  const guide=mode==='guide';
  guidePanel.hidden=!guide;
  cmpBox.hidden=guide;
  cmpState.film=mode==='footage';
  cmpState.t=0;
  labelDemo();
  if(guide){
    playChapter(0);
    return;
  }
  cmpSeekTo(0);
  if(cmpState.film&&!cmpState.loaded)loadRecording();
  if(autoplay&&!document.hidden)cmpPlay();
}
$('#cmpGuide').onclick=()=>showDemo('guide');
$('#cmpExplain').onclick=()=>showDemo('compare');
$('#cmpRecord').onclick=()=>showDemo('footage');
interactive.addEventListener('toggle',()=>{
  if(interactive.open)showDemo(demoView,!matchMedia('(prefers-reduced-motion: reduce)').matches);
  else stopDemo();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDemo()});
function showDiagram(){
  if(!['#interactive','#comparison'].includes(location.hash))return;
  demoView='compare';
  if(interactive.open)showDemo(demoView,!matchMedia('(prefers-reduced-motion: reduce)').matches);
  else interactive.open=true;
  const align=()=>interactive.scrollIntoView({block:'start',behavior:'instant'});
  align();
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(align);
}
if(typeof window.addEventListener==='function')window.addEventListener('hashchange',showDiagram);
function localize(){
  document.documentElement.lang=zh?'zh':'en';
  localText.forEach(([el,en,cn])=>el.innerHTML=choose(en,cn));
  $('#lang').setAttribute('aria-label',choose('切换到中文','Switch to English'));
  $('#enlarge').setAttribute('aria-label',choose('Enlarge recording','放大录像'));
  $('#source').title=$('#source').hasAttribute('download')?choose('Download the C++17 reference equations and tests','下载 C++17 参考公式与测试'):choose('Open the GitHub repository','打开 GitHub 仓库');
  $('#figs').innerHTML=figureList.map(([id,en,cn])=>'<button><img loading="lazy" src="assets/images/'+id+'.webp" alt="">'+choose(en,cn)+'</button>').join('');
  if(interactive.open)labelDemo();
  setupMethod();drawStep();renderThumbs();playLabel();selectScene();robotPanel();updateNav();sky();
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
showDiagram();
