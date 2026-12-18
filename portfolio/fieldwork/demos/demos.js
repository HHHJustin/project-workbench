const storageKey = 'justin-fieldwork-demo-v1';
const sampleRequests = [
  {
    id: 'REQ-101', title: '共用設備借用改成線上申請', group: '行政組',
    source: '行政組想把紙本借用表改成線上流程。借用人希望能查看剩餘設備，歸還時由管理員確認。跨據點能不能借用仍待確認。',
    suggestion: '屬於新流程需求。可先交平台組評估，再向行政組確認跨據點限制與逾期處理。', team: '平台組',
  },
  {
    id: 'REQ-102', title: '教育訓練改用數位簽到', group: '人才發展組',
    source: '希望減少手動整理紙本簽到紀錄。培訓有線上和實體兩種，現有身分驗證方式尚未提供。',
    suggestion: '先釐清登入方式與簽到資料由誰維護，再評估兩種課程是否沿用同一流程。', team: '營運系統組',
  },
  {
    id: 'REQ-103', title: '月報新增部門欄位', group: '營運規劃組',
    source: '希望月報在匯出時保留部門欄位，以便對帳。現有資料來源已含部門代碼，報表仍需確認以人員現部門或事件當下部門為準。',
    suggestion: '可交資料組評估欄位轉換，先確認部門歸屬的時間基準。', team: '資料組',
  },
];
const sampleProjects = [
  { id: 'PRJ-201', title: '知識庫權限盤點', team: '平台組', progress: '規格確認', signal: 'risk',
    detail: '部門主管對外部協作者的讀取範圍仍有不同意見。下一步確認權限邊界及解除授權方式。' },
  { id: 'PRJ-202', title: '服務台月報整理', team: '資料組', progress: '測試中', signal: 'watch',
    detail: '兩種分類規則仍有少量差異。先用同一批匿名資料比對，將差異列入驗收。' },
  { id: 'PRJ-203', title: '會議室預約通知', team: '營運系統組', progress: '已完成', signal: 'normal',
    detail: '預約與取消情境已驗收，操作說明已交接。' },
];
const signalLabels = { normal: '正常', watch: '需關注', risk: '需要介入', pending: '待評估' };
const views = {
  tracking: ['案件追蹤', '查案件目前在哪一階段、由哪一組負責。'],
  management: ['主管呈報', '優先顯示需要介入或關注的案件，點案件名稱查看卡關原因。'],
  meeting: ['會議燈號', '選一筆案件，按討論結果更新燈號。'],
};

const byId = id => document.getElementById(id);
function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    return { reviews: saved?.reviews ?? {}, signals: saved?.signals ?? {} };
  } catch {
    return { reviews: {}, signals: {} };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function startIntake() {
  let request = sampleRequests[0];
  const form = byId('intake-form');
  const outcome = byId('outcome');
  const team = byId('team');
  const notes = byId('review-note');
  const feedback = byId('intake-feedback');

  function updateOutcome() {
    const routed = outcome.value === 'route';
    byId('team-field').hidden = !routed;
    team.disabled = !routed;
    notes.required = !routed;
    byId('note-label').textContent=routed?'審核備註（選填）':'請補充的資訊（必填）';
    form.querySelector('[type=submit]').textContent=routed?'確認分流至 PMO →':'確認退回補件';
    notes.placeholder=routed?'記下承接小組還需要確認的事':'請寫下缺少的資訊，或帶入建議追問';
  }

  function render() {
    const { reviews } = readState();
    byId('pending').textContent = sampleRequests.filter(r=>!reviews[r.id]).length+' 待審核';
    const inbox = byId('inbox');
    inbox.replaceChildren();
    for (const item of sampleRequests) {
      const button = document.createElement('button');
      const status = document.createElement('small');
      const reviewed = reviews[item.id]?.outcome;
      status.textContent = item.id + ' · ' + (reviewed === 'route' ? '已分流' : reviewed === 'clarify' ? '待補件' : '待審核');
      button.type = 'button';
      button.textContent = item.title;
      button.setAttribute('aria-pressed', String(item.id === request.id));
      button.append(status);
      button.addEventListener('click', () => {
        request = item;
        feedback.textContent = '';
        render();
        byId('request-title').focus();
      });
      inbox.append(button);
    }
    const review = reviews[request.id];
    byId('request-title').textContent = request.title;
    byId('request-title').tabIndex = -1;
    byId('request-meta').textContent = request.id + ' · ' + request.group;
    byId('request-source').textContent = request.source;
    byId('request-suggestion').textContent = request.suggestion;
    outcome.value = review?.outcome ?? 'route';
    team.value = review?.team ?? request.team;
    notes.value = review?.note ?? '';
    byId('handoff').href='pmo.html#'+request.id;
    byId('handoff').hidden = review?.outcome !== 'route';
    updateOutcome();
  }

  const questions = {
    'REQ-101':'可以跨據點借用及歸還嗎？超過歸還期限時，要通知誰？',
    'REQ-102':'實體與線上課程分別怎麼驗證身分？簽到資料由誰維護？',
    'REQ-103':'月報應記錄事件當下的部門，還是匯出時所屬的部門？'
  };
  byId('example').onclick=()=>{
    const q=questions[request.id];
    if(!notes.value.includes(q)){
      const next=[notes.value.trim(),q].filter(Boolean).join('\n');
      if(next.length>notes.maxLength){feedback.textContent='備註空間不足，請先縮短文字。';return}
      notes.value=next;
    }
    notes.focus();
  };
  outcome.addEventListener('change', updateOutcome);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const state = readState();
    const note = notes.value.trim();
    if (outcome.value === 'clarify' && !note) {
      feedback.textContent = '請填寫至少一個需要向需求方確認的問題。';
      notes.focus();
      return;
    }
    state.reviews[request.id] = { outcome: outcome.value, team: team.value, note };
    if (!saveState(state)) {
      feedback.textContent = '目前瀏覽器無法保存結果。請允許網站儲存後再試一次。';
      return;
    }
    render();
    feedback.textContent = outcome.value === 'route'
      ? '已分流給' + team.value + '。可在 PMO 儀表板查看。'
      : '已標記待補件，承接前要先確認備註中的問題。';
  });
  render();
}

