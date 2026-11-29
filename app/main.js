// Larder Ledger — the router and the controls.
// Hash routes: #/ dashboard, #/transactions, #/budgets, #/bills, #/goals, #/reports.
// The household's figures live in data.js; changes the household makes are kept
// in this browser's local storage, so they survive a reload and stay private.
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { HOUSEHOLD, CATEGORIES, MONTHS, TRANSACTIONS, BILLS, GOALS, TREND } from './data.js';
import * as views from './views.js';

const STORE_KEY = 'larder-ledger-v1';
const app = document.getElementById('app');
const monthSlot = document.getElementById('month-slot');

// The household's own changes, on top of the data in data.js.
function loadChanges() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch {
    return {};
  }
}
function saveChanges(changes) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(changes));
  } catch {
    // Private mode or no storage: the site still works for this visit.
  }
}

let changes = loadChanges();
let monthId = MONTHS[0].id;
let filterCategory = '';
let filterText = '';

function month() {
  return MONTHS.find((m) => m.id === monthId) || MONTHS[0];
}

function monthTransactions() {
  const base = TRANSACTIONS.filter((t) => t.month === monthId);
  const added = (changes.added || []).filter((t) => t.month === monthId);
  const deleted = new Set(changes.deleted || []);
  return base.concat(added).filter((t) => !deleted.has(t.id)).sort((a, b) => (a.date < b.date ? 1 : -1));
}

function monthBills() {
  const paid = changes.bills || {};
  return BILLS.map((b) => ({ ...b, paid: b.id in paid ? paid[b.id] : b.paid }));
}

function monthGoals() {
  const extra = changes.goals || {};
  return GOALS.map((g) => ({ ...g, saved: g.saved + (extra[g.id] || 0) }));
}

function monthBudgets() {
  return { ...month().budgets, ...(changes.budgets || {}) };
}

function state() {
  const m = month();
  const budgets = monthBudgets();
  const txs = monthTransactions();
  const spentByCategory = {};
  let spentTotal = 0;
  let spendingTotal = 0;
  let incomeTotal = 0;
  for (const t of txs) {
    if (t.category === 'income') incomeTotal += t.amount;
    else {
      spentTotal += t.amount;
      if (t.category !== 'savings') spendingTotal += t.amount;
      spentByCategory[t.category] = (spentByCategory[t.category] || 0) + t.amount;
    }
  }
  const incomePlanned = m.income.reduce((a, i) => a + i.amount, 0);
  if (incomeTotal === 0) incomeTotal = incomePlanned;
  const largest = CATEGORIES.filter((c) => c.id !== 'savings')
    .map((c) => [c.name, spentByCategory[c.id] || 0])
    .sort((a, b) => b[1] - a[1])[0];
  return {
    household: HOUSEHOLD,
    month: { ...m, budgets },
    months: MONTHS,
    transactions: txs,
    spentByCategory,
    incomeTotal,
    spentTotal,
    spendingTotal,
    remaining: incomeTotal - spentTotal,
    recent: txs.filter((t) => t.category !== 'income').slice(0, 6),
    upcoming: monthBills().slice(0, 5),
    bills: monthBills(),
    goals: monthGoals(),
    trend: TREND,
    largestCategory: largest ? largest[0] : '—',
    filterCategory,
    filterText,
  };
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\/?/, '').split('/')[0] || '';
  const s = state();
  monthSlot.innerHTML = views.monthSwitcher(MONTHS, monthId);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + route || (route === '' && a.getAttribute('href') === '#/'));
  });
  if (route === '' || route === 'dashboard') {
    document.title = 'Larder Ledger — household budget';
    app.innerHTML = views.dashboard(s);
  } else if (route === 'transactions') {
    document.title = 'Transactions | Larder Ledger';
    const q = filterText.trim().toLowerCase();
    const filtered = s.transactions.filter((t) => {
      if (filterCategory && t.category !== filterCategory) return false;
      if (q && !t.description.toLowerCase().includes(q)) return false;
      return true;
    });
    app.innerHTML = views.transactionsPage({ ...s, transactions: filtered });
  } else if (route === 'budgets') {
    document.title = 'Budgets | Larder Ledger';
    app.innerHTML = views.budgetsPage(s);
  } else if (route === 'bills') {
    document.title = 'Bills | Larder Ledger';
    app.innerHTML = views.billsPage(s);
  } else if (route === 'goals') {
    document.title = 'Savings goals | Larder Ledger';
    app.innerHTML = views.goalsPage(s);
  } else if (route === 'reports') {
    document.title = 'Reports | Larder Ledger';
    app.innerHTML = views.reportsPage(s);
  } else {
    document.title = 'Not found | Larder Ledger';
    app.innerHTML = views.missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Every control on every page is handled here, by delegation.
document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.id === 'month-select') {
    monthId = el.value;
    render();
  } else if (el.id === 'tx-filter') {
    filterCategory = el.value;
    render();
  } else if (el.id === 'tx-search') {
    filterText = el.value;
    render();
  } else if (el.dataset.budget) {
    const value = Math.max(0, Number(el.value) || 0);
    changes.budgets = { ...(changes.budgets || {}), [el.dataset.budget]: value };
    saveChanges(changes);
    render();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'tx-search') {
    filterText = event.target.value;
    render();
    const box = document.getElementById('tx-search');
    if (box) {
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
});

document.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete]');
  if (del) {
    changes.deleted = [...(changes.deleted || []), del.dataset.delete];
    changes.added = (changes.added || []).filter((t) => t.id !== del.dataset.delete);
    saveChanges(changes);
    render();
    return;
  }
  const bill = event.target.closest('[data-bill]');
  if (bill) {
    const current = monthBills().find((b) => b.id === bill.dataset.bill);
    changes.bills = { ...(changes.bills || {}), [bill.dataset.bill]: !current.paid };
    saveChanges(changes);
    render();
  }
});

document.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'tx-form') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    const t = {
      id: 'u' + Date.now().toString(36),
      month: monthId,
      date: String(data.get('date') || '2026-11-29'),
      description: String(data.get('description') || '').trim() || 'Untitled',
      category: String(data.get('category') || 'misc'),
      amount,
    };
    changes.added = [...(changes.added || []), t];
    saveChanges(changes);
    render();
  } else if (form.classList.contains('goal-form')) {
    const amount = Number(new FormData(form).get('amount'));
    if (!amount || amount <= 0) return;
    const id = form.dataset.goal;
    changes.goals = { ...(changes.goals || {}), [id]: (changes.goals || {})[id] + amount || amount };
    saveChanges(changes);
    render();
  }
});

window.addEventListener('hashchange', render);
render();
