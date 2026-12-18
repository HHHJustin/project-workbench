const clauses = [
  {id:'FR-01', title:'預約成功後應可查到紀錄', source:'規格・預約成立', method:'畫面＋資料', expect:'完成預約後，清單與預約紀錄都顯示 R-101。', evidence:'預約清單顯示 R-101，測試資料也有同一筆。', state:'通過', owner:'保留證據'},
  {id:'FR-02', title:'同一會議室的時段不得重複預約', source:'規則表・時段限制', method:'畫面＋資料', expect:'R-101 已占用 10:00–11:00，同一會議室再送出相同時段時應拒絕，並保留原預約。', evidence:'示意畫面顯示第二次預約成功，測試資料多出 R-102。', state:'不符', owner:'工程修正'},
  {id:'FR-03', title:'「提前取消」的界線未寫清楚', source:'會議紀錄・取消規則', method:'規格核對', expect:'確認提前多久可以取消，並定義剛好達到門檻時的行為。', evidence:'規格只有「可提前取消」，沒有時間條件。', state:'無法判定', owner:'PM 補寫規格'},
  {id:'FR-04', title:'跨據點是否共用預約規則', source:'需求待確認清單', method:'確認後安排', expect:'由業務權責人確認適用範圍。', evidence:'條文仍在待確認清單。', state:'未定案', owner:'回到需求確認'},
  {id:'FR-05', title:'通知是否真的送達', source:'規格・通知', method:'整合驗證', expect:'預約成立後，測試收件人收到通知。', evidence:'本輪沒有通知服務的測試帳號或模擬服務。', state:'測不到', owner:'先補測試環境'},
];
const observation = {id:'OBS-01', title:'畫面另外顯示部門代碼', source:'測試觀察', method:'畫面', expect:'規格沒有要求顯示部門代碼。', evidence:'清單多出「部門」欄位。', state:'規格外', owner:'PM 確認範圍'};
const phases = [
  ['把模糊描述變成可以驗的條文','先核對規格、規則表和已確認的需求，寫出前提、動作、預期。人先確認驗哪幾條。'],
  ['每條需求都要選得到證據的方法','流程和訊息看畫面，實際儲存用測試資料核對。外部串接缺少測試環境時，先記下缺口。'],
  ['留下工程能重現的證據','在預約原型送出一筆已被占用的時段，對照畫面回應和實際新增的資料。'],
  ['把通過、不符與資訊缺口分開','規格不清楚和環境沒準備好，都要在報告中有自己的位置。'],
  ['看差異該由誰處理','有證據的程式差異給工程，規格歧義回給 PM，未定案回到需求權責人。'],
  ['先確認報告，再把草稿交出去','差異要附條文、證據與預期。另記驗證涵蓋，避免把沒有執行的項目當成通過。'],
  ['修完後重跑同一批條文','比較前後結果，確認原來的差異消失，其他已通過的行為仍然一致。'],
];
const title = document.querySelector('#verify-title');
const intro = document.querySelector('#verify-intro');
const content = document.querySelector('#verify-content');
const actions = document.querySelector('#verify-actions');
const status = document.querySelector('#verify-status');
const board = document.querySelector('#board-result');
const nav = [...document.querySelectorAll('[data-check-step]')];
const play = document.querySelector('#verify-play');
const previous = document.querySelector('#verify-prev');
const next = document.querySelector('#verify-next');
const scenes = document.querySelector('#verify-scenes');
const role = document.querySelector('#verify-role');
const roleDescriptions = [
  'PM · 確認條文與範圍',
  '驗收設計 · 為每條需求選擇取證方法',
  '測試腳本 · 操作測試版並留存結果',
  '驗收規則 · 比對預期與實際',
  'PM／工程 · 分流差異',
  'PM · 核對報告後才交給工程',
  '工程／測試 · 修正與回歸確認',
];
let phase = 0;
let approved = false;
let firstRun = null;
let run = null;
let reportApproved = false;
let fixed = false;
let timer = null;
const seedBooking = {id:'R-101', room:'松林會議室', slot:'10:00–11:00', team:'產品小組'};
const duplicateRequest = {...seedBooking,id:'R-102',team:'活動小組'};

function runBookingCheck(checkConflicts) {
  const records = [{...seedBooking}];
  const conflict = records.some(({room,slot}) => room === duplicateRequest.room && slot === duplicateRequest.slot);
  const blocked = checkConflicts && conflict;
  if (!blocked) records.push({...duplicateRequest});
  return {records, blocked, message:blocked ? '無法預約：這個時段已被占用。' : '預約成功，預約編號 R-102。'};
}

function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

function button(text, handler, primary = false) {
  const el = add(actions,'button',text);
  el.type = 'button';
  if (primary) el.className = 'primary';
  el.addEventListener('click',event => {
    if (event.isTrusted) pausePlayback();
    handler();
  });
  return el;
}

