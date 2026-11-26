// HomeLedger seed data: one sample household, October and November 2026, USD.
// All figures are the household's own records. User changes are kept in
// localStorage under LEDGER_KEY and layered on top of this seed data.

const LEDGER_KEY = 'homeledger-v1';

const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1d5240' },
  { id: 'groceries', name: 'Groceries', color: '#2e7d5b' },
  { id: 'transport', name: 'Transport', color: '#d97706' },
  { id: 'utilities', name: 'Utilities', color: '#8a6d3b' },
  { id: 'dining', name: 'Dining out', color: '#b3382e' },
  { id: 'entertainment', name: 'Entertainment', color: '#7c5cbf' },
  { id: 'health', name: 'Health', color: '#2f6f8f' },
  { id: 'savings', name: 'Savings', color: '#4a7c2f' },
];

const MONTHS = {
  '2026-11': { label: 'November 2026', income: 6850 },
  '2026-10': { label: 'October 2026', income: 6800 },
};

// Budget limits per category, per month.
const BUDGETS = {
  '2026-11': { housing: 1800, groceries: 650, transport: 320, utilities: 280, dining: 300, entertainment: 180, health: 250, savings: 1200 },
  '2026-10': { housing: 1800, groceries: 640, transport: 320, utilities: 275, dining: 280, entertainment: 170, health: 240, savings: 1200 },
};

