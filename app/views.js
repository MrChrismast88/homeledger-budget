// HomeLedger views: hash router + one render function per page.
// Every control on every page works: forms add data, toggles flip state,
// filters narrow the list, and changes persist in localStorage (see data.js).

const app = document.getElementById('app');
const monthSelect = document.getElementById('monthSelect');
monthSelect.value = state.month;

let txFilter = { cat: 'all', q: '' };

monthSelect.addEventListener('change', function () {
  state.month = monthSelect.value;
  saveState();
  render();
});

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  return ['budget', 'transactions', 'bills', 'goals'].indexOf(hash) !== -1 ? hash : '';
}

function monthLabel() { return MONTHS[state.month].label; }

function render() {
  const route = currentRoute();
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-route') === route);
  });
  if (route === 'budget') renderBudget();
  else if (route === 'transactions') renderTransactions();
  else if (route === 'bills') renderBills();
  else if (route === 'goals') renderGoals();
  else renderDashboard();
  window.__shotState = { route: route || 'dashboard' };
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);

// ---- shared bits ----------------------------------------------------------
function statCards() {
  const m = state.month;
  const income = incomeFor(m);
  const spent = totalSpent(m);
  const left = income - spent;
  const budgetTotal = Object.values(BUDGETS[m]).reduce(function (a, b) { return a + b; }, 0);
  const txCount = transactionsFor(m).filter(function (t) { return t.cat !== 'income'; }).length;
  return '<div class="stat-grid">' +
    '<div class="stat"><div class="stat-label">Income</div><div class="stat-value">' + money0(income) + '</div><div class="stat-note">' + monthLabel() + '</div></div>' +
    '<div class="stat"><div class="stat-label">Spent</div><div class="stat-value">' + money0(spent) + '</div><div class="stat-note">' + txCount + ' spending transactions</div></div>' +
    '<div class="stat"><div class="stat-label">Left over</div><div class="stat-value ' + (left >= 0 ? 'good' : 'warn') + '">' + money0(left) + '</div><div class="stat-note">income minus spending</div></div>' +
    '<div class="stat"><div class="stat-label">Budget total</div><div class="stat-value">' + money0(budgetTotal) + '</div><div class="stat-note">' + Math.round((spent / budgetTotal) * 100) + '% of budget used</div></div>' +
    '</div>';
}

function budgetRows(month) {
  const spent = spendingFor(month);
  const limits = BUDGETS[month];
  return CATEGORIES.map(function (c) {
    const used = spent[c.id], limit = limits[c.id];
    const pct = Math.min(100, Math.round((used / limit) * 100));
    const diff = limit - used;
    const cls = used > limit ? 'over' : pct >= 85 ? 'near' : '';
    const diffText = used > limit
      ? '<span class="over">' + money(Math.abs(diff)) + ' over budget</span>'
      : '<span class="under">' + money(diff) + ' left</span>';
    return '<div class="budget-row">' +
      '<div class="budget-head"><span><span class="cat-dot" style="background:' + c.color + '"></span>' + c.name + '</span>' +
      '<span class="spent">' + money(used) + ' <span style="color:var(--muted);font-weight:400">/ ' + money(limit) + '</span></span></div>' +
      '<div class="progress"><span class="' + cls + '" style="width:' + pct + '%"></span></div>' +
      '<div class="budget-meta"><span>' + pct + '% used</span>' + diffText + '</div>' +
      '</div>';
  }).join('');
}

