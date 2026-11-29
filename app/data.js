// Larder Ledger — the Rivera household's budget data.
// Every figure is the household's own record for the month shown.
// Two months are kept so the month switcher has real figures to show.

export const HOUSEHOLD = {
  name: 'The Rivera household',
  members: ['Maya Rivera', 'Jordan Rivera'],
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#2e5e3f' },
  { id: 'groceries', name: 'Groceries', color: '#4a7c59' },
  { id: 'transport', name: 'Transport', color: '#6b8f71' },
  { id: 'utilities', name: 'Utilities', color: '#8a6d3b' },
  { id: 'dining', name: 'Dining out', color: '#b3543f' },
  { id: 'health', name: 'Health', color: '#7a5c8e' },
  { id: 'entertainment', name: 'Entertainment', color: '#3f6d8e' },
  { id: 'clothing', name: 'Clothing', color: '#946b2d' },
  { id: 'home', name: 'Home & garden', color: '#5c7a3a' },
  { id: 'savings', name: 'Savings', color: '#2e5e3f' },
  { id: 'misc', name: 'Miscellaneous', color: '#777777' },
];

// Monthly budgets (what the household plans to spend) and income.
export const MONTHS = [
  {
    id: '2026-11',
    label: 'November 2026',
    income: [
      { source: 'Maya — salary', amount: 3900 },
      { source: 'Jordan — salary', amount: 2950 },
    ],
    budgets: {
      housing: 1850, groceries: 640, transport: 380, utilities: 290,
      dining: 260, health: 220, entertainment: 180, clothing: 150,
      home: 200, savings: 1200, misc: 180,
    },
  },
  {
    id: '2026-10',
    label: 'October 2026',
    income: [
      { source: 'Maya — salary', amount: 3900 },
      { source: 'Jordan — salary', amount: 2950 },
    ],
    budgets: {
      housing: 1850, groceries: 620, transport: 380, utilities: 310,
      dining: 240, health: 200, entertainment: 180, clothing: 120,
      home: 160, savings: 1200, misc: 180,
    },
  },
];