// November 2026 transactions: 45 rows across the 8 categories.
const SEED_TX = {
  '2026-11': [
    { id: 'n01', date: '2026-11-01', desc: 'Monthly rent', cat: 'housing', amount: 1650.00 },
    { id: 'n02', date: '2026-11-01', desc: 'Paycheck — Mara', cat: 'income', amount: 3400.00 },
    { id: 'n03', date: '2026-11-02', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 72.40 },
    { id: 'n04', date: '2026-11-02', desc: 'Fuel — Shell station', cat: 'transport', amount: 45.20 },
    { id: 'n05', date: '2026-11-03', desc: 'Electric bill — City Power', cat: 'utilities', amount: 128.60 },
    { id: 'n06', date: '2026-11-04', desc: 'Lunch — Pho Corner', cat: 'dining', amount: 42.15 },
    { id: 'n07', date: '2026-11-05', desc: 'Home insurance', cat: 'housing', amount: 95.00 },
    { id: 'n08', date: '2026-11-05', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 88.10 },
    { id: 'n09', date: '2026-11-06', desc: 'Metro pass — November', cat: 'transport', amount: 120.00 },
    { id: 'n10', date: '2026-11-07', desc: 'Movie night — Riverside Cinema', cat: 'entertainment', amount: 38.00 },
    { id: 'n11', date: '2026-11-07', desc: 'Pharmacy — cold medicine', cat: 'health', amount: 34.50 },
    { id: 'n12', date: '2026-11-08', desc: 'Dinner — Trattoria Verde', cat: 'dining', amount: 65.80 },
    { id: 'n13', date: '2026-11-09', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 54.35 },
    { id: 'n14', date: '2026-11-09', desc: 'Water bill', cat: 'utilities', amount: 48.20 },
    { id: 'n15', date: '2026-11-10', desc: 'HOA fee', cat: 'housing', amount: 60.00 },
    { id: 'n16', date: '2026-11-10', desc: 'Fuel — Shell station', cat: 'transport', amount: 38.75 },
    { id: 'n17', date: '2026-11-11', desc: 'Streaming — Streamly', cat: 'entertainment', amount: 15.49 },
    { id: 'n18', date: '2026-11-12', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 96.20 },
    { id: 'n19', date: '2026-11-12', desc: 'Gym membership', cat: 'health', amount: 45.00 },
    { id: 'n20', date: '2026-11-13', desc: 'Takeaway — Burger Joint', cat: 'dining', amount: 28.40 },
    { id: 'n21', date: '2026-11-14', desc: 'Internet — FiberNet', cat: 'utilities', amount: 65.00 },
    { id: 'n22', date: '2026-11-15', desc: 'Paycheck — Jon', cat: 'income', amount: 3400.00 },
    { id: 'n23', date: '2026-11-15', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 61.55 },
    { id: 'n24', date: '2026-11-16', desc: 'Parking — downtown garage', cat: 'transport', amount: 18.00 },
    { id: 'n25', date: '2026-11-16', desc: 'Transfer to emergency fund', cat: 'savings', amount: 800.00 },
    { id: 'n26', date: '2026-11-17', desc: 'Lunch — Sushi Bar Koi', cat: 'dining', amount: 54.60 },
    { id: 'n27', date: '2026-11-18', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 83.75 },
    { id: 'n28', date: '2026-11-18', desc: 'Concert tickets — The Hollows', cat: 'entertainment', amount: 89.00 },
    { id: 'n29', date: '2026-11-19', desc: 'Phone plan — MobileCo', cat: 'utilities', amount: 35.00 },
    { id: 'n30', date: '2026-11-20', desc: 'Fuel — Shell station', cat: 'transport', amount: 52.30 },
    { id: 'n31', date: '2026-11-20', desc: 'Dentist check-up', cat: 'health', amount: 120.00 },
    { id: 'n32', date: '2026-11-21', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 47.90 },
    { id: 'n33', date: '2026-11-21', desc: 'Dinner — Taco Loco', cat: 'dining', amount: 36.25 },
    { id: 'n34', date: '2026-11-22', desc: 'Books — Page Turner', cat: 'entertainment', amount: 22.40 },
    { id: 'n35', date: '2026-11-23', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 79.15 },
    { id: 'n36', date: '2026-11-23', desc: 'Toll road', cat: 'transport', amount: 12.00 },
    { id: 'n37', date: '2026-11-24', desc: 'Vitamins — HealthPlus', cat: 'health', amount: 18.90 },
    { id: 'n38', date: '2026-11-24', desc: 'Transfer to vacation fund', cat: 'savings', amount: 400.00 },
    { id: 'n39', date: '2026-11-25', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 58.60 },
    { id: 'n40', date: '2026-11-25', desc: 'Coffee & cake — Corner Cafe', cat: 'dining', amount: 26.30 },
    { id: 'n41', date: '2026-11-26', desc: 'Fuel — Shell station', cat: 'transport', amount: 41.10 },
    { id: 'n42', date: '2026-11-26', desc: 'Interest — savings account', cat: 'income', amount: 50.00 },
    { id: 'n43', date: '2026-11-26', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 66.45 },
    { id: 'n44', date: '2026-11-27', desc: 'Game — Stardew Valley 2', cat: 'entertainment', amount: 16.99 },
    { id: 'n45', date: '2026-11-27', desc: 'Lunch — Banh Mi House', cat: 'dining', amount: 33.75 },
  ],
  // October 2026 transactions: 38 rows.
  '2026-10': [
    { id: 'o01', date: '2026-10-01', desc: 'Monthly rent', cat: 'housing', amount: 1650.00 },
    { id: 'o02', date: '2026-10-01', desc: 'Paycheck — Mara', cat: 'income', amount: 3350.00 },
    { id: 'o03', date: '2026-10-02', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 81.20 },
    { id: 'o04', date: '2026-10-03', desc: 'Electric bill — City Power', cat: 'utilities', amount: 141.30 },
    { id: 'o05', date: '2026-10-04', desc: 'Dinner — Trattoria Verde', cat: 'dining', amount: 58.90 },
    { id: 'o06', date: '2026-10-05', desc: 'Fuel — Shell station', cat: 'transport', amount: 47.60 },
    { id: 'o07', date: '2026-10-06', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 69.45 },
    { id: 'o08', date: '2026-10-07', desc: 'Metro pass — October', cat: 'transport', amount: 120.00 },
    { id: 'o09', date: '2026-10-08', desc: 'Water bill', cat: 'utilities', amount: 46.80 },
    { id: 'o10', date: '2026-10-09', desc: 'Pharmacy — allergy pills', cat: 'health', amount: 28.75 },
    { id: 'o11', date: '2026-10-10', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 92.30 },
    { id: 'o12', date: '2026-10-11', desc: 'Movie night — Riverside Cinema', cat: 'entertainment', amount: 34.00 },
    { id: 'o13', date: '2026-10-12', desc: 'Lunch — Pho Corner', cat: 'dining', amount: 39.50 },
    { id: 'o14', date: '2026-10-13', desc: 'Internet — FiberNet', cat: 'utilities', amount: 65.00 },
    { id: 'o15', date: '2026-10-14', desc: 'Fuel — Shell station', cat: 'transport', amount: 44.10 },
    { id: 'o16', date: '2026-10-15', desc: 'Paycheck — Jon', cat: 'income', amount: 3350.00 },
    { id: 'o17', date: '2026-10-15', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 74.60 },
    { id: 'o18', date: '2026-10-16', desc: 'Transfer to emergency fund', cat: 'savings', amount: 800.00 },
    { id: 'o19', date: '2026-10-17', desc: 'Home insurance', cat: 'housing', amount: 95.00 },
    { id: 'o20', date: '2026-10-18', desc: 'Dinner — Sushi Bar Koi', cat: 'dining', amount: 61.20 },
    { id: 'o21', date: '2026-10-19', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 58.15 },
    { id: 'o22', date: '2026-10-20', desc: 'Gym membership', cat: 'health', amount: 45.00 },
    { id: 'o23', date: '2026-10-21', desc: 'Streaming — Streamly', cat: 'entertainment', amount: 15.49 },
    { id: 'o24', date: '2026-10-22', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 87.90 },
    { id: 'o25', date: '2026-10-23', desc: 'Phone plan — MobileCo', cat: 'utilities', amount: 35.00 },
    { id: 'o26', date: '2026-10-24', desc: 'Takeaway — Burger Joint', cat: 'dining', amount: 31.75 },
    { id: 'o27', date: '2026-10-25', desc: 'Fuel — Shell station', cat: 'transport', amount: 39.80 },
    { id: 'o28', date: '2026-10-26', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 63.40 },
    { id: 'o29', date: '2026-10-27', desc: 'Transfer to vacation fund', cat: 'savings', amount: 400.00 },
    { id: 'o30', date: '2026-10-28', desc: 'Books — Page Turner', cat: 'entertainment', amount: 26.95 },
    { id: 'o31', date: '2026-10-28', desc: 'Lunch — Banh Mi House', cat: 'dining', amount: 29.40 },
    { id: 'o32', date: '2026-10-29', desc: 'Parking — downtown garage', cat: 'transport', amount: 18.00 },
    { id: 'o33', date: '2026-10-29', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 71.55 },
    { id: 'o34', date: '2026-10-30', desc: 'Dentist — cleaning', cat: 'health', amount: 95.00 },
    { id: 'o35', date: '2026-10-30', desc: 'Freelance — weekend design', cat: 'income', amount: 100.00 },
    { id: 'o36', date: '2026-10-31', desc: 'Green Mart weekly shop', cat: 'groceries', amount: 55.80 },
    { id: 'o37', date: '2026-10-31', desc: 'Halloween party supplies', cat: 'entertainment', amount: 42.30 },
    { id: 'o38', date: '2026-10-31', desc: 'Coffee & cake — Corner Cafe', cat: 'dining', amount: 24.60 },
  ],
};