// ---- Dashboard ------------------------------------------------------------
function renderDashboard() {
  const m = state.month;
  const spent = spendingFor(m);
  const total = totalSpent(m);
  const bills = billsWithState();
  const unpaid = bills.filter(function (b) { return !b.paid; });
  const unpaidSum = unpaid.reduce(function (a, b) { return a + b.amount; }, 0);
  const nextBill = unpaid.slice().sort(function (a, b) { return a.due < b.due ? -1 : 1; })[0];
  const goals = goalsWithState();
  const topCat = CATEGORIES.map(function (c) { return { c: c, v: spent[c.id] }; })
    .sort(function (a, b) { return b.v - a.v; })[0];

  app.innerHTML =
    '<h1>Dashboard — ' + monthLabel() + '</h1>' +
    '<p class="page-intro">Mara and Jon&rsquo;s household budget at a glance: what came in, what went out, what is still due, and how the savings goals are tracking.</p>' +
    statCards() +
    '<div class="grid-2">' +
    '<section class="card"><h2>Income vs spending — last 6 months</h2>' +
    '<div class="chart-wrap">' + barChartSVG(SIX_MONTHS) + '</div>' +
    '<p class="legend"><span><span class="cat-dot" style="background:#1d5240"></span>Income</span><span><span class="cat-dot" style="background:#d97706"></span>Spending</span></p>' +
    '<p>Spending has stayed below income every month since June. November is on track: ' + money0(total) + ' spent against ' + money0(incomeFor(m)) + ' earned.</p></section>' +
    '<section class="card"><h2>Where the money went</h2>' +
    '<div class="donut-side"><div class="chart-wrap">' + donutSVG(spent, total) + '</div>' +
    '<ul class="donut-legend">' + CATEGORIES.map(function (c) {
      return '<li><span><span class="cat-dot" style="background:' + c.color + '"></span>' + c.name + '</span><strong>' + money(spent[c.id]) + '</strong></li>';
    }).join('') + '</ul></div>' +
    '<p>Biggest category: <strong>' + topCat.c.name + '</strong> at ' + money(topCat.v) + ' — mostly the rent, paid on the 1st.</p></section>' +
    '</div>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>Coming up</h2>' +
    (nextBill
      ? '<p>Next bill: <strong>' + esc(nextBill.name) + '</strong> — ' + money(nextBill.amount) + ' due ' + nextBill.due + '.</p>'
      : '<p>All December bills are marked paid. Nice work.</p>') +
    '<p>' + unpaid.length + ' of ' + bills.length + ' December bills still unpaid, totalling ' + money(unpaidSum) + '.</p>' +
    '<p><a href="#/bills">Review bills &amp; recurring &rarr;</a></p></section>' +
    '<section class="card"><h2>Savings goals</h2>' +
    goals.map(function (g) {
      const pct = Math.round((g.saved / g.target) * 100);
      return '<p><strong>' + esc(g.name) + '</strong> — ' + money(g.saved) + ' of ' + money(g.target) + ' (' + pct + '%)</p>' +
        '<div class="progress"><span style="width:' + pct + '%"></span></div>';
    }).join('') +
    '<p><a href="#/goals">Add funds to a goal &rarr;</a></p></section>' +
    '</div>' +
    '<section class="card"><h2>Your changes</h2>' +
    '<p>Transactions you add, bills you mark paid and funds you add to goals are saved in this browser, on top of the household&rsquo;s records. <button class="ghost small" id="resetLedger">Reset my changes</button></p></section>';
  const resetBtn = document.getElementById('resetLedger');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state = { added: {}, deleted: [], billsPaid: {}, goalExtra: {}, month: state.month };
      saveState();
      render();
    });
  }
}

// ---- Budget ---------------------------------------------------------------
function renderBudget() {
  const m = state.month;
  app.innerHTML =
    '<h1>Budget — ' + monthLabel() + '</h1>' +
    '<p class="page-intro">Limits the household set for each category, against what actually went out. Bars turn amber past 85% and red when a category goes over.</p>' +
    '<section class="card">' + budgetRows(m) + '</section>' +
    '<section class="card"><h2>How the limits are set</h2>' +
    '<p>Fixed costs (rent, insurance) are budgeted at the exact bill. Groceries and dining are set from the last three months&rsquo; average, rounded down a little so the household has to notice. Whatever is left after every category is swept to savings on the last day of the month.</p>' +
    '<p>November so far: ' + money(totalSpent(m)) + ' spent of a ' + money(Object.values(BUDGETS[m]).reduce(function (a, b) { return a + b; }, 0)) + ' budget.</p></section>';
}

