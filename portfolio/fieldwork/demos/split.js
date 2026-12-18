const members = ['小安', '阿哲', '小宇'];
const expenses = [
  { day: '12/01', name: '月初晚餐', amount: 900, payer: 0, included: [0, 1, 2] },
  { day: '12/12', name: '活動交通', amount: 600, payer: 1, included: [1, 2] },
  { day: '12/22', name: '聚會採買', amount: 450, payer: 2, included: [0, 1, 2] },
  { day: '12/28', name: '停車費', amount: 300, payer: 2, included: [0, 1, 2] },
];

function monthTotals(entries) {
  const paid = members.map(() => 0);
  const shares = members.map(() => 0);
  const balances = members.map(() => 0);
  for (const item of entries) {
    paid[item.payer] += item.amount;
    if (!item.closed) balances[item.payer] += item.amount;
    const share = Math.floor(item.amount / item.included.length);
    const remainder = item.amount % item.included.length;
    item.included.forEach((member, i) => {
      const amount = share + Number(i < remainder);
      shares[member] += amount;
      if (!item.closed) balances[member] -= amount;
    });
  }
  const senders = balances.map((amount, i) => ({amount: -amount, i})).filter(entry => entry.amount > 0);
  const receivers = balances.map((amount, i) => ({amount, i})).filter(entry => entry.amount > 0);
  const transfers = [];
  let receiverIndex = 0;
  for (const sender of senders) {
    while (sender.amount > 0) {
      const receiver = receivers[receiverIndex];
      const amount = Math.min(sender.amount, receiver.amount);
      transfers.push({from: members[sender.i], to: members[receiver.i], amount});
      sender.amount -= amount;
      receiver.amount -= amount;
      if (receiver.amount === 0) receiverIndex++;
    }
  }
  return {paid, shares, balances, transfers, total: paid.reduce((sum, amount) => sum + amount, 0)};
}

const log = document.querySelector('#chat-log');
const actions = document.querySelector('#chat-actions');
const steps = [...document.querySelectorAll('#month-steps li')];
const money = value => value.toLocaleString('zh-TW') + ' 元';
const bot = '分帳小幫手';
let ledger = [];
let quoteSize = null;

function date(label) {
  const row = document.createElement('p');
  row.className = 'chat-date';
  row.textContent = label;
  log.append(row);
}

function say(sender, text) {
  const row = document.createElement('div');
  row.dataset.sender=sender===bot?'bot':sender;
  row.className = 'message' + (sender === members[0] ? ' mine' : '');
  const name = document.createElement('small');
  name.textContent = sender;
  const bubble = document.createElement('p');
  bubble.className = 'bubble';
  bubble.textContent = text;
  row.append(name, bubble);
  log.append(row);
}

function ready(stage, options) {
  document.getElementById('amount').textContent='NT$ '+monthTotals(ledger).total.toLocaleString('zh-TW');
  document.getElementById('entries').textContent=ledger.length;
  document.getElementById('balance').textContent=ledger.length===0?'尚未記帳':ledger.every(row=>row.closed)?'已結清':quoteSize!==null&&quoteSize!==ledger.length?'待重算':'未結清';
  document.getElementById('chapter').textContent='0'+(stage+1)+' / 05　'+steps[stage].querySelector('strong').textContent;
  const keepFocus = actions.contains(document.activeElement);
  for (const [index, step] of steps.entries()) {
    if (index === stage) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  }
  actions.replaceChildren();
  for (const [label, handler] of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', handler);
    actions.append(button);
  }
  if (keepFocus) actions.firstElementChild?.focus({preventScroll: true});
  log.scrollTop = log.scrollHeight;
}

function start() {
  ledger = [];
  quoteSize = null;
  log.replaceChildren();
  date('12/01 · 月初');
  say(members[0], '這個月聚餐和共同支出都記在這裡，月底一起結清。');
  ready(0, [['三位成員加入', join],['直接體驗月底補登',()=>{
    log.replaceChildren();ledger=expenses.slice(0,3).map(item=>({...item,closed:false}));
    say(bot,'已帶入月初晚餐、活動交通及聚會採買三筆範例。');
    firstQuote();
  }]]);
}

