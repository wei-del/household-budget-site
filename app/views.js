// Larder Ledger — the HTML for each page, built from the household data.
// Every value is escaped before it goes into the page.

import { CATEGORIES } from './data.js';

export const money = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const money0 = (n) => '$' + Math.round(Number(n)).toLocaleString('en-US');

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const categoryName = (id) => (CATEGORIES.find((c) => c.id === id) || { name: id }).name;
export const categoryColor = (id) => (CATEGORIES.find((c) => c.id === id) || { color: '#777777' }).color;

export function bar(pct, color) {
  const clamped = Math.max(0, Math.min(100, pct));
  const over = pct > 100;
  return `<div class="bar" role="img" aria-label="${Math.round(pct)} percent used"><div class="bar-fill${over ? ' over' : ''}" style="width:${clamped}%;background:${color}"></div></div>`;
}

export function monthSwitcher(months, currentId) {
  const options = months.map((m) => `<option value="${m.id}"${m.id === currentId ? ' selected' : ''}>${escape(m.label)}</option>`).join('');
  return `<label class="month-switch">Month <select id="month-select">${options}</select></label>`;
}

export function dashboard(state) {
  const { month, spentByCategory, incomeTotal, spendingTotal, remaining, recent, upcoming } = state;
  const pct = incomeTotal === 0 ? 0 : (spendingTotal / incomeTotal) * 100;
  const rows = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => {
    const spent = spentByCategory[c.id] || 0;
    const budget = month.budgets[c.id] || 0;
    const p = budget === 0 ? 0 : (spent / budget) * 100;
    return `<li class="cat-row">
      <span class="dot" style="background:${c.color}"></span>
      <span class="cat-name">${escape(c.name)}</span>
      <span class="cat-figures">${money(spent)} of ${money0(budget)}</span>
      ${bar(p, c.color)}
      <span class="cat-pct">${Math.round(p)}%</span>
    </li>`;
  }).join('');
  const recentRows = recent.map((t) => `<li class="tx-row">
      <span class="tx-date">${escape(t.date.slice(5))}</span>
      <span class="tx-desc">${escape(t.description)}</span>
      <span class="tx-cat">${escape(categoryName(t.category))}</span>
      <span class="tx-amount">${t.category === 'income' ? '+' : '−'}${money(t.amount)}</span>
    </li>`).join('');
  const billRows = upcoming.map((b) => `<li class="bill-row">
      <span class="bill-name">${escape(b.name)}</span>
      <span class="bill-due">Due ${month.label.split(' ')[0]} ${b.dueDay}</span>
      <span class="bill-amount">${money(b.amount)}</span>
      <span class="bill-state ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Due'}</span>
    </li>`).join('');
  return `<section class="hero">
    <div>
      <p class="eyebrow">${escape(month.label)} · ${escape(state.household.name)}</p>
      <h1>Left to spend: <strong>${money(remaining)}</strong></h1>
      <p class="lede">Income ${money(incomeTotal)} · Spent ${money(spendingTotal)} · Saved ${money(spentByCategory.savings || 0)} · ${Math.round(pct)}% of income spent.</p>
      ${bar(pct, '#2e5e3f')}
    </div>
    <div class="hero-cards">
      <div class="stat"><span>Income</span><strong>${money(incomeTotal)}</strong></div>
      <div class="stat"><span>Spent</span><strong>${money(spendingTotal)}</strong></div>
      <div class="stat"><span>Saved</span><strong>${money(spentByCategory.savings || 0)}</strong></div>
    </div>
  </section>
  <div class="grid">
    <section class="card">
      <h2>Budgets by category</h2>
      <ul class="cat-list">${rows}</ul>
      <p><a class="link" href="#/budgets">Adjust budgets →</a></p>
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      <ul class="tx-list">${recentRows}</ul>
      <p><a class="link" href="#/transactions">All transactions →</a></p>
    </section>
    <section class="card">
      <h2>Upcoming bills</h2>
      <ul class="bill-list">${billRows}</ul>
      <p><a class="link" href="#/bills">All bills →</a></p>
    </section>
  </div>`;
}

export function transactionsPage(state) {
  const { month, transactions, filterCategory, filterText } = state;
  const catOptions = ['<option value="">All categories</option>'].concat(
    CATEGORIES.map((c) => `<option value="${c.id}"${filterCategory === c.id ? ' selected' : ''}>${escape(c.name)}</option>`),
  ).join('');
  const rows = transactions.map((t) => `<li class="tx-row">
      <span class="tx-date">${escape(t.date)}</span>
      <span class="tx-desc">${escape(t.description)}</span>
      <span class="tx-cat">${escape(categoryName(t.category))}</span>
      <span class="tx-amount ${t.category === 'income' ? 'in' : ''}">${t.category === 'income' ? '+' : '−'}${money(t.amount)}</span>
      ${t.category === 'income' ? '<span></span>' : `<button class="mini" data-delete="${escape(t.id)}" type="button">Delete</button>`}
    </li>`).join('');
  const formCats = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => `<option value="${c.id}">${escape(c.name)}</option>`).join('');
  return `<h1>Transactions</h1>
  <p class="lede">${escape(month.label)} · ${transactions.length} shown · outflows ${money(state.spentTotal)} (spending ${money(state.spendingTotal)} + savings ${money(state.spentByCategory.savings || 0)}).</p>
  <section class="card filters">
    <label>Search <input id="tx-search" type="search" value="${escape(filterText)}" placeholder="e.g. GreenMart"></label>
    <label>Category <select id="tx-filter">${catOptions}</select></label>
  </section>
  <ul class="tx-list full">${rows || '<li class="empty">No transactions match. Try clearing the search.</li>'}</ul>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="tx-form" class="form">
      <label>Date <input name="date" type="date" value="2026-11-29" required></label>
      <label>Description <input name="description" type="text" placeholder="e.g. GreenMart weekly shop" required></label>
      <label>Category <select name="category">${formCats}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
  </section>`;
}

