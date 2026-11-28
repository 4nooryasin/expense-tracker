const STORAGE_KEY = 'expense-tracker-transactions';

let transactions = [];

const form = document.getElementById('transaction-form');
const typeInput = document.getElementById('type');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const noteInput = document.getElementById('note');

const totalBalanceEl = document.getElementById('total-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpensesEl = document.getElementById('total-expenses');

const transactionListEl = document.getElementById('transaction-list');
const emptyMessageEl = document.getElementById('empty-message');

function loadTransactions() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    transactions = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(transactions)) transactions = [];
  } catch {
    transactions = [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(value);
}

function formatDate(isoDate) {
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function addTransaction(e) {
  e.preventDefault();

  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) return;

  transactions.push({
    id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
    type: typeInput.value,
    amount: amount,
    category: categoryInput.value.trim(),
    date: dateInput.value,
    note: noteInput.value.trim()
  });

  saveTransactions();
  render();

  form.reset();
  typeInput.value = 'expense';
  amountInput.focus();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions();
  render();
}

function updateTotals() {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expenses;

  totalBalanceEl.textContent = formatCurrency(balance);
  totalIncomeEl.textContent = formatCurrency(income);
  totalExpensesEl.textContent = formatCurrency(expenses);
}

function renderTransactions() {
  transactionListEl.innerHTML = '';

  const sorted = [...transactions].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : b.id > a.id ? 1 : -1));

  sorted.forEach(t => {
    const li = document.createElement('li');
    li.className = 'transaction-item';

    const sign = t.type === 'income' ? '+' : '-';
    const escapedCategory = escapeHtml(t.category);
    const escapedNote = t.note ? escapeHtml(t.note) : '';

    li.innerHTML = `
      <div class="transaction-info">
        <div class="transaction-main">
          <span class="transaction-category">${escapedCategory}</span>
          <span class="transaction-type ${t.type}">${t.type}</span>
        </div>
        <div class="transaction-meta">
          <span class="transaction-date">${formatDate(t.date)}</span>
          ${t.note ? `<span class="transaction-note">${escapedNote}</span>` : ''}
        </div>
      </div>
      <span class="transaction-amount ${t.type}">${sign}${formatCurrency(t.amount)}</span>
      <button class="btn-delete" data-id="${t.id}" aria-label="Delete ${escapedCategory} transaction" title="Delete transaction">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    `;

    transactionListEl.appendChild(li);
  });

  emptyMessageEl.style.display = transactions.length === 0 ? 'block' : 'none';
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function render() {
  updateTotals();
  renderTransactions();
}

transactionListEl.addEventListener('click', e => {
  const btn = e.target.closest('.btn-delete');
  if (btn) deleteTransaction(btn.dataset.id);
});

form.addEventListener('submit', addTransaction);

loadTransactions();
dateInput.value = new Date().toISOString().slice(0, 10);
render();