function outcome(item) {
  if (item.id !== 'FR-02' || !run) return item;
  const saved = run.records.some(({id}) => id === duplicateRequest.id);
  const passed = run.blocked && !saved && run.records.some(({id}) => id === seedBooking.id);
  return {...item,
    state: passed ? '通過' : '不符',
    owner: passed ? '保留證據' : '工程修正',
    evidence: run.message + ' 預約清單：' + run.records.map(({id})=>id).join('、') + '。'
  };
}

function bookingScreen(result, heading, before = false) {
  const shell = add(content,'section','');
  shell.className = 'booking-demo';
  const bar = add(shell,'div','');
  bar.className = 'booking-bar';
  add(bar,'strong',heading);
  add(bar,'small',before ? '修正前的留存紀錄' : '瀏覽器內測試環境');
  const panel = add(shell,'div','');
  panel.className = 'booking-main';
  add(panel,'p','送出內容｜松林會議室 · 10:00–11:00 · 活動小組');
  if (result) {
    const signal = add(panel,'p',result.message);
    signal.className = 'booking-state';
    signal.dataset.result = result.blocked ? 'blocked' : 'allowed';
  }
  add(panel,'strong','目前預約清單');
  const records = add(panel,'ul','');
  for (const item of result?.records ?? [seedBooking]) {
    add(records,'li',item.id + ' · ' + item.room + ' · ' + item.slot + ' · ' + item.team);
  }
}

function acceptanceCounts() {
  const items = clauses.map(outcome);
  return {
    passed: items.filter(item => item.state === '通過').length,
    included: items.filter(item => ['通過','不符','無法判定'].includes(item.state)).length,
  };
}

function table(items, columns) {
  const wrap = add(content,'div','');
  wrap.className = 'table-scroll';
  const table = add(wrap,'table','');
  const head = add(add(table,'thead',''),'tr','');
  for (const [label] of columns) add(head,'th',label).scope = 'col';
  const body = add(table,'tbody','');
  for (const item of items) {
    const row = add(body,'tr','');
    for (const [label,value] of columns) {
      const cell=add(row,'td','');cell.dataset.label=label;
      if(label==='判定'){
        const tag=add(cell,'span',value(item));tag.className='verdict';
        tag.dataset.tone=({'通過':'done','不符':'bad','無法判定':'late','未定案':'idle','測不到':'wait'})[item.state]||'idle';
      } else cell.textContent=value(item);
    }
  }
}

function evidence() {
  for (const raw of [...clauses,observation]) {
    const item = outcome(raw);
    const block = add(content,'details','');
    add(block,'summary',item.id + '｜' + item.title + '・' + item.state);
    add(block,'p','來源：' + item.source);
    add(block,'p','預期：' + item.expect);
    add(block,'p','證據或缺口：' + item.evidence);
  }
}

function report() {
  const stats = add(content,'dl','');
  stats.className = 'verify-stats';
  const {passed,included} = acceptanceCounts();
  const counts = [
    ['有操作證據','2 / 5 條'],
    ['通過／納入判定',passed + ' / ' + included + ' 條'],
    ['另外列出','未定案 1・測不到 1'],
  ];
  for (const [key,value] of counts) {
    const card = add(stats,'div','');
    add(card,'dt',key);
    add(card,'dd',value);
  }
  const item = outcome(clauses[1]);
  const draft = add(content,'p',fixed
    ? '重跑紀錄｜FR-02 已通過。FR-01 仍通過，規格與環境待補的項目另列。'
    : '給工程的差異草稿｜FR-02\n重現：先預約同一會議室的 10:00–11:00，再送出相同時段。\n預期：拒絕第二筆，保留原預約。\n實際：' + item.evidence + '\n證據：瀏覽器測試回應與預約清單。');
  draft.className = 'verify-output';
  add(content,'p','選用產出：將已通過流程的操作步驟與截圖整理為手冊，由 PM 補上使用者情境。');
  if (fixed) add(content,'p','FR-02 重跑證據：' + item.evidence);
}

function move(index, focus = true) {
  phase = index;
  render();
  if(focus && timer===null){
    title.focus({preventScroll:true});
    document.getElementById('sandbox').scrollIntoView({block:'start'});
  }
}