// ---- Transactions ---------------------------------------------------------
function renderTransactions() {
  const m = state.month;
  let list = transactionsFor(m).filter(function (t) { return t.cat !== 'income'; });
  if (txFilter.cat !== 'all') list = list.filter(function (t) { return t.cat === txFilter.cat; });
  if (txFilter.q) {
    const q = txFilter.q.toLowerCase();
    list = list.filter(function (t) { return t.desc.toLowerCase().indexOf(q) !== -1; });
  }
  const shownTotal = list.reduce(function (a, t) { return a + t.amount; }, 0);

  app.innerHTML =
    '<h1>Transactions — ' + monthLabel() + '</h1>' +
    '<p class="page-intro">Every dollar out, newest first. Add a purchase, filter by category, search by name, or remove a row that was entered by mistake.</p>' +
    '<section class="card"><h2>Add a transaction</h2>' +
    '<form class="add-tx" id="addTxForm">' +
    '<div><label for="txDate">Date</label><input id="txDate" type="date" value="2026-11-27" required></div>' +
    '<div><label for="txDesc">What was it?</label><input id="txDesc" type="text" placeholder="e.g. Green Mart weekly shop" required></div>' +
    '<div><label for="txCat">Category</label><select id="txCat">' + CATEGORIES.map(function (c) { return '<option value="' + c.id + '">' + c.name + '</option>'; }).join('') + '</select></div>' +
    '<div><label for="txAmount">Amount ($)</label><input id="txAmount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>' +
    '<button type="submit">Add</button>' +
    '</form></section>' +
    '<section class="card"><h2>All spending</h2>' +
    '<div class="toolbar">' +
    '<select id="catFilter" aria-label="Filter by category"><option value="all">All categories</option>' +
    CATEGORIES.map(function (c) { return '<option value="' + c.id + '"' + (txFilter.cat === c.id ? ' selected' : '') + '>' + c.name + '</option>'; }).join('') +
    '</select>' +
    '<input type="search" id="txSearch" placeholder="Search transactions…" value="' + esc(txFilter.q) + '" aria-label="Search transactions">' +
    '<span id="txCount">' + list.length + ' shown · ' + money(shownTotal) + '</span>' +
    '</div>' +
    (list.length === 0
      ? '<p class="empty">No transactions match. Try clearing the search or choosing another category.</p>'
      : '<table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="money">Amount</th><th></th></tr></thead><tbody>' +
      list.map(function (t) {
        const c = categoryById(t.cat);
        return '<tr><td>' + t.date + '</td><td>' + esc(t.desc) + '</td>' +
          '<td><span class="cat-dot" style="background:' + c.color + '"></span>' + c.name + '</td>' +
          '<td class="money">' + money(t.amount) + '</td>' +
          '<td><button class="danger small" data-del="' + t.id + '">Delete</button></td></tr>';
      }).join('') + '</tbody></table>') +
    '</section>';

  document.getElementById('addTxForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const desc = document.getElementById('txDesc').value.trim();
    const amount = parseFloat(document.getElementById('txAmount').value);
    const date = document.getElementById('txDate').value || '2026-11-27';
    const cat = document.getElementById('txCat').value;
    if (!desc || !(amount > 0)) return;
    const id = 'u' + Date.now().toString(36);
    if (!state.added[m]) state.added[m] = [];
    state.added[m].push({ id: id, date: date, desc: desc, cat: cat, amount: Math.round(amount * 100) / 100 });
    saveState();
    render();
  });
  document.getElementById('catFilter').addEventListener('change', function (e) {
    txFilter.cat = e.target.value;
    render();
  });
  document.getElementById('txSearch').addEventListener('input', function (e) {
    txFilter.q = e.target.value;
    render();
  });
  app.querySelectorAll('[data-del]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-del');
      if (state.deleted.indexOf(id) === -1) state.deleted.push(id);
      Object.keys(state.added).forEach(function (mm) {
        state.added[mm] = state.added[mm].filter(function (t) { return t.id !== id; });
      });
      saveState();
      render();
    });
  });
}

// ---- Bills ----------------------------------------------------------------
function renderBills() {
  const bills = billsWithState();
  const unpaid = bills.filter(function (b) { return !b.paid; });
  const unpaidSum = unpaid.reduce(function (a, b) { return a + b.amount; }, 0);
  const paidSum = bills.filter(function (b) { return b.paid; }).reduce(function (a, b) { return a + b.amount; }, 0);

  app.innerHTML =
    '<h1>Bills &amp; recurring — December 2026</h1>' +
    '<p class="page-intro">Everything the household owes in the next cycle, with due dates. Mark a bill paid when the money has actually left the account — the totals below update at once.</p>' +
    statCardsBills(unpaidSum, paidSum, unpaid.length, bills.length) +
    '<section class="card">' +
    bills.map(function (b) {
      return '<div class="bill' + (b.paid ? ' paid' : '') + '">' +
        '<div class="bill-info"><div class="bill-name">' + esc(b.name) + '</div>' +
        '<div class="bill-meta">' + esc(b.detail) + ' · due ' + b.due + '</div></div>' +
        '<span class="bill-amount">' + money(b.amount) + '</span>' +
        (b.paid ? '<span class="paid-tag">Paid</span>' : '<span class="due-tag">Due</span>') +
        '<button class="small' + (b.paid ? ' ghost' : '') + '" data-bill="' + b.id + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button>' +
        '</div>';
    }).join('') +
    '</section>' +
    '<section class="card"><h2>Recurring, at a glance</h2>' +
    '<p>Six of these eight bills repeat every month; the car insurance repeats every six months. Three are on autopay, the rest are paid by hand — that is why this page exists: so nothing due on the 1st, 8th or 22nd slips past.</p></section>';

  app.querySelectorAll('[data-bill]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-bill');
      state.billsPaid[id] = !state.billsPaid[id];
      saveState();
      render();
    });
  });
}