function startPmo() {
  let view = 'tracking';
  let selected = location.hash.slice(1);
  const search = byId('project-search');
  const filterTeam = byId('project-team');
  const rows = byId('project-rows');
  const signalForm = byId('signal-form');
  const feedback = byId('pmo-feedback');

  function projects() {
    const { reviews, signals } = readState();
    const routed = sampleRequests.filter(item => reviews[item.id]?.outcome === 'route').map(item => ({
      ...item, team: reviews[item.id].team, progress: '待排程', signal: 'pending',
      detail: reviews[item.id].note || '由需求 Intake 分流。承接小組需確認範圍與排程。',
    }));
    return [...sampleProjects, ...routed].map(item => ({ ...item, signal: signals[item.id] ?? item.signal }));
  }

  function update() {
    const keyword = search.value.trim().toLowerCase();
    const rank = { risk: 0, watch: 1, pending: 2, normal: 3 };
    const visible = projects().filter(item => (!filterTeam.value || item.team === filterTeam.value)
      && (item.id + ' ' + item.title + ' ' + item.team).toLowerCase().includes(keyword));
    if (view !== 'tracking') visible.sort((left, right) => rank[left.signal] - rank[right.signal]);
    const current = visible.find(item => item.id === selected) ?? visible[0];
    selected = current?.id ?? '';
    byId('pmo-view').textContent = views[view][0];
    byId('pmo-hint').textContent = views[view][1];
    byId('metric-all').textContent = visible.length;
    byId('metric-risk').textContent = visible.filter(item => item.signal === 'risk').length;
    byId('metric-done').textContent = visible.filter(item => item.progress === '已完成').length;
    byId('project-empty').hidden = visible.length > 0;
    rows.replaceChildren();
    for (const item of visible) {
      const row = rows.insertRow();
      const link = document.createElement('button');
      link.type = 'button';
      const code=document.createElement('small');
      code.textContent=item.id;
      link.append(code,document.createTextNode(' '+item.title));
      link.setAttribute('aria-pressed', String(item.id === selected));
      link.addEventListener('click', () => {
        selected = item.id;
        feedback.textContent = '';
        update();
        byId('project-title').focus();
      });
      row.insertCell().append(link);
      row.insertCell().textContent = item.team;
      row.insertCell().textContent = item.progress;
      const signal = row.insertCell();
      signal.className = 'signal';
      signal.dataset.tone = item.signal;
      const pill=document.createElement('span');
      pill.textContent=signalLabels[item.signal];
      signal.append(pill);
    }
    byId('meeting').hidden=view==='meeting'||!current;
    byId('project-title').textContent = current?.title ?? '案件明細';
    byId('project-title').tabIndex = -1;
    byId('project-detail').textContent = current?.detail ?? '請調整搜尋條件。';
    signalForm.hidden = view !== 'meeting' || !current;
    if(current && view==='management'){
      byId('project-title').textContent=signalLabels[current.signal]+' · '+current.title;
    }
    if (current) byId('signal').value = current.signal;
  }

  byId('meeting').onclick=()=>{
    byId('pmo-switch').querySelector('[data-view=meeting]').click();
    byId('signal').focus();
  };
  const buttons = byId('pmo-switch').querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      view = button.dataset.view;
      if(view==='management')selected='';
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      feedback.textContent = '';
      update();
    });
  }
  search.addEventListener('input', update);
  filterTeam.addEventListener('change', update);
  window.addEventListener('storage', event => { if (event.key === storageKey) update(); });
  signalForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!selected) return;
    const state = readState();
    state.signals[selected] = byId('signal').value;
    if (!saveState(state)) {
      feedback.textContent = '目前瀏覽器無法保存燈號。';
      return;
    }
    feedback.textContent = '已更新會議燈號。';
    update();
  });
  update();
}

const start = { intake: startIntake, pmo: startPmo };
start[document.body.dataset.demo]?.();