function render() {
  [title.textContent,intro.textContent] = phases[phase];
  nav.forEach((item,i) => item.setAttribute('aria-pressed',String(i === phase)));
  nav.forEach((item,i)=>item.dataset.done=i<phase&&((i===0&&approved)||(i===1&&approved)||(i>=2&&i<5&&!!run)||(i===5&&reportApproved))?'yes':'no');
  const strip=nav[phase].parentElement;
  if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=nav[phase].offsetLeft-10;
  content.replaceChildren();
  actions.replaceChildren();
  status.textContent = '';
  const {passed,included} = acceptanceCounts();
  board.textContent = run ? (fixed ? '修正後重跑' : '首次驗收') + ' · 通過 ' + passed + '／' + included + ' 條' : '待執行';
  role.textContent = roleDescriptions[phase];
  role.style.setProperty('--passed',(phase+1)/phases.length*100+'%');
  previous.disabled = phase === 0;
  next.disabled = phase === phases.length - 1;
  scenes.textContent = '第 ' + (phase + 1) + ' 步／共 ' + phases.length + ' 步';

  if (phase === 0) {
    table(clauses,[['條文',x=>x.id + ' ' + x.title],['來源',x=>x.source],['預期',x=>x.expect]]);
    button(approved ? '下一步：選擇方法' : '確認本輪驗收範圍',() => {
      approved = true;
      move(1);
    },true);
  } else if (phase === 1) {
    table(clauses,[['需求',x=>x.id + ' ' + x.title],['驗證方法',x=>x.method]]);
    button('下一步：執行並留證',()=>move(2),true);
  } else if (!approved) {
    status.textContent = '請先確認本輪條文範圍。';
    button('回到條文',()=>move(0),true);
  } else if (phase === 2) {
    bookingScreen(run,'會議室預約 · 測試版');
    if (run) evidence();
    button(run ? '下一步：查看判定' : '送出第二筆預約',() => {
      if (run) {
        move(3);
        return;
      }
      firstRun = run = runBookingCheck(false);
      render();
      if (timer === null) actions.firstElementChild.focus();
      status.textContent = '操作完成。預約畫面和資料清單可作為本輪證據。';
    },true);
  } else if (!run) {
    status.textContent = '先執行示意檢查，才有結果可以核對。';
    button('前往執行',()=>move(2),true);
  } else if (phase === 3 || phase === 4) {
    table([...clauses,observation].map(outcome), phase === 3
      ? [['條文',x=>x.id + ' ' + x.title],['判定',x=>x.state],['證據或缺口',x=>x.evidence]]
      : [['條文',x=>x.id + ' ' + x.title],['判定',x=>x.state],['下一個負責動作',x=>x.owner]]);
    button(phase === 3 ? '下一步：看歸因' : '下一步：核對報告',()=>move(phase+1),true);
  } else if (phase === 5) {
    report();
    button(reportApproved ? '前往重跑' : '人工確認報告',() => {
      reportApproved = true;
      move(6);
    },true);
  } else {
    if (!reportApproved) {
      status.textContent = '請先人工確認報告。';
      button('回到報告',()=>move(5),true);
      return;
    }
    bookingScreen(firstRun,'修正前',true);
    if (fixed) {
      bookingScreen(run,'修正後 · 同一筆輸入');
      report();
    } else {
      add(content,'p','套用時段衝突檢核後，會在相同測試資料上重新送出這筆預約。');
    }
    button(fixed ? '重新試玩' : '套用示意修正並重跑',() => {
      if (fixed) {
        resetRun();
      } else {
        fixed = true;
        run = runBookingCheck(true);
        render();
        if (timer === null) actions.firstElementChild.focus();
        status.textContent = '重跑完成。FR-02 從不符變成通過，FR-01 仍通過。';
      }
    },true);
  }
}

function resetRun() {
  approved = reportApproved = fixed = false;
  firstRun = run = null;
  move(0);
}

function pausePlayback() {
  if (timer === null) return;
  clearInterval(timer);
  timer = null;
  play.textContent = '繼續播放';
}

function manualMove(index) {
  pausePlayback();
  move(index);
}

play.addEventListener('click',() => {
  if (timer !== null) {
    pausePlayback();
    return;
  }
  if (fixed) resetRun();
  document.getElementById('sandbox').scrollIntoView({block:'start'});
  play.textContent = '暫停播放';
  timer = setInterval(() => {
    actions.firstElementChild?.click();
    if (fixed) {
      pausePlayback();
      play.textContent = '重播範例';
    }
  },4700);
});
previous.addEventListener('click',()=>manualMove(phase - 1));
next.addEventListener('click',()=>{
  pausePlayback();
  if(!approved||(phase>=2&&!run)||(phase>=5&&!reportApproved)){
    if(!approved&&phase>0){move(0);return}
    if(!run&&phase>2){move(2);return}
    status.textContent='請先完成本步驟下方的確認或操作。';
    actions.firstElementChild?.focus();
    return;
  }
  move(phase+1);
});
document.querySelector('#board-open').addEventListener('click',()=>manualMove(0));
nav.forEach(item=>item.addEventListener('click',()=>manualMove(Number(item.dataset.checkStep))));
render();
