'use strict'
const fallbackArt="<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#e2dff6\"/><g fill=\"none\" stroke=\"#614da3\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><g transform=\"rotate(3 280 110)\"><rect x=\"125\" y=\"38\" width=\"304\" height=\"151\" rx=\"14\" fill=\"#614da3\"/><rect x=\"143\" y=\"62\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#e2dff6\"/><rect x=\"143\" y=\"86\" width=\"74\" height=\"28\" rx=\"8\" fill=\"white\"/><rect x=\"143\" y=\"124\" width=\"74\" height=\"44\" rx=\"8\" fill=\"white\"/><rect x=\"237\" y=\"62\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#e2dff6\"/><rect x=\"237\" y=\"86\" width=\"74\" height=\"28\" rx=\"8\" fill=\"#f2b77b\"/><rect x=\"237\" y=\"124\" width=\"74\" height=\"23\" rx=\"8\" fill=\"white\"/><rect x=\"331\" y=\"62\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#e2dff6\"/><rect x=\"331\" y=\"86\" width=\"74\" height=\"28\" rx=\"8\" fill=\"white\"/><rect x=\"331\" y=\"124\" width=\"74\" height=\"44\" rx=\"8\" fill=\"#f2b77b\"/></g></svg>"

const $=id=>document.getElementById(id)
const {projects,notes,features}=portfolio
const project=id=>projects.find(p=>p.id===id)
const note=id=>notes.find(n=>n.id===id)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function link(url,label,cls='textlink'){
 if(!/^(https:\/\/|demos\/)/.test(url))return ''
 return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
}
function menu(open){
 $('nav').classList.toggle('open',open)
 $('menu').setAttribute('aria-expanded',String(open))
 $('menu').textContent=open?'×':'☰'
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}})
function buttons(container,labels,choose){
 $(container).innerHTML=labels.map((s,i)=>`<button aria-pressed="${i===0}">${esc(s)}</button>`).join('')
 Array.from($(container).children).forEach((b,i)=>b.onclick=()=>{pressed(container,i);choose(i)})
}
function pressed(container,index){
 Array.from($(container).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
}
function exercise(id){
 const lab=$('lab')
 lab.className=id
 const banner=(label,status)=>`<div class="row"><strong>${label}</strong><span class="flag" id="status">${status}</span></div>`
 const mount=content=>lab.innerHTML=`<div class="live">${content}</div>`
 if(id==='review'){
  mount(`${banner('設備借用 / v1.2','待審查')}<h4>取消後，下一位能預約嗎？</h4><div class="check"><div><b>✓</b>正常借出流程已附</div><div><b>?</b>取消後的驗收條件未附</div></div><div class="cta"><button id="ask" class="primary">要求補件</button><button id="pass" class="secondary">嘗試通過</button></div><p role="status" id="result">選一個動作，看看規則如何回應。</p>`)
  $('pass').onclick=()=>{$('status').textContent='證據不足';$('result').textContent='還不能通過。正常借出有測試，取消後是否釋出時段仍未定義。'}
  $('ask').onclick=()=>{
    const reset=$('pass').hidden
    $('status').textContent=reset?'待審查':'待補件'
    $('result').textContent=reset?'選一個動作，看看規則如何回應。':'補件範例：請寫明甲取消後，乙能否立刻預約同一時段，並附測試結果。'
    $('ask').textContent=reset?'要求補件':'重新試一次'
    $('pass').hidden=!reset
  }
 }else if(id==='desk'){
  const tasks=[['核對預約時段','設計','等回覆'],['整理操作說明','產品','進行中'],['確認試用名單','營運','等回覆']]
  mount(`${banner('工作台 / 範例任務','個人視角')}<h4>本週要處理的事</h4><div class="switch" id="views"></div><div id="tasks" aria-live="polite"></div>`)
  function view(i){
   $('tasks').innerHTML=tasks.filter(t=>!i||t[2]==='等回覆').map(t=>`<div class="task"><b>${i?t[1]:t[0]}</b><span>${i?t[0]:t[1]}</span><small>${t[2]}</small></div>`).join('')+`<p class="response">${i?'先問設計和營運，其他任務暫時收起來。':'看得到三筆進度，今天要找的人散在各列。'}</p>`
  }
  buttons('views',['全部任務','今天先追誰'],view);view(0)
 }else if(id==='quest'){
  mount(`${banner('藍圖城 / 學習實驗','示意情境')}<h4>答對 2 / 3 題，算有進步嗎？</h4><div class="switch" id="reward"></div><div id="xp" aria-live="polite"></div>`)
  function choose(i){
   $('xp').innerHTML=`<div class="row"><strong>${i?'已累積經驗':'未取得經驗'}</strong><small>${i?'完成一次作答':'未達門檻'}</small></div><div class="meter"><i style="width:${i?100:0}%"></i></div><p class="response">${i?'練習已記錄。下一次先補「無權限時，系統應該怎麼回應？」':'分數未達標，不累積經驗。試著切換到調整後的規則。'}</p>`
  }
  buttons('reward',['初版規則','調整後'],choose);choose(0)
 }else{
  const p=project(id)
  mount(`<h4>${esc(p.name)}</h4><p>${esc(p.tryIt||p.description)}</p>${link(p.url,p.cta||'開啟作品')}`)
 }
}
function feature(i){
 const f=features[i],p=project(f.project),a=note(f.reading)
 pressed('tabs',i)
 $('story').innerHTML=`<div class="label">${esc(p.name)}</div><h3>${esc(f.title)}</h3><p><strong>卡在哪：</strong>${esc(f.before)}</p><p><strong>我的取捨：</strong>${esc(f.after)}</p><p><strong>怎麼驗證：</strong>${esc(f.proof||p.tryIt||p.description)}</p><div class="cta">${link(p.url,p.cta||'開啟作品','primary')}${a?link(a.url,'讀原文'):''}</div><small>${esc(f.tip)}</small>`
 exercise(p.id)
}
buttons('tabs',features.map(f=>f.tab),feature);feature(0)
const groups=['全部',...new Set(projects.map(x=>x.category))]
const pageSize=6
let group=0,limit=pageSize
$('total').textContent=projects.length
let gallery=[],viewing=null
const hasCover=p=>/^covers\/[a-z0-9_-]+\.(jpg|webp|png)$/i.test(p.cover||'')
function thumbnail(p){
 if(!hasCover(p))return `<button class="art" data-info="${esc(p.id)}" aria-label="查看${esc(p.name)}的設計筆記">${fallbackArt}</button>`
 return `<button class="art shot" data-preview="${esc(p.id)}" aria-label="放大${esc(p.name)}的實際畫面">
  <img src="${esc(p.cover)}" width="800" height="450" alt="${esc(p.caption||p.name)}" loading="lazy" decoding="async">
  <svg class="zoom" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg></button>`
}
function library(reset=true){
 if(reset)limit=pageSize
 const terms=$('query').value.trim().toLowerCase().split(/\s+/)
 const list=projects.filter(p=>(!group||p.category===groups[group])&&terms.every(t=>[p.name,p.category,p.status,p.description,p.short,...(p.keywords||[])].join(' ').toLowerCase().includes(t)))
 gallery=list.filter(hasCover)
 $('matches').textContent=list.length+' 件作品'
 $('grid').innerHTML=list.slice(0,limit).map(p=>`<article class="card">${thumbnail(p)}<div class="copy"><small>${esc(p.status)}</small><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="row"><button data-info="${esc(p.id)}" aria-label="查看${esc(p.name)}的設計筆記">設計筆記 ＋</button>${link(p.url,'開啟作品')}</div></div></article>`).join('')||'<div class="empty">找不到符合的作品。<button class="textlink" id="reset">清除篩選</button></div>'
 if($('reset'))$('reset').onclick=()=>{$('query').value='';setGroup(0);$('query').focus()}
 $('more').hidden=limit>=list.length
 $('more').textContent='再看 '+Math.min(pageSize,Math.max(0,list.length-limit))+' 件作品　↓'
}
function setGroup(i){group=i;pressed('filters',i);library()}
buttons('filters',groups,setGroup);library()
$('query').oninput=()=>library()
$('more').onclick=()=>{const first=limit;limit+=pageSize;library(false);$('grid').children[first].querySelector('.copy button').focus({preventScroll:true});$('grid').children[first].scrollIntoView({block:'nearest'})}
let noteLimit=4
function writing(){
 $('notes').innerHTML=notes.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,noteLimit).map(n=>{
 const p=project(n.project)
 return `<article class="essay"><div><time datetime="${esc(n.date)}">${esc(n.date.replaceAll('-','.'))}</time><small>${esc(n.topic)}</small></div><div><h3>${link(n.url,n.title,'noteTitle')}</h3><p>${esc(n.summary)}</p></div>${p?`<button data-info="${esc(p.id)}">${esc(p.short||p.name)} →</button>`:''}</article>`
 }).join('')
 $('moreNotes').hidden=notes.length<=noteLimit
}
writing()
$('moreNotes').onclick=()=>{noteLimit+=4;writing()}
const dialog=$('detail')
let origin
function preview(p){
 if(!p||!hasCover(p))return
 if(location.hash.startsWith('#case/'))history.replaceState(null,'','#case/'+p.id)
 const index=gallery.findIndex(x=>p.id===x.id)
 const browse=index>=0&&gallery.length>1
 if(!dialog.open){origin=document.activeElement;dialog.showModal()}
 document.body.classList.add('lock')
 dialog.classList.add('wide')
 viewing=p
 $('dialogMode').textContent='作品畫面'+(browse?'　'+(index+1)+' / '+gallery.length:'')
 $('detailBody').innerHTML=`<div class="photo"><img src="${esc(p.cover)}" alt="${esc(p.caption||p.name)}" width="960" height="540"></div>
 <div class="row shotTitle"><h2 id="detailTitle">${esc(p.name)}</h2>${browse?'<div class="pager"><button id="before" aria-label="上一張作品畫面">←</button><button id="after" aria-label="下一張作品畫面">→</button></div>':''}</div>
 <p>${esc(p.caption)}</p><div class="cta">${link(p.url,p.cta||'開啟作品','primary')}<button class="secondary" data-info="${esc(p.id)}">設計筆記 ＋</button></div>`
 dialog.scrollTop=0
 $('close').focus({preventScroll:true})
 if(browse){
  $('before').onclick=()=>shift(-1)
  $('after').onclick=()=>shift(1)
 }
}
function shift(step){
 const i=gallery.indexOf(viewing)
 if(i<0||gallery.length<2)return
 preview(gallery[(i+step+gallery.length)%gallery.length])
 $(step>0?'after':'before').focus({preventScroll:true})
}
dialog.onkeydown=e=>{
 if(!viewing||!['ArrowLeft','ArrowRight'].includes(e.key)||e.metaKey||e.altKey)return
 e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-preview]')
 if(btn)preview(project(btn.dataset.preview))
})
function details(p){
 viewing=null
 dialog.classList.remove('wide')
 $('dialogMode').textContent='設計筆記'
 const n=note(p.reading),other=project(p.related)
 const row=(head,txt)=>txt?`<h3>${head}</h3><p>${esc(txt)}</p>`:''
 $('detailBody').innerHTML=`<small>${esc(p.category)} / ${esc(p.status)}</small><h2 id="detailTitle">${esc(p.name)}</h2>
 ${hasCover(p)?thumbnail(p):''}
 ${row('想解決的問題',p.description)}${row('我的取捨',p.decision)}${row('可以這樣試',p.tryIt)}${row('展示範圍',p.scope)}
 ${p.id==='quest'?'<details><summary>藍圖城的五堂練習</summary><ol><li>把需求拆成分析、規格與設計</li><li>從訪談原話整理出需求</li><li>畫出系統和角色的邊界</li><li>處理請假流程裡的例外</li><li>把主管審核寫成可驗收的規格</li></ol></details>':''}
 <div class="cta">${link(p.url,p.cta||'開啟作品','primary')}<button id="share" class="secondary">複製案例連結</button></div><div id="feedback" role="status"></div>
 ${n?`<div class="readNext"><small>延伸閱讀 · 方格子</small>${link(n.url,n.title)}</div>`:''}
 ${other?`<button class="related" data-info="${esc(other.id)}">相關作品　${esc(other.name)} →</button>`:''}`
 if(!dialog.open){origin=document.activeElement;dialog.showModal()}
 document.body.classList.add('lock');dialog.scrollTop=0;$('close').focus({preventScroll:true})
 $('share').onclick=async()=>{
  const url=new URL(location.href),out=$('feedback')
  url.hash='case/'+p.id
  try{await navigator.clipboard.writeText(url.href);out.textContent='已複製這件作品的連結'}catch{out.textContent=url.href}
 }
}
function dismiss(){if(dialog.open)dialog.close()}
$('close').onclick=dismiss
dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()}}
dialog.onclose=()=>{
 viewing=null;dialog.classList.remove('wide')
 document.body.classList.remove('lock')
 if(location.hash.startsWith('#case/'))history.replaceState(null,'',location.pathname+location.search+'#projects')
 if(origin&&origin!==document.body)origin.focus({preventScroll:true})
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-info]');if(b){const p=project(b.dataset.info);if(p){if(location.hash.startsWith('#case/'))history.replaceState(null,'','#case/'+p.id);details(p)}}})
function route(){
 const hash=location.hash
 if(hash.startsWith('#case/')){
  const p=project(hash.slice(6))
  if(p){if(!dialog.open)$('projects').scrollIntoView({behavior:'instant'});details(p);return}
 }
 dismiss()
 if(hash==='#quest'){const i=features.findIndex(x=>x.project==='quest');if(i>=0)feature(i);$('work').scrollIntoView()}
}
window.addEventListener('hashchange',route);route()