function join() {
  for (const member of members) {
    say(member, '/加入');
    say(bot, member + ' 已加入分帳名單。');
  }
  ready(0, [['記第一筆晚餐', () => recordExpense(0)]]);
}

function recordExpense(index) {
  const item = expenses[index];
  const payer = members[item.payer];
  if (index === 1 || index === 2) date(item.day);
  if (index === 3) date('12/31 · 補登 12/28');
  say(payer, '/記帳');
  say(bot, '請輸入項目與金額，再指定付款人和分攤成員。');
  say(payer, item.name + ' ' + money(item.amount) + '，我先付。' +
    (item.included.length === members.length ? '全員平均。' : '阿哲和小宇平均分攤。') +
    (index === 3 ? '日期改為 12/28。' : ''));
  say(bot, '確認記帳？\n' + item.day + '｜' + item.name + '｜' + money(item.amount) +
    '\n付款：' + payer + '\n分攤：' + item.included.map(i => members[i]).join('、') +
    '，各 ' + money(item.amount / item.included.length));
  const stage = index === 0 ? 0 : index === 3 ? 3 : 1;
  ready(stage, [['確認記帳', () => {
    say(payer, '確認記帳');
    ledger.push({...item, closed: false});
    say(bot, '已記帳。' + item.name + '已列入 12 月明細。');
    const next = [
      [1, '前往 12/12', () => recordExpense(1)],
      [1, '前往 12/22', () => recordExpense(2)],
      [2, '前往月底查帳', firstQuote],
      [3, '用原查帳結果結清', confirmStale],
    ][index];
    ready(next[0], [[next[1], next[2]]]);
  }]]);
}

function showQuote() {
  say(members[0], '/查帳 2026/12');
  quoteSize = ledger.length;
  const {paid, shares, balances, transfers, total} = monthTotals(ledger);
  const people = members.map((name, index) => {
    const balance = balances[index];
    const debt = balance > 0 ? '應收 ' + money(balance) : balance < 0 ? '應付 ' + money(-balance) : '未結清餘額 0 元';
    return name + '｜實付 ' + money(paid[index]) + '・分攤 ' + money(shares[index]) + '・' + debt;
  });
  const suggestions = transfers.map(item => item.from + ' → ' + item.to + ' ' + money(item.amount));
  say(bot, ['12/01–12/31 月結', '共 ' + ledger.length + ' 筆，合計 ' + money(total), '',
    ...people, '', ...(suggestions.length ? ['建議轉帳', ...suggestions] : ['目前沒有未結清金額。'])].join('\n'));
}

function firstQuote() {
  date('12/31 · 首次查帳');
  showQuote();
  ready(2, [['補記 12/28 停車費', () => recordExpense(3)], ['看本月明細', () => showDetails(2, [['補記 12/28 停車費', () => recordExpense(3)]])]]);
}

function confirmStale() {
  say(members[0], '確認結清');
  if (quoteSize !== ledger.length) say(bot, '這個區間的帳目已變更。請重新查帳，確認最新轉帳金額後再結清。');
  ready(3, [['重新查 12 月帳', () => {
    showQuote();
    ready(4, [['模擬完成實際轉帳', transfer]]);
  }]]);
}

function transfer() {
  const {transfers} = monthTotals(ledger);
  for (const item of transfers) say(item.from, '已轉給' + item.to + ' ' + money(item.amount) + '。');
  say(bot, '請群組成員核對實際轉帳，再確認登記結清。');
  ready(4, [['確認結清', closeMonth]]);
}

function closeMonth() {
  say(members[0], '確認結清');
  ledger = ledger.map(item => ({...item, closed: true}));
  say(bot, '已將 12 月這 4 筆帳目標記為已結清。月報仍會保留實付與分攤紀錄。');
  ready(4, [['重查已結清的 12 月', () => {
    showQuote();
    ready(4, [['查看已結清明細', () => showDetails(4, [['從月初重玩', start]])], ['從月初重玩', start]]);
  }]]);
}

function showDetails(stage, next) {
  say(members[0], '/明細 2026/12');
  say(bot, ledger.map(item => item.day + '｜' + item.name + '｜' + money(item.amount) + '｜' +
    (item.closed ? '已結清' : '待結清')).join('\n'));
  ready(stage, next);
}

document.querySelector('#reset').addEventListener('click', start);
start();