export const TRANSACTIONS = [
  // November 2026
  { id: 't01', month: '2026-11', date: '2026-11-01', description: 'Maple Street rent', category: 'housing', amount: 1850 },
  { id: 't02', month: '2026-11', date: '2026-11-01', description: 'Maya — salary', category: 'income', amount: 3900 },
  { id: 't03', month: '2026-11', date: '2026-11-02', description: 'Jordan — salary', category: 'income', amount: 2950 },
  { id: 't04', month: '2026-11', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'groceries', amount: 148.2 },
  { id: 't05', month: '2026-11', date: '2026-11-03', description: 'City transit pass', category: 'transport', amount: 98 },
  { id: 't06', month: '2026-11', date: '2026-11-04', description: 'Electricity — City Power', category: 'utilities', amount: 132.4 },
  { id: 't07', month: '2026-11', date: '2026-11-05', description: 'Corner Bakery lunch', category: 'dining', amount: 24.5 },
  { id: 't08', month: '2026-11', date: '2026-11-06', description: 'Pharmacy — prescriptions', category: 'health', amount: 46.8 },
  { id: 't09', month: '2026-11', date: '2026-11-07', description: 'GreenMart weekly shop', category: 'groceries', amount: 121.55 },
  { id: 't10', month: '2026-11', date: '2026-11-08', description: 'Cinema — two tickets', category: 'entertainment', amount: 32 },
  { id: 't11', month: '2026-11', date: '2026-11-09', description: 'Fuel — Route 9 station', category: 'transport', amount: 54.3 },
  { id: 't12', month: '2026-11', date: '2026-11-11', description: 'Internet — NorthLink', category: 'utilities', amount: 65 },
  { id: 't13', month: '2026-11', date: '2026-11-12', description: 'Farmers market', category: 'groceries', amount: 38.9 },
  { id: 't14', month: '2026-11', date: '2026-11-13', description: 'Dinner at Olive & Thyme', category: 'dining', amount: 86.4 },
  { id: 't15', month: '2026-11', date: '2026-11-14', description: 'Winter coat — Maya', category: 'clothing', amount: 119 },
  { id: 't16', month: '2026-11', date: '2026-11-15', description: 'GreenMart weekly shop', category: 'groceries', amount: 134.75 },
  { id: 't17', month: '2026-11', date: '2026-11-17', description: 'Dentist check-up', category: 'health', amount: 85 },
  { id: 't18', month: '2026-11', date: '2026-11-18', description: 'Water bill', category: 'utilities', amount: 48.2 },
  { id: 't19', month: '2026-11', date: '2026-11-19', description: 'Streaming — ScreenBox', category: 'entertainment', amount: 15.99 },
  { id: 't20', month: '2026-11', date: '2026-11-20', description: 'Garden centre — bulbs & soil', category: 'home', amount: 64.5 },
  { id: 't21', month: '2026-11', date: '2026-11-21', description: 'GreenMart weekly shop', category: 'groceries', amount: 109.3 },
  { id: 't22', month: '2026-11', date: '2026-11-22', description: 'Fuel — Route 9 station', category: 'transport', amount: 47.8 },
  { id: 't23', month: '2026-11', date: '2026-11-23', description: 'Takeaway — Noodle House', category: 'dining', amount: 31.2 },
  { id: 't24', month: '2026-11', date: '2026-11-24', description: 'Gym — monthly', category: 'health', amount: 42 },
  { id: 't25', month: '2026-11', date: '2026-11-25', description: 'Savings transfer', category: 'savings', amount: 1200 },
  { id: 't26', month: '2026-11', date: '2026-11-26', description: 'Hardware store — shelf brackets', category: 'home', amount: 38.75 },
  { id: 't27', month: '2026-11', date: '2026-11-27', description: 'GreenMart weekly shop', category: 'groceries', amount: 96.4 },
  { id: 't28', month: '2026-11', date: '2026-11-28', description: 'Bookshop — birthday gift', category: 'misc', amount: 28.5 },
  // October 2026
  { id: 't29', month: '2026-10', date: '2026-10-01', description: 'Maple Street rent', category: 'housing', amount: 1850 },
  { id: 't30', month: '2026-10', date: '2026-10-01', description: 'Maya — salary', category: 'income', amount: 3900 },
  { id: 't31', month: '2026-10', date: '2026-10-02', description: 'Jordan — salary', category: 'income', amount: 2950 },
  { id: 't32', month: '2026-10', date: '2026-10-03', description: 'GreenMart weekly shop', category: 'groceries', amount: 142.1 },
  { id: 't33', month: '2026-10', date: '2026-10-05', description: 'Electricity — City Power', category: 'utilities', amount: 148.6 },
  { id: 't34', month: '2026-10', date: '2026-10-07', description: 'Fuel — Route 9 station', category: 'transport', amount: 61.2 },
  { id: 't35', month: '2026-10', date: '2026-10-10', description: 'GreenMart weekly shop', category: 'groceries', amount: 128.4 },
  { id: 't36', month: '2026-10', date: '2026-10-12', description: 'Dinner at Olive & Thyme', category: 'dining', amount: 74.9 },
  { id: 't37', month: '2026-10', date: '2026-10-15', description: 'Internet — NorthLink', category: 'utilities', amount: 65 },
  { id: 't38', month: '2026-10', date: '2026-10-17', description: 'GreenMart weekly shop', category: 'groceries', amount: 115.75 },
  { id: 't39', month: '2026-10', date: '2026-10-20', description: 'Cinema — two tickets', category: 'entertainment', amount: 32 },
  { id: 't40', month: '2026-10', date: '2026-10-22', description: 'Pharmacy — prescriptions', category: 'health', amount: 38.4 },
  { id: 't41', month: '2026-10', date: '2026-10-24', description: 'GreenMart weekly shop', category: 'groceries', amount: 104.6 },
  { id: 't42', month: '2026-10', date: '2026-10-25', description: 'Savings transfer', category: 'savings', amount: 1200 },
  { id: 't43', month: '2026-10', date: '2026-10-27', description: 'Fuel — Route 9 station', category: 'transport', amount: 52.6 },
  { id: 't44', month: '2026-10', date: '2026-10-28', description: 'Takeaway — Noodle House', category: 'dining', amount: 29.8 },
  { id: 't45', month: '2026-10', date: '2026-10-30', description: 'Water bill', category: 'utilities', amount: 51.3 },
  { id: 't46', month: '2026-10', date: '2026-10-06', description: 'Dentist check-up', category: 'health', amount: 72 },
  { id: 't47', month: '2026-10', date: '2026-10-08', description: 'Gym — monthly', category: 'health', amount: 42 },
  { id: 't48', month: '2026-10', date: '2026-10-09', description: 'Rain jacket — Jordan', category: 'clothing', amount: 89 },
  { id: 't49', month: '2026-10', date: '2026-10-12', description: 'Mobile — Maya', category: 'utilities', amount: 35 },
  { id: 't50', month: '2026-10', date: '2026-10-12', description: 'Mobile — Jordan', category: 'utilities', amount: 35 },
  { id: 't51', month: '2026-10', date: '2026-10-14', description: 'Hardware store — paint & brushes', category: 'home', amount: 76.4 },
  { id: 't52', month: '2026-10', date: '2026-10-16', description: 'City transit pass', category: 'transport', amount: 98 },
  { id: 't53', month: '2026-10', date: '2026-10-19', description: 'Dinner at Olive & Thyme', category: 'dining', amount: 41.6 },
  { id: 't54', month: '2026-10', date: '2026-10-21', description: 'Fuel — Route 9 station', category: 'transport', amount: 48.9 },
  { id: 't55', month: '2026-10', date: '2026-10-26', description: 'Streaming — ScreenBox', category: 'entertainment', amount: 15.99 },
  { id: 't56', month: '2026-10', date: '2026-10-28', description: 'Bookshop — birthday gift', category: 'misc', amount: 19.9 },
  { id: 't57', month: '2026-10', date: '2026-10-29', description: 'GreenMart weekly shop', category: 'groceries', amount: 87.3 },
];