// Six months of income vs spending, for the trend chart (Jun–Nov 2026).
const SIX_MONTHS = [
  { label: 'Jun', income: 6400, spent: 5200 },
  { label: 'Jul', income: 6550, spent: 5450 },
  { label: 'Aug', income: 6700, spent: 5100 },
  { label: 'Sep', income: 6800, spent: 5600 },
  { label: 'Oct', income: 6800, spent: 4690 },
  { label: 'Nov', income: 6850, spent: 5005 },
];

// Upcoming bills (December cycle) with due dates.
const SEED_BILLS = [
  { id: 'b1', name: 'Monthly rent', detail: 'Recurring monthly · bank transfer', due: '2026-12-01', amount: 1650.00 },
  { id: 'b2', name: 'Electric — City Power', detail: 'Recurring monthly · autopay off', due: '2026-12-08', amount: 130.00 },
  { id: 'b3', name: 'Internet — FiberNet', detail: 'Recurring monthly · autopay on', due: '2026-12-12', amount: 65.00 },
  { id: 'b4', name: 'Phone — MobileCo', detail: 'Recurring monthly · autopay on', due: '2026-12-15', amount: 35.00 },
  { id: 'b5', name: 'Gym membership', detail: 'Recurring monthly · card', due: '2026-12-18', amount: 45.00 },
  { id: 'b6', name: 'Streaming — Streamly', detail: 'Recurring monthly · card', due: '2026-12-20', amount: 15.49 },
  { id: 'b7', name: 'Water bill', detail: 'Recurring monthly · autopay off', due: '2026-12-22', amount: 48.20 },
  { id: 'b8', name: 'Car insurance', detail: 'Recurring every 6 months · card', due: '2026-12-28', amount: 110.00 },
];