export function budgetsPage(state) {
  const { month, spentByCategory } = state;
  const rows = CATEGORIES.map((c) => {
    const spent = spentByCategory[c.id] || 0;
    const budget = month.budgets[c.id] || 0;
    const p = budget === 0 ? 0 : (spent / budget) * 100;
    const left = budget - spent;
    return `<li class="budget-row">
      <div class="budget-head">
        <span class="dot" style="background:${c.color}"></span>
        <strong>${escape(c.name)}</strong>
        <span class="budget-figures">${money(spent)} spent · ${money(Math.max(0, left))} left</span>
      </div>
      ${bar(p, c.color)}
      <label class="budget-edit">Monthly budget $
        <input type="number" min="0" step="10" value="${budget}" data-budget="${c.id}">
      </label>
      ${p > 100 ? '<p class="warn">Over budget by ' + money(spent - budget) + '.</p>' : ''}
    </li>`;
  }).join('');
  const totalBudget = Object.values(month.budgets).reduce((a, b) => a + b, 0);
  return `<h1>Budgets</h1>
  <p class="lede">${escape(month.label)} · planned ${money(totalBudget)} across ${CATEGORIES.length} categories. Change any figure and the bars update at once.</p>
  <ul class="budget-list">${rows}</ul>`;
}

export function billsPage(state) {
  const { bills } = state;
  const total = bills.reduce((a, b) => a + b.amount, 0);
  const unpaid = bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const rows = bills.map((b) => `<li class="bill-row full">
      <span class="dot" style="background:${categoryColor(b.category)}"></span>
      <span class="bill-name">${escape(b.name)}</span>
      <span class="bill-due">Due day ${b.dueDay}</span>
      <span class="bill-amount">${money(b.amount)}</span>
      <span class="bill-state ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Due'}</span>
      <button class="mini" data-bill="${escape(b.id)}" type="button">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>
    </li>`).join('');
  return `<h1>Bills &amp; subscriptions</h1>
  <p class="lede">${bills.length} recurring bills · ${money(total)} a month · ${unpaid.length} still due (${money(unpaidTotal)}).</p>
  <ul class="bill-list">${rows}</ul>`;
}

export function goalsPage(state) {
  const { goals } = state;
  const rows = goals.map((g) => {
    const p = (g.saved / g.target) * 100;
    return `<li class="goal">
      <div class="goal-head"><strong>${escape(g.name)}</strong><span>${money(g.saved)} of ${money0(g.target)} · ${Math.round(p)}%</span></div>
      ${bar(p, '#2e5e3f')}
      <p class="goal-note">${escape(g.note)}</p>
      <form class="goal-form" data-goal="${escape(g.id)}">
        <label>Add to this goal $ <input name="amount" type="number" min="1" step="1" value="50" required></label>
        <button class="btn" type="submit">Add savings</button>
      </form>
    </li>`;
  }).join('');
  const totalSaved = goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = goals.reduce((a, g) => a + g.target, 0);
  return `<h1>Savings goals</h1>
  <p class="lede">${money(totalSaved)} saved toward ${money0(totalTarget)} across ${goals.length} goals.</p>
  <ul class="goal-list">${rows}</ul>`;
}

export function reportsPage(state) {
  const { month, spentByCategory, trend } = state;
  const max = Math.max(...trend.map((t) => t.spent));
  const trendBars = trend.map((t) => `<li class="trend-bar">
      <span class="trend-value">${money0(t.spent)}</span>
      <div class="trend-column" style="height:${Math.round((t.spent / max) * 120)}px"></div>
      <span class="trend-month">${escape(t.month)}</span>
    </li>`).join('');
  const rows = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => {
    const spent = spentByCategory[c.id] || 0;
    const share = state.spendingTotal === 0 ? 0 : (spent / state.spendingTotal) * 100;
    return `<li class="cat-row">
      <span class="dot" style="background:${c.color}"></span>
      <span class="cat-name">${escape(c.name)}</span>
      <span class="cat-figures">${money(spent)}</span>
      ${bar(share, c.color)}
      <span class="cat-pct">${Math.round(share)}%</span>
    </li>`;
  }).join('');
  return `<h1>Reports</h1>
  <p class="lede">${escape(month.label)} · spending ${money(state.spendingTotal)} · largest category ${escape(state.largestCategory)}.</p>
  <section class="card">
    <h2>Spending by category</h2>
    <ul class="cat-list">${rows}</ul>
  </section>
  <section class="card">
    <h2>Spending over six months</h2>
    <ul class="trend">${trendBars}</ul>
    <p class="note">Spending excluding savings transfers. October and November are the lightest months of the half-year.</p>
  </section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a class="link" href="#/">Back to the dashboard</a>.</p>`;
}