// Recurring bills: what is due, when, and whether it is paid this month.
export const BILLS = [
  { id: 'b01', name: 'Maple Street rent', amount: 1850, dueDay: 1, category: 'housing', paid: true },
  { id: 'b02', name: 'Electricity — City Power', amount: 132.4, dueDay: 4, category: 'utilities', paid: true },
  { id: 'b03', name: 'Internet — NorthLink', amount: 65, dueDay: 11, category: 'utilities', paid: true },
  { id: 'b04', name: 'Water bill', amount: 48.2, dueDay: 18, category: 'utilities', paid: true },
  { id: 'b05', name: 'Mobile — Maya', amount: 35, dueDay: 21, category: 'utilities', paid: true },
  { id: 'b06', name: 'Mobile — Jordan', amount: 35, dueDay: 21, category: 'utilities', paid: true },
  { id: 'b07', name: 'Home insurance', amount: 96, dueDay: 28, category: 'housing', paid: true },
  { id: 'b08', name: 'Streaming — ScreenBox', amount: 15.99, dueDay: 19, category: 'entertainment', paid: true },
  { id: 'b09', name: 'Gym — monthly', amount: 42, dueDay: 24, category: 'health', paid: true },
  { id: 'b10', name: 'Car insurance', amount: 118, dueDay: 29, category: 'transport', paid: false },
];

// Savings goals: what the household is saving for, and how far along it is.
export const GOALS = [
  { id: 'g01', name: 'Emergency fund', target: 8000, saved: 5400, note: 'Six months of essentials, kept in a separate account.' },
  { id: 'g02', name: 'Summer holiday — coast trip', target: 2400, saved: 1150, note: 'Two weeks by the coast in July 2027.' },
  { id: 'g03', name: 'New sofa', target: 1200, saved: 640, note: 'Replace the sagging one in the living room.' },
];

// Monthly totals for the trend chart (spending excluding savings transfers).
// October and November are the household's own totals from its transactions.
export const TREND = [
  { month: 'Jun 2026', spent: 3980 },
  { month: 'Jul 2026', spent: 4210 },
  { month: 'Aug 2026', spent: 4090 },
  { month: 'Sep 2026', spent: 4310 },
  { month: 'Oct 2026', spent: 3557 },
  { month: 'Nov 2026', spent: 3559 },
];
