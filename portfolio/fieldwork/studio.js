'use strict'
const artwork={
 "review": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#d4ece4\"/><g fill=\"none\" stroke=\"#116458\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><g transform=\"rotate(-8 280 110)\"><rect x=\"188\" y=\"35\" width=\"182\" height=\"165\" rx=\"12\" fill=\"#116458\"/><rect x=\"177\" y=\"25\" width=\"182\" height=\"165\" rx=\"12\" fill=\"white\"/><rect x=\"200\" y=\"46\" width=\"65\" height=\"9\" rx=\"8\" fill=\"#116458\"/><rect x=\"201\" y=\"76\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#d4ece4\"/><rect x=\"232\" y=\"80\" width=\"92\" height=\"8\" rx=\"8\" fill=\"#116458\"/><path d=\"M204 84l5 5 8 -10\" stroke=\"#116458\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"201\" y=\"111\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#f99b55\"/><rect x=\"232\" y=\"115\" width=\"84\" height=\"8\" rx=\"8\" fill=\"#116458\"/><path d=\"M204 119l5 5 8 -10\" stroke=\"white\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"201\" y=\"146\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#d4ece4\"/><rect x=\"232\" y=\"150\" width=\"76\" height=\"8\" rx=\"8\" fill=\"#116458\"/><path d=\"M204 154l5 5 8 -10\" stroke=\"#116458\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"362\" cy=\"136\" r=\"39\" fill=\"#116458\"/><path d=\"M344 135l13 13 24 -26\" stroke=\"white\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
 "verify": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#dce5ff\"/><g fill=\"none\" stroke=\"#2e4aca\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><g transform=\"rotate(-4 280 110)\"><rect x=\"125\" y=\"40\" width=\"306\" height=\"150\" rx=\"13\" fill=\"#2e4aca\"/><circle cx=\"146\" cy=\"59\" r=\"4\" fill=\"#dce5ff\"/><circle cx=\"160\" cy=\"59\" r=\"4\" fill=\"#b4ed77\"/><circle cx=\"174\" cy=\"59\" r=\"4\" fill=\"#dce5ff\"/><text x=\"148\" y=\"104\" font-family=\"monospace\" font-size=\"20\" font-weight=\"bold\" fill=\"white\">> run test_02</text><text x=\"148\" y=\"143\" font-family=\"monospace\" font-size=\"23\" font-weight=\"bold\" fill=\"#b4ed77\">✓ PASS</text><rect x=\"250\" y=\"126\" width=\"10\" height=\"21\" rx=\"0\" fill=\"#b4ed77\"/></g><rect x=\"357\" y=\"118\" width=\"89\" height=\"45\" rx=\"10\" fill=\"white\"/><text x=\"375\" y=\"148\" font-family=\"monospace\" font-size=\"17\" font-weight=\"bold\" fill=\"#2e4aca\">3 / 3</text></svg>",
 "night": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#1e2946\"/><g fill=\"none\" stroke=\"#7167d9\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><circle cx=\"385\" cy=\"61\" r=\"35\" fill=\"#ffba79\"/><circle cx=\"373\" cy=\"50\" r=\"31\" fill=\"#1e2946\"/><g transform=\"rotate(-5 280 110)\"><rect x=\"138\" y=\"50\" width=\"195\" height=\"58\" rx=\"18\" fill=\"white\"/><circle cx=\"163\" cy=\"78\" r=\"10\" fill=\"#7167d9\"/><rect x=\"185\" y=\"68\" width=\"120\" height=\"7\" rx=\"8\" fill=\"#7167d9\"/><rect x=\"185\" y=\"84\" width=\"70\" height=\"6\" rx=\"8\" fill=\"#1e2946\"/><rect x=\"241\" y=\"119\" width=\"177\" height=\"57\" rx=\"18\" fill=\"#7167d9\"/><text x=\"262\" y=\"155\" font-family=\"monospace\" font-size=\"21\" font-weight=\"bold\" fill=\"white\">23:47  ...</text><circle cx=\"420\" cy=\"119\" r=\"14\" fill=\"#fa796b\"/><text x=\"415\" y=\"125\" font-family=\"monospace\" font-size=\"18\" font-weight=\"bold\" fill=\"white\">!</text></g></svg>",
 "quest": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#ffedc1\"/><g fill=\"none\" stroke=\"#ad5620\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><path d=\"M112 157H199V115H287V72H413\" stroke=\"#ad5620\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"112\" cy=\"157\" r=\"17\" fill=\"#ad5620\"/><circle cx=\"112\" cy=\"157\" r=\"10\" fill=\"white\"/><circle cx=\"199\" cy=\"115\" r=\"17\" fill=\"#ad5620\"/><circle cx=\"199\" cy=\"115\" r=\"10\" fill=\"white\"/><circle cx=\"287\" cy=\"72\" r=\"17\" fill=\"#ad5620\"/><circle cx=\"287\" cy=\"72\" r=\"10\" fill=\"white\"/><circle cx=\"413\" cy=\"72\" r=\"17\" fill=\"#ad5620\"/><circle cx=\"413\" cy=\"72\" r=\"10\" fill=\"#6fbda0\"/><path d=\"M413 53V16\" stroke=\"#ad5620\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path fill=\"#ad5620\" d=\"M413 14l44 12 -44 13Z\"/><text x=\"244\" y=\"155\" font-family=\"monospace\" font-size=\"18\" font-weight=\"bold\" fill=\"#ad5620\">LEVEL 05</text></svg>",
 "intake": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#f6ddd8\"/><g fill=\"none\" stroke=\"#a43c36\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><g transform=\"rotate(-6 280 110)\"><rect x=\"114\" y=\"73\" width=\"140\" height=\"84\" rx=\"8\" fill=\"white\"/><path d=\"M120 82l64 46 64 -46\" stroke=\"#a43c36\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M253 114H320l-11 -11M320 114l-11 11\" stroke=\"#a43c36\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"339\" y=\"29\" width=\"91\" height=\"46\" rx=\"8\" fill=\"#f5b547\"/><rect x=\"339\" y=\"91\" width=\"91\" height=\"46\" rx=\"8\" fill=\"#a43c36\"/><rect x=\"339\" y=\"153\" width=\"91\" height=\"46\" rx=\"8\" fill=\"white\"/><path d=\"M361 113l11 11 29 -24\" stroke=\"white\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
 "pmo": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#d3e8f4\"/><g fill=\"none\" stroke=\"#1f558a\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><rect x=\"132\" y=\"30\" width=\"296\" height=\"162\" rx=\"14\" fill=\"white\"/><rect x=\"150\" y=\"52\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#1f558a\"/><rect x=\"160\" y=\"128\" width=\"21\" height=\"42\" rx=\"5\" fill=\"#1f558a\"/><rect x=\"196\" y=\"93\" width=\"21\" height=\"77\" rx=\"5\" fill=\"#1f558a\"/><rect x=\"232\" y=\"112\" width=\"21\" height=\"58\" rx=\"5\" fill=\"#1f558a\"/><rect x=\"268\" y=\"76\" width=\"21\" height=\"94\" rx=\"5\" fill=\"#1f558a\"/><rect x=\"304\" y=\"105\" width=\"21\" height=\"65\" rx=\"5\" fill=\"#1f558a\"/><rect x=\"340\" y=\"60\" width=\"21\" height=\"110\" rx=\"5\" fill=\"#58af94\"/><rect x=\"376\" y=\"83\" width=\"21\" height=\"87\" rx=\"5\" fill=\"#1f558a\"/></svg>",
 "desk": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#e2dff6\"/><g fill=\"none\" stroke=\"#614da3\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><g transform=\"rotate(3 280 110)\"><rect x=\"125\" y=\"38\" width=\"304\" height=\"151\" rx=\"14\" fill=\"#614da3\"/><rect x=\"143\" y=\"62\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#e2dff6\"/><rect x=\"143\" y=\"86\" width=\"74\" height=\"28\" rx=\"8\" fill=\"white\"/><rect x=\"143\" y=\"124\" width=\"74\" height=\"44\" rx=\"8\" fill=\"white\"/><rect x=\"237\" y=\"62\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#e2dff6\"/><rect x=\"237\" y=\"86\" width=\"74\" height=\"28\" rx=\"8\" fill=\"#f2b77b\"/><rect x=\"237\" y=\"124\" width=\"74\" height=\"23\" rx=\"8\" fill=\"white\"/><rect x=\"331\" y=\"62\" width=\"74\" height=\"9\" rx=\"8\" fill=\"#e2dff6\"/><rect x=\"331\" y=\"86\" width=\"74\" height=\"28\" rx=\"8\" fill=\"white\"/><rect x=\"331\" y=\"124\" width=\"74\" height=\"44\" rx=\"8\" fill=\"#f2b77b\"/></g></svg>",
 "split": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"222\" rx=\"0\" fill=\"#d7efdd\"/><g fill=\"none\" stroke=\"#127551\" stroke-opacity=\".18\"><circle cx=\"280\" cy=\"111\" r=\"159\"/><circle cx=\"280\" cy=\"111\" r=\"193\"/><path d=\"M40 111h480M280 0v222\" stroke-dasharray=\"3 6\"/></g><g transform=\"rotate(-6 280 110)\"><rect x=\"161\" y=\"31\" width=\"212\" height=\"157\" rx=\"12\" fill=\"white\"/><text x=\"182\" y=\"79\" font-family=\"monospace\" font-size=\"34\" font-weight=\"bold\" fill=\"#127551\">$ 1,200</text><path d=\"M184 99H350\" stroke=\"#d7efdd\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"204\" cy=\"137\" r=\"23\" fill=\"#d7efdd\"/><text x=\"190\" y=\"143\" font-family=\"monospace\" font-size=\"15\" font-weight=\"bold\" fill=\"#127551\">400</text><circle cx=\"261\" cy=\"137\" r=\"23\" fill=\"#ffd478\"/><text x=\"247\" y=\"143\" font-family=\"monospace\" font-size=\"15\" font-weight=\"bold\" fill=\"#127551\">400</text><circle cx=\"318\" cy=\"137\" r=\"23\" fill=\"#d7efdd\"/><text x=\"304\" y=\"143\" font-family=\"monospace\" font-size=\"15\" font-weight=\"bold\" fill=\"#127551\">400</text></g><circle cx=\"383\" cy=\"91\" r=\"37\" fill=\"#127551\"/><text x=\"363\" y=\"102\" font-family=\"monospace\" font-size=\"54\" font-weight=\"bold\" fill=\"white\">÷</text></svg>",
 "adventure": "<svg viewBox=\"0 0 560 222\" aria-hidden=\"true\"><rect width=\"560\" height=\"222\" fill=\"#dcedf8\"/><circle cx=\"332\" cy=\"90\" r=\"64\" fill=\"#ffbc50\"/><path d=\"M0 216L182 51L342 222H0ZM170 222L332 96L470 222ZM278 222L442 66L560 197V222\" fill=\"#408883\"/><path d=\"M0 188L90 102L223 222L345 163L470 222L560 148V222H0Z\" fill=\"#244069\"/><path d=\"M181 51V8l44 12-44 14\" fill=\"#2553dc\" stroke=\"#18335b\" stroke-width=\"3\"/><path d=\"M137 92L182 51L221 92L193 82L179 96L166 84Z\" fill=\"white\"/></svg>"
}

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
 $('story').innerHTML=`<div class="label">${esc(p.name)}</div><h3>${esc(f.title)}</h3><p>${esc(f.before)}</p><p>${esc(f.after)}</p><div class="cta">${link(p.url,p.cta||'開啟作品','primary')}${a?link(a.url,'讀原文'):''}</div><small>${esc(f.tip)}</small>`
 exercise(p.id)
}
buttons('tabs',features.map(f=>f.tab),feature);feature(0)
const groups=['全部',...new Set(projects.map(x=>x.category))]
const pageSize=6
let group=0,limit=pageSize
$('total').textContent=projects.length
function library(reset=true){
 if(reset)limit=pageSize
 const terms=$('query').value.trim().toLowerCase().split(/\s+/)
 const list=projects.filter(p=>(!group||p.category===groups[group])&&terms.every(t=>[p.name,p.category,p.status,p.description,p.short,...(p.keywords||[])].join(' ').toLowerCase().includes(t)))
 $('matches').textContent=list.length+' 件作品'
 $('grid').innerHTML=list.slice(0,limit).map(p=>`<article class="card"><button class="art" data-info="${esc(p.id)}" aria-label="查看${esc(p.name)}的設計筆記" tabindex="-1">${Object.hasOwn(artwork,p.id)?artwork[p.id]:artwork.desk}</button><div class="copy"><small>${esc(p.status)}</small><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="row"><button data-info="${esc(p.id)}" aria-label="查看${esc(p.name)}的設計筆記">設計筆記 ＋</button>${link(p.url,'開啟作品')}</div></div></article>`).join('')||'<div class="empty">找不到符合的作品。<button class="textlink" id="reset">清除篩選</button></div>'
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
function details(p){
 const n=note(p.reading),other=project(p.related)
 const row=(head,txt)=>txt?`<h3>${head}</h3><p>${esc(txt)}</p>`:''
 $('detailBody').innerHTML=`<small>${esc(p.category)} / ${esc(p.status)}</small><h2 id="detailTitle">${esc(p.name)}</h2>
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