// Savings goals.
const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Six months of essentials, kept in a high-yield savings account.', target: 10000, saved: 6400 },
  { id: 'g2', name: 'Summer vacation — Da Lat', note: 'Flights, a cabin and food for a week away in July 2027.', target: 3000, saved: 1850 },
  { id: 'g3', name: 'New laptop', note: 'Replacing Jon\u2019s 2019 laptop before it gives up.', target: 1500, saved: 620 },
];

// ---- persisted user state -------------------------------------------------
function loadState() {
  try {
    const raw = localStorage.getItem(LEDGER_KEY);
    if (!raw) return { added: {}, deleted: [], billsPaid: {}, goalExtra: {}, month: '2026-11' };
    const parsed = JSON.parse(raw);
    return {
      added: parsed.added || {},
      deleted: Array.isArray(parsed.deleted) ? parsed.deleted : [],
      billsPaid: parsed.billsPaid || {},
      goalExtra: parsed.goalExtra || {},
      month: parsed.month || '2026-11',
    };
  } catch (e) {
    return { added: {}, deleted: [], billsPaid: {}, goalExtra: {}, month: '2026-11' };
  }
}

let state = loadState();

function saveState() {
  try { localStorage.setItem(LEDGER_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
}

// ---- derived data ---------------------------------------------------------
function categoryById(id) {
  return CATEGORIES.find(function (c) { return c.id === id; }) || { id: id, name: id, color: '#888888' };
}

function transactionsFor(month) {
  const seed = (SEED_TX[month] || []).filter(function (t) { return state.deleted.indexOf(t.id) === -1; });
  const added = state.added[month] || [];
  return seed.concat(added).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
}

function spendingFor(month) {
  const totals = {};
  CATEGORIES.forEach(function (c) { totals[c.id] = 0; });
  transactionsFor(month).forEach(function (t) {
    if (t.cat !== 'income' && totals[t.cat] !== undefined) totals[t.cat] += t.amount;
  });
  return totals;
}

function totalSpent(month) {
  return Object.values(spendingFor(month)).reduce(function (a, b) { return a + b; }, 0);
}

function incomeFor(month) {
  return transactionsFor(month)
    .filter(function (t) { return t.cat === 'income'; })
    .reduce(function (a, t) { return a + t.amount; }, 0) || MONTHS[month].income;
}

function billsWithState() {
  return SEED_BILLS.map(function (b) {
    return { id: b.id, name: b.name, detail: b.detail, due: b.due, amount: b.amount, paid: !!state.billsPaid[b.id] };
  });
}

function goalsWithState() {
  return SEED_GOALS.map(function (g) {
    const saved = g.saved + (state.goalExtra[g.id] || 0);
    return { id: g.id, name: g.name, note: g.note, target: g.target, saved: saved };
  });
}

function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