function statCardsBills(unpaidSum, paidSum, unpaidCount, totalCount) {
  return '<div class="stat-grid">' +
    '<div class="stat"><div class="stat-label">Still to pay</div><div class="stat-value">' + money0(unpaidSum) + '</div><div class="stat-note">' + unpaidCount + ' bills unpaid</div></div>' +
    '<div class="stat"><div class="stat-label">Already paid</div><div class="stat-value good">' + money0(paidSum) + '</div><div class="stat-note">' + (totalCount - unpaidCount) + ' bills settled</div></div>' +
    '<div class="stat"><div class="stat-label">December total</div><div class="stat-value">' + money0(unpaidSum + paidSum) + '</div><div class="stat-note">all eight bills</div></div>' +
    '<div class="stat"><div class="stat-label">Next due</div><div class="stat-value">Dec 1</div><div class="stat-note">rent, ' + money(1650) + '</div></div>' +
    '</div>';
}

// ---- Goals ----------------------------------------------------------------
function renderGoals() {
  const goals = goalsWithState();
  const totalSaved = goals.reduce(function (a, g) { return a + g.saved; }, 0);
  const totalTarget = goals.reduce(function (a, g) { return a + g.target; }, 0);

  app.innerHTML =
    '<h1>Savings goals</h1>' +
    '<p class="page-intro">Three things the household is saving for. Add funds whenever there is money left over — every contribution is recorded and the progress bars move right away.</p>' +
    '<div class="stat-grid">' +
    '<div class="stat"><div class="stat-label">Saved across goals</div><div class="stat-value">' + money0(totalSaved) + '</div><div class="stat-note">of ' + money0(totalTarget) + ' target</div></div>' +
    '<div class="stat"><div class="stat-label">Overall progress</div><div class="stat-value">' + Math.round((totalSaved / totalTarget) * 100) + '%</div><div class="stat-note">weighted by target</div></div>' +
    '<div class="stat"><div class="stat-label">Emergency fund</div><div class="stat-value">' + Math.round((goals[0].saved / goals[0].target) * 100) + '%</div><div class="stat-note">' + money(goals[0].saved) + ' saved</div></div>' +
    '<div class="stat"><div class="stat-label">Next milestone</div><div class="stat-value">Vacation</div><div class="stat-note">' + money(goals[1].target - goals[1].saved) + ' to go</div></div>' +
    '</div>' +
    '<section class="card">' +
    goals.map(function (g) {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      const remaining = Math.max(0, g.target - g.saved);
      return '<div class="goal">' +
        '<div class="goal-head"><span><strong>' + esc(g.name) + '</strong></span>' +
        '<span class="saved">' + money(g.saved) + ' <span style="color:var(--muted);font-weight:400">/ ' + money(g.target) + '</span></span></div>' +
        '<p class="goal-note">' + esc(g.note) + '</p>' +
        '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
        '<div class="budget-meta"><span>' + pct + '% saved</span><span>' + (remaining > 0 ? money(remaining) + ' to go' : 'Goal reached') + '</span></div>' +
        '<div class="goal-actions"><span class="hint">Add funds:</span>' +
        '<button class="small" data-goal="' + g.id + '" data-amt="50">+ $50</button>' +
        '<button class="small" data-goal="' + g.id + '" data-amt="100">+ $100</button>' +
        '<button class="small" data-goal="' + g.id + '" data-amt="250">+ $250</button>' +
        '</div></div>';
    }).join('') +
    '</section>' +
    '<section class="card"><h2>How contributions work</h2>' +
    '<p>Money added here is money moved into the goal&rsquo;s account, not money spent. The emergency fund is the priority: it gets the first $800 of every month, then the vacation fund gets $400, and anything left over goes to the laptop.</p></section>';

  app.querySelectorAll('[data-goal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-goal');
      const amt = parseInt(btn.getAttribute('data-amt'), 10);
      state.goalExtra[id] = (state.goalExtra[id] || 0) + amt;
      saveState();
      render();
    });
  });
}

render();
