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
  ['留下工程能重現的證據','將重複操作交給固定步驟。這裡用模擬結果呈現畫面、資料和限制。'],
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
let phase = 0;
let approved = false;
let ran = false;
let reportApproved = false;
let fixed = false;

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
  el.addEventListener('click',handler);
  return el;
}

function outcome(item) {
  return fixed && item.id === 'FR-02'
    ? {...item, state:'通過', evidence:'第二次預約被拒絕，測試資料仍只保留 R-101。', owner:'保留證據'}
    : item;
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
    for (const [,value] of columns) add(row,'td',value(item));
  }
}

function evidence() {
  for (const raw of [...clauses,observation]) {
    const item = outcome(raw);
    const block = add(content,'details','');
    add(block,'summary',item.id + '｜' + item.title + '・' + item.state);
    add(block,'p','來源：' + item.source);
    add(block,'p','預期：' + item.expect);
    add(block,'p','示意證據：' + item.evidence);
  }
}

function report() {
  const stats = add(content,'dl','');
  stats.className = 'verify-stats';
  const items = clauses.map(outcome);
  const scored = items.filter(item => ['通過','不符','無法判定'].includes(item.state));
  const counts = [
    ['有操作證據','2 / 5 條'],
    ['通過／納入判定',items.filter(item => item.state === '通過').length + ' / ' + scored.length + ' 條'],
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
    : '給工程的差異草稿｜FR-02\n重現：先預約同一會議室的 10:00–11:00，再送出相同時段。\n預期：拒絕第二筆，保留原預約。\n實際：第二筆成功並新增 R-102。\n證據：兩次送出畫面與示意預約紀錄。');
  draft.className = 'verify-output';
  add(content,'p','選用產出：將已通過流程的操作步驟與截圖整理為手冊，由 PM 補上使用者情境。');
  if (fixed) add(content,'p','FR-02 重跑證據：' + item.evidence);
}

function move(index, focus = true) {
  phase = index;
  render();
  if (focus) title.focus();
}

function render() {
  [title.textContent,intro.textContent] = phases[phase];
  nav.forEach((item,i) => item.setAttribute('aria-pressed',String(i === phase)));
  content.replaceChildren();
  actions.replaceChildren();
  status.textContent = '';
  board.textContent = fixed ? '修正後重跑 · 通過 2／3 條' : ran ? '首次執行 · 通過 1／3 條' : '待執行';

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
    if (ran) evidence();
    button(ran ? '下一步：查看判定' : '執行示意檢查',() => {
      if (ran) move(3);
      else {
        ran = true;
        render();
        actions.firstElementChild.focus();
        status.textContent = '本輪示意證據已產生。可展開每一條查看。';
      }
    },true);
  } else if (!ran) {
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
    if (fixed) report();
    else add(content,'p','示意修正：加入時段衝突檢核，仍使用原來的 FR-02 與測試資料重跑。');
    button(fixed ? '重新試玩' : '套用示意修正並重跑',() => {
      if (fixed) {
        approved = ran = reportApproved = fixed = false;
        move(0);
      } else {
        fixed = true;
        render();
        actions.firstElementChild.focus();
        status.textContent = '重跑完成。FR-02 從不符變成通過，FR-01 仍通過。';
      }
    },true);
  }
}

nav.forEach(item=>item.addEventListener('click',()=>move(Number(item.dataset.checkStep))));
render();
