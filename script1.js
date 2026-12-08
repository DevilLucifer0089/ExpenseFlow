/* =========================================
   1. STATE MANAGEMENT
   ========================================= */
const defaultTransactions = [
  // Bank
  {
    id: 1,
    title: "Stripe Payout",
    subtitle: "Credit card transfer",
    category: "Income",
    amount: 4250,
    date: Date.now() - 3600000 * 2,
    icon: "fa-credit-card",
    color: "blue",
    transactionType: "bank",
  },
  {
    id: 2,
    title: "AWS Web Services",
    subtitle: "Debit card charge",
    category: "Bills & Utilities",
    amount: -342.5,
    date: Date.now() - 86400000 * 1,
    icon: "fa-server",
    color: "blue",
    transactionType: "bank",
  },
  {
    id: 3,
    title: "Salary Deposit",
    subtitle: "Direct bank transfer",
    category: "Income",
    amount: 5000,
    date: Date.now() - 86400000 * 3,
    icon: "fa-money-check",
    color: "blue",
    transactionType: "bank",
  },
  {
    id: 4,
    title: "Coffee Shop",
    subtitle: "Debit card purchase",
    category: "Food & Dining",
    amount: -5.5,
    date: Date.now() - 3600000 * 1,
    icon: "fa-coffee",
    color: "blue",
    transactionType: "bank",
  },
  // UPI
  {
    id: 5,
    title: "Restaurant Payment",
    subtitle: "Google Pay transaction",
    category: "Food & Dining",
    amount: -450,
    date: Date.now() - 86400000 * 1,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 6,
    title: "Rent Payment",
    subtitle: "UPI sent",
    category: "Bills & Utilities",
    amount: -15000,
    date: Date.now() - 86400000 * 5,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 7,
    title: "Freelance Payment",
    subtitle: "UPI received",
    category: "Income",
    amount: 8500,
    date: Date.now() - 86400000 * 3,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 8,
    title: "Utilities",
    subtitle: "Phone Pe payment",
    category: "Bills & Utilities",
    amount: -2200,
    date: Date.now() - 86400000 * 4,
    icon: "fa-bolt",
    color: "purple",
    transactionType: "upi",
  },
  // AI-Monitored
  {
    id: 9,
    title: "Netflix Premium",
    subtitle: "Monthly subscription",
    category: "Entertainment",
    amount: -649,
    date: Date.now() - 86400000 * 10,
    icon: "fa-repeat",
    color: "orange",
    transactionType: "ai-monitored",
  },
  {
    id: 10,
    title: "Adobe Creative Cloud",
    subtitle: "Monthly subscription",
    category: "Shopping",
    amount: -2999,
    date: Date.now() - 86400000 * 12,
    icon: "fa-repeat",
    color: "orange",
    transactionType: "ai-monitored",
  },
  {
    id: 11,
    title: "Spotify Premium",
    subtitle: "Monthly subscription",
    category: "Entertainment",
    amount: -119,
    date: Date.now() - 86400000 * 15,
    icon: "fa-repeat",
    color: "orange",
    transactionType: "ai-monitored",
  },
  {
    id: 12,
    title: "Amazon Prime",
    subtitle: "Yearly subscription",
    category: "Entertainment",
    amount: -1499,
    date: Date.now() - 86400000 * 20,
    icon: "fa-box",
    color: "orange",
    transactionType: "ai-monitored",
  },
  {
    id: 13,
    title: "Microsoft 365",
    subtitle: "Yearly auto-renewal",
    category: "Shopping",
    amount: -4899,
    date: Date.now() - 86400000 * 2,
    icon: "fa-cloud",
    color: "orange",
    transactionType: "ai-monitored",
  },
  {
    id: 14,
    title: "ChatGPT Plus",
    subtitle: "Monthly subscription",
    category: "Shopping",
    amount: -1650,
    date: Date.now() - 86400000 * 1,
    icon: "fa-robot",
    color: "orange",
    transactionType: "ai-monitored",
  },
  {
    id: 15,
    title: "Gold Gym",
    subtitle: "Monthly auto-debit",
    category: "Entertainment",
    amount: -1500,
    date: Date.now() - 86400000 * 5,
    icon: "fa-dumbbell",
    color: "orange",
    transactionType: "ai-monitored",
  },
  // More UPI
  {
    id: 16,
    title: "Grocery Store",
    subtitle: "Paytm QR Code",
    category: "Food & Dining",
    amount: -1200,
    date: Date.now() - 86400000 * 1,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 17,
    title: "Split Cabs",
    subtitle: "Phone Pe received",
    category: "Income",
    amount: 250,
    date: Date.now() - 86400000 * 2,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 18,
    title: "Zomato Order",
    subtitle: "Google Pay",
    category: "Food & Dining",
    amount: -550,
    date: Date.now() - 3600000 * 5,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 19,
    title: "Swiggy Instamart",
    subtitle: "UPI sent",
    category: "Food & Dining",
    amount: -320,
    date: Date.now() - 86400000 * 2,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
  {
    id: 20,
    title: "Gym Trainer",
    subtitle: "WhatsApp Pay",
    category: "Entertainment",
    amount: -2500,
    date: Date.now() - 86400000 * 4,
    icon: "fa-mobile-alt",
    color: "purple",
    transactionType: "upi",
  },
];

const storedTransactions = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem("expenseFlow_transactions"));
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
})();

let transactions = storedTransactions;
if (!transactions || transactions.length === 0) {
  transactions = defaultTransactions;
} else {
  transactions = transactions.filter((t) => t && Number.isFinite(Number(t.amount))).map((t) => {
    t.amount = Number(t.amount);
    t.date = Number.isFinite(Number(t.date)) ? Number(t.date) : Date.now();
    if (!t.category) t.category = "Other";
    if (!t.title) t.title = t.category;
    if (!t.transactionType) t.transactionType = "bank";
    if (!t.subtitle)
      t.subtitle = t.amount > 0 ? "Bank deposit" : "Card payment";
    return t;
  });
  if (transactions.length === 0) transactions = defaultTransactions;
}

// Sort transactions newest first initially
transactions.sort((a, b) => b.date - a.date);

function saveTransactions() {
  localStorage.setItem(
    "expenseFlow_transactions",
    JSON.stringify(transactions),
  );
  window.dispatchEvent(new Event("expenseflow:transactions-updated"));
}
window.getExpenseFlowTransactions = () => transactions;
window.addExpenseFlowTransaction = (transaction) => {
  transactions.unshift(transaction);
  saveTransactions();
  updateStats(); renderTransactions(); renderBudgetBars();
  if (typeof window.checkLocalBudgetAlerts === "function") window.checkLocalBudgetAlerts();
  if (typeof window.renderTransactionsTable === "function" && document.getElementById("transactions-tbody")) window.renderTransactionsTable();
};
window.removeExpenseFlowTransaction = (id) => {
  const before = transactions.length;
  transactions = transactions.filter((item) => String(item.id) !== String(id));
  if (transactions.length === before) return false;
  saveTransactions(); updateStats(); renderTransactions(); renderBudgetBars();
  if (typeof window.renderTransactionsTable === "function" && document.getElementById("transactions-tbody")) window.renderTransactionsTable();
  return true;
};
window.updateExpenseFlowTransaction = (id, changes) => {
  const item = transactions.find((entry) => String(entry.id) === String(id));
  if (!item) return false;
  Object.assign(item, changes); saveTransactions(); updateStats(); renderTransactions(); renderBudgetBars();
  if (typeof window.renderTransactionsTable === "function" && document.getElementById("transactions-tbody")) window.renderTransactionsTable();
  return true;
};
window.checkLocalBudgetAlerts = () => {
  const budgets = window.ExpenseFlowLocal?.get("budgets", []);
  if (!Array.isArray(budgets) || !budgets.length || !window.ExpenseFlowLocal) return;
  const rules = window.ExpenseFlowLocal.get("budget-rules", [true, true]);
  const preferences = window.ExpenseFlowLocal.get("local-notification-preferences", { budget: true });
  if (preferences.budget === false) return;
  const now = new Date(); const monthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
  const seen = window.ExpenseFlowLocal.get("budget-alerts-sent", []);
  budgets.forEach((budget) => {
    const spent = transactions.filter((txn) => txn.category === budget.category && Number(txn.amount) < 0 && new Date(Number(txn.date)).getMonth() === now.getMonth() && new Date(Number(txn.date)).getFullYear() === now.getFullYear()).reduce((sum, txn) => sum + Math.abs(Number(txn.amount)), 0);
    const percent = Number(budget.limit) > 0 ? spent / Number(budget.limit) : 0;
    const threshold = percent >= 0.9 && rules[1] !== false ? 90 : percent >= 0.7 && rules[0] !== false ? 70 : 0;
    const key = `${monthKey}:${budget.id}:${threshold}`;
    if (threshold && !seen.includes(key)) {
      seen.push(key); window.ExpenseFlowLocal.notify("Budget threshold reached", `${budget.category} is at ${Math.round(percent * 100)}% of its local monthly limit.`, budget.category);
    }
  });
  window.ExpenseFlowLocal.set("budget-alerts-sent", seen);
};

function formatDashboardAmount(value) {
  if (!Number.isFinite(value)) return "—";
  const amount = value;
  if (Math.abs(amount) >= 1e7) {
    return new Intl.NumberFormat("en-IN", {
      notation: "compact",
      maximumSignificantDigits: 3,
    }).format(amount);
  }
  return window.formatExpenseFlowAmount ? window.formatExpenseFlowAmount(amount) : amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

// --- Helper: Time Ago ---
window.timeAgo = function (dateParam) {
  if (!dateParam) return "";
  if (typeof dateParam === "string" && !Number.isInteger(Number(dateParam)))
    return dateParam;
  const timestamp =
    typeof dateParam === "string" ? parseInt(dateParam) : dateParam;
  const seconds = Math.floor((Date.now() - timestamp) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval >= 1) {
    const days = Math.floor(interval);
    return days === 1 ? "1 day ago" : days + " days ago";
  }
  interval = seconds / 3600;
  if (interval >= 1) {
    const hrs = Math.floor(interval);
    return hrs === 1 ? "1 hr ago" : hrs + " hrs ago";
  }
  interval = seconds / 60;
  if (interval >= 1) {
    const mins = Math.floor(interval);
    return mins === 1 ? "1 min ago" : mins + " mins ago";
  }
  return "Just now";
};

let appState = {
  income: 45000,
  budgetLimit: 40000, // Total weekly budget
};

// Budget Category Limits for Progress Bars
const categoryLimits = {
  "Food & Dining": 2000,
  Transportation: 1500,
  Entertainment: 1000,
  Shopping: 5000,
  "Bills & Utilities": 3000,
};

// Category Colors/Icons Map
const categoryConfig = {
  "Food & Dining": {
    color: "orange",
    icon: "fa-utensils",
  },
  Transportation: {
    color: "blue",
    icon: "fa-bus",
  },
  Entertainment: {
    color: "red",
    icon: "fa-ticket-alt",
  },
  Shopping: {
    color: "purple",
    icon: "fa-shopping-bag",
  },
  "Bills & Utilities": {
    color: "green",
    icon: "fa-file-invoice-dollar",
  },
  Refund: {
    color: "emerald",
    icon: "fa-undo",
  },
  "Cash Income": {
    color: "emerald",
    icon: "fa-money-bill-wave",
  },
  "Subscription Cancellation": {
    color: "emerald",
    icon: "fa-ban",
  },
};

/* =========================================
   2. DOM ELEMENTS
   ========================================= */
const els = {
  // Displays
  dIncome: document.getElementById("display-income"),
  dExpense: document.getElementById("display-expense"),
  dSavings: document.getElementById("display-savings"),
  dSafe: document.getElementById("display-safe"),
  listContainer: document.getElementById("transaction-list"),
  budgetContainer: document.getElementById("budget-bars-container"),

  // Interactive Elements
  profileBtn: document.getElementById("profile-btn"),
  profileDropdown: document.getElementById("profile-dropdown"),
  notifBtn: document.getElementById("notif-btn"),
  notifDot: document.getElementById("notif-dot"),
  filterBtn: document.getElementById("filter-btn"),
  cancelSubBtn: document.getElementById("cancel-sub-btn"),
  aiCard: document.getElementById("ai-card"),
  sidebarLogout: document.getElementById("sidebar-logout"),
  dropdownLogout: document.getElementById("dropdown-logout"),

  // Modal & Form
  modal: document.getElementById("transaction-modal"),
  addBtn: document.getElementById("add-transaction-btn"),
  closeBtn: document.getElementById("close-modal-btn"),
  backdrop: document.getElementById("modal-backdrop"),
  form: document.getElementById("add-transaction-form"),
  inpAmount: document.getElementById("inp-amount"),
  inpCategory: document.getElementById("inp-category"),
  inpNote: document.getElementById("inp-note"),
  inpDate: document.getElementById("inp-date"),
};

/* =========================================
   3. RENDER FUNCTIONS
   ========================================= */

/// --- Render Statistics (Income, Expenses, Savings, Safe-to-Spend) ---
function updateStats() {
  let totalExpenses = 0;
  let extraIncome = 0;

  transactions.forEach((txn) => {
    if (txn.amount < 0) totalExpenses += Math.abs(txn.amount);
    if (txn.amount > 0) extraIncome += txn.amount;
  });

  const totalIncome = extraIncome;
  const savings = totalIncome - totalExpenses;
  const nowMonth = new Date();
  const previousMonth = new Date(nowMonth.getFullYear(), nowMonth.getMonth() - 1, 1);
  const monthTotals = (monthDate) => transactions.reduce((totals, txn) => {
    const date = new Date(Number(txn.date));
    if (date.getFullYear() === monthDate.getFullYear() && date.getMonth() === monthDate.getMonth()) {
      if (Number(txn.amount) > 0) totals.income += Number(txn.amount);
      if (Number(txn.amount) < 0) totals.expense += Math.abs(Number(txn.amount));
    }
    return totals;
  }, { income: 0, expense: 0 });
  const thisMonth = monthTotals(nowMonth); const lastMonth = monthTotals(previousMonth);
  const trendText = (current, prior) => prior > 0 ? `${current >= prior ? "+" : ""}${Math.round((current - prior) / prior * 100)}% from last month` : "No prior-month data";
  const weekStart = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const now = Date.now();
  const weeklyExpenses = transactions.reduce((sum, txn) => {
    const txnDate = Number(txn.date);
    return txn.amount < 0 && txnDate >= weekStart && txnDate <= now
      ? sum + Math.abs(txn.amount)
      : sum;
  }, 0);
  const savedBudgets = window.ExpenseFlowLocal?.get("budgets", null);
  const monthlyLimit = Array.isArray(savedBudgets) && savedBudgets.length
    ? savedBudgets.reduce((sum, item) => sum + (Number(item.limit) || 0), 0)
    : appState.budgetLimit;
  const weeklyLimit = monthlyLimit / 4.345;
  const safeToSpend = Math.max(0, weeklyLimit - weeklyExpenses);
  const overBudgetBy = Math.max(0, weeklyExpenses - weeklyLimit);

  // Update DOM
  els.dIncome.innerText = formatDashboardAmount(totalIncome);
  els.dExpense.innerText = formatDashboardAmount(totalExpenses);
  els.dSavings.innerText = formatDashboardAmount(savings);
  els.dSafe.innerText = formatDashboardAmount(safeToSpend);
  els.dIncome.title = `₹${totalIncome.toLocaleString("en-IN")}`;
  els.dExpense.title = `₹${totalExpenses.toLocaleString("en-IN")}`;
  els.dSavings.title = `₹${savings.toLocaleString("en-IN")}`;
  els.dSafe.title = `₹${safeToSpend.toLocaleString("en-IN")}`;
  const incomeTrend = document.getElementById("income-trend"); if (incomeTrend) incomeTrend.textContent = trendText(thisMonth.income, lastMonth.income);
  const expenseTrend = document.getElementById("expense-trend"); if (expenseTrend) expenseTrend.textContent = trendText(thisMonth.expense, lastMonth.expense);
  const savingsTrend = document.getElementById("savings-trend"); if (savingsTrend) savingsTrend.textContent = trendText(thisMonth.income - thisMonth.expense, lastMonth.income - lastMonth.expense);
  const safeLabel = document.getElementById("display-safe-label");
  if (safeLabel) {
    safeLabel.textContent = overBudgetBy > 0
      ? `Over budget by ₹${formatDashboardAmount(overBudgetBy)} this week`
      : "available this week";
    safeLabel.classList.toggle("text-rose-600", overBudgetBy > 0);
    safeLabel.classList.toggle("text-gray-500", overBudgetBy === 0);
  }
}

// --- Render Transaction List ---
function renderTransactions() {
  els.listContainer.innerHTML = "";

  const recentTxns = [...transactions]
    .sort((a, b) => isNewest ? b.date - a.date : a.date - b.date)
    .slice(0, 5);

  recentTxns.forEach((txn) => {
    const isIncome = txn.amount > 0;
    const sign = isIncome ? "+" : "-";
    const amtColor = isIncome ? "text-emerald-600" : "text-gray-900";
    const formattedDate = window.timeAgo(txn.date);

    const item = document.createElement("div");
    const compactRows = window.ExpenseFlowLocal?.get("settings", {})["setting-1"] === true;
    item.className =
      `transaction-row ${compactRows ? "p-2" : "p-4"} flex items-center justify-between transition-colors animate-fade-in group hover:bg-gray-50`;
    item.innerHTML = `
            <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-${txn.color}-50 text-${txn.color}-500 flex items-center justify-center">
                    <i class="fas ${txn.icon}"></i>
                </div>
                <div>
                    <p class="font-bold text-sm text-gray-900">${txn.title}</p>
                    <p class="text-xs text-gray-400">${formattedDate}</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <span class="font-bold text-sm ${amtColor}">${sign}₹${formatDashboardAmount(Math.abs(txn.amount))}</span>
                <button type="button" aria-label="Delete ${txn.title}" title="Delete ${txn.title}" class="dash-del-btn text-gray-500 hover:text-rose-600 transition opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 p-2" data-id="${txn.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    els.listContainer.appendChild(item);
  });

  document.querySelectorAll(".dash-del-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(e.currentTarget.dataset.id);
      const txn = transactions.find((t) => t.id === id);
      if (txn && confirm("Delete this transaction?")) {
        transactions = transactions.filter((t) => t.id !== id);
        saveTransactions();
        renderTransactions();
        updateStats();
        renderBudgetBars();

        const notifications =
          JSON.parse(localStorage.getItem("expenseFlow_notifications")) || [];
        const notif = {
          id: Date.now(),
          title: "Transaction Deleted",
          description: `You deleted ${txn.title} (₹${Math.abs(txn.amount)}).`,
          category: txn.category,
          timestamp: Date.now(),
          isNew: true,
        };
        notifications.unshift(notif);
        localStorage.setItem(
          "expenseFlow_notifications",
          JSON.stringify(notifications),
        );
        if (typeof showToast === "function") showToast(notif);
        if (typeof renderNotifications === "function") renderNotifications();
        if (typeof window.updateNotifDot === "function")
          window.updateNotifDot();

        if (
          typeof window.initTransactionsPage === "function" &&
          document.getElementById("transactions-tbody")
        ) {
          window.initTransactionsPage();
        }
      }
    });
  });
}

// --- Render Budget Progress Bars ---
function renderBudgetBars() {
  els.budgetContainer.innerHTML = "";

  // 1. Calculate spending per category (expenses only)
  const categorySpend = {};
  const nowDate = new Date();
  const monthStart = new Date(nowDate.getFullYear(), nowDate.getMonth(), 1).getTime();
  const now = Date.now();
  transactions.forEach((t) => {
    if (t.amount < 0 && Number(t.date) >= monthStart && Number(t.date) <= now) {
      categorySpend[t.category] =
        (categorySpend[t.category] || 0) + Math.abs(t.amount);
    }
  });

  // 2. Generate bars for top categories
  const savedBudgets = window.ExpenseFlowLocal?.get("budgets", null);
  const categoriesToShow = Array.isArray(savedBudgets) && savedBudgets.length
    ? savedBudgets.map((budget) => budget.category)
    : ["Food & Dining", "Transportation", "Entertainment"];

  categoriesToShow.forEach((cat) => {
    const spent = categorySpend[cat] || 0;
    const savedLimit = savedBudgets?.find((budget) => budget.category === cat)?.limit;
    const limit = Number(savedLimit || categoryLimits[cat] || 0);
    if (limit <= 0) return;
    const percent = Math.min((spent / limit) * 100, 100);
    const overBy = Math.max(0, spent - limit);

    let barColor = "indigo";
    if (percent > 50) barColor = "yellow";
    if (percent > 85) barColor = "red";

    const spentText = formatDashboardAmount(spent);
    const limitText = formatDashboardAmount(limit);
    const overText = overBy > 0 ? ` · Over by ₹${formatDashboardAmount(overBy)}` : "";
    const amountColor = overBy > 0 ? "text-rose-700" : "text-gray-900";
    const fullAmount = `₹${formatDashboardAmount(spent)} spent of ₹${formatDashboardAmount(limit)}`;

    const barHTML = `
            <div>
                <div class="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs font-semibold mb-1.5">
                    <span class="text-gray-600">${cat}</span>
                    <span class="text-right ${amountColor}" title="${fullAmount}">₹${spentText} / ₹${limitText}${overText}</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2" role="progressbar" aria-label="${cat} budget used" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(Math.round(percent), 100)}">
                    <div class="bg-${barColor}-500 h-2 rounded-full transition-all duration-1000 ease-out" style="width: ${percent}%"></div>
                </div>
            </div>
        `;
    els.budgetContainer.insertAdjacentHTML("beforeend", barHTML);
  });
}
window.refreshExpenseFlowDashboard = () => { updateStats(); renderTransactions(); renderBudgetBars(); };

/* =========================================
   4. EVENT LISTENERS
   ========================================= */

// --- Profile Dropdown Toggle ---
els.profileBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = els.profileDropdown.classList.toggle("hidden") === false;
  els.profileBtn.setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (e) => {
  if (
    !els.profileBtn.contains(e.target) &&
    !els.profileDropdown.contains(e.target)
  ) {
    els.profileDropdown.classList.add("hidden");
    els.profileBtn.setAttribute("aria-expanded", "false");
  }
});
els.profileBtn.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    els.profileDropdown.classList.add("hidden");
    els.profileBtn.setAttribute("aria-expanded", "false");
    els.profileBtn.focus();
  }
});

// --- Modal Logic ---
let previousFocus = null;
let editingTransactionId = null;
let previousBodyOverflow = "";
const toggleModal = (show) => {
  if (show) {
    previousFocus = document.activeElement;
    previousBodyOverflow = document.body.style.overflow;
    els.modal.classList.remove("hidden");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const amtInput = document.getElementById("inp-amount");
    if (els.inpDate && !els.inpDate.value) els.inpDate.value = new Date().toISOString().slice(0, 10);
    if (amtInput) amtInput.focus();
  } else {
    els.modal.classList.add("hidden");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    if (previousFocus) {
      previousFocus.focus();
      previousFocus = null;
    } else {
      const active = document.activeElement;
      if (active) active.blur();
    }
  }
};
function openTransactionEditor(id) {
  const txn = transactions.find((item) => Number(item.id) === Number(id));
  if (!txn) return;
  editingTransactionId = txn.id;
  const income = txn.amount > 0;
  const radio = document.querySelector(`input[name="txn-type"][value="${income ? "income" : "expense"}"]`);
  if (radio) radio.checked = true;
  updateFormCategories();
  if (![...els.inpCategory.options].some((option) => option.value === txn.category)) {
    const option = document.createElement("option"); option.value = txn.category; option.textContent = txn.category; els.inpCategory.append(option);
  }
  els.inpAmount.value = Math.abs(Number(txn.amount));
  els.inpCategory.value = txn.category;
  els.inpNote.value = txn.title || "";
  if (els.inpDate) els.inpDate.value = new Date(Number(txn.date)).toISOString().slice(0, 10);
  const title = document.getElementById("modal-title");
  const submit = document.getElementById("modal-submit-btn");
  if (title) title.textContent = "Edit Transaction";
  if (submit) submit.textContent = "Save Changes";
  toggleModal(true);
}
els.addBtn.addEventListener("click", () => {
  editingTransactionId = null;
  els.form.reset();
  const title = document.getElementById("modal-title");
  const submit = document.getElementById("modal-submit-btn");
  if (title) title.textContent = "Add Transaction";
  if (submit) submit.textContent = "Save Transaction";
  updateFormCategories();
  if (els.inpDate) els.inpDate.value = new Date().toISOString().slice(0, 10);
  toggleModal(true);
});
els.closeBtn.addEventListener("click", () => toggleModal(false));
els.backdrop.addEventListener("click", (e) => {
  if (e.target === els.backdrop || e.target.id === "modal-backdrop") {
    toggleModal(false);
  }
});
window.addEventListener("keydown", (e) => {
  if (!els.modal.classList.contains("hidden")) {
    if (e.key === "Escape") {
      toggleModal(false);
      return;
    }
    if (e.key === "Tab") {
      const focusable = els.modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
});

// --- Dynamic Modal Categories ---
const updateFormCategories = () => {
  if (!els.inpCategory) return;
  const isExpense =
    document.querySelector('input[name="txn-type"]:checked')?.value !==
    "income";

  const defaults = isExpense
    ? ["Food & Dining", "Transportation", "Entertainment", "Shopping", "Bills & Utilities"]
    : ["Refund", "Cash Income", "Subscription Cancellation"];
  const custom = window.ExpenseFlowLocal?.get("categories", []);
  const values = [...new Set([...defaults, ...(Array.isArray(custom) ? custom : [])])];
  els.inpCategory.innerHTML = values.map((value) => `<option value="${window.ExpenseFlowLocal?.escape(value) || value}">${window.ExpenseFlowLocal?.escape(value) || value}</option>`).join("");
};

document.querySelectorAll('input[name="txn-type"]').forEach((radio) => {
  radio.addEventListener("change", updateFormCategories);
});
updateFormCategories(); // Initialize

// --- Form Submit (Add Transaction) ---
els.inpAmount.addEventListener("input", () => {
  els.inpAmount.setCustomValidity("");
});

els.form.addEventListener("submit", (e) => {
  e.preventDefault();

  const amountVal = parseFloat(els.inpAmount.value);
  const category = els.inpCategory.value;
  const note = els.inpNote.value || category;

  const txnTypeInput = document.querySelector('input[name="txn-type"]:checked');
  const txnType = txnTypeInput ? txnTypeInput.value : "expense";

  if (!Number.isFinite(amountVal) || amountVal <= 0) {
    els.inpAmount.setCustomValidity("Enter a valid amount greater than ₹0.");
    els.inpAmount.reportValidity();
    els.inpAmount.focus();
    return;
  }

  const amount =
    txnType === "expense" ? -Math.abs(amountVal) : Math.abs(amountVal);
  const typeLabel = txnType === "expense" ? "expense" : "income";

  const dateValue = els.inpDate?.value || new Date().toISOString().slice(0, 10);
  const [year, month, day] = dateValue.split("-").map(Number);
  const transactionDate = new Date(year, month - 1, day, 12).getTime();
  const existing = editingTransactionId ? transactions.find((item) => item.id === editingTransactionId) : null;
  const newTxn = {
    ...(existing || {}),
    id: existing ? existing.id : Date.now(),
    title: note,
    subtitle: existing?.subtitle || "Manual entry",
    category: category,
    amount: amount,
    date: transactionDate,
    icon: categoryConfig[category]
      ? categoryConfig[category].icon
      : "fa-receipt",
    color: categoryConfig[category] ? categoryConfig[category].color : "gray",
    transactionType: existing?.transactionType || "bank",
  };

  if (existing) transactions = transactions.map((item) => item.id === existing.id ? newTxn : item);
  else transactions.unshift(newTxn);
  saveTransactions();
  if (!existing && typeof window.checkLocalBudgetAlerts === "function") window.checkLocalBudgetAlerts();

      const notifications =
    JSON.parse(localStorage.getItem("expenseFlow_notifications")) || [];
  const newNotif = {
    id: Date.now(),
    title: existing ? "Transaction Updated" : "New Transaction Added",
    description: `${existing ? "Updated" : "Added"} a ${category} ${typeLabel} of ₹${Math.abs(amount)}.`,
    category: category,
    timestamp: Date.now(),
    isNew: true,
  };
  notifications.unshift(newNotif);
  localStorage.setItem(
    "expenseFlow_notifications",
    JSON.stringify(notifications),
  );

  if (typeof showToast === "function") showToast(newNotif);
  if (typeof renderNotifications === "function") renderNotifications();
  if (typeof window.updateNotifDot === "function") window.updateNotifDot();

  updateStats();
  renderTransactions();
  renderBudgetBars();

  if (
    typeof window.renderTransactionsTable === "function" &&
    document.getElementById("transactions-tbody")
  ) {
    window.renderTransactionsTable();
  }

  els.form.reset();
  editingTransactionId = null;
  const modalTitle = document.getElementById("modal-title");
  const submitButton = document.getElementById("modal-submit-btn");
  if (modalTitle) modalTitle.textContent = "Add Transaction";
  if (submitButton) submitButton.textContent = "Save Transaction";
  toggleModal(false);
});

// --- Filter Button (Reverse Sort) ---
let isNewest = true;
els.filterBtn.addEventListener("click", () => {
  isNewest = !isNewest;
  if (isNewest) {
    transactions.sort((a, b) => b.date - a.date);
  } else {
    transactions.sort((a, b) => a.date - b.date);
  }
  renderTransactions();
  els.filterBtn.innerText = isNewest ? "Filter (Newest)" : "Filter (Oldest)";
});

// --- Notification Button ---
// Handled via standard link to Details/Notifications.html

// --- Logout Logic ---
const handleLogout = () => {
  if (confirm("Are you sure you want to logout?")) {
    window.location.href = "login.html";
  }
};
els.sidebarLogout.addEventListener("click", handleLogout);
els.dropdownLogout.addEventListener("click", handleLogout);

// Subscription reminders are rendered from local browser records.

/* =========================================
   5. TOAST & NOTIFICATION SYSTEM
   ========================================= */
window.updateNotifDot = function () {
  const notifDot = document.getElementById("notif-dot");
  if (notifDot) {
    const notifs =
      JSON.parse(localStorage.getItem("expenseFlow_notifications")) || [];
    const hasNew = notifs.some((n) => n.isNew);
    if (hasNew) {
      notifDot.classList.remove("hidden");
    } else {
      notifDot.classList.add("hidden");
    }
  }
};

function showToast(notif) {
  // Remove existing toast if any
  const existingToast = document.getElementById("expenseflow-toast");
  if (existingToast) existingToast.remove();

  const toast = document.createElement("div");
  toast.id = "expenseflow-toast";
  toast.className =
    "fixed bottom-8 right-8 z-[100] bg-white border-l-4 border-indigo-500 rounded-xl shadow-2xl p-4 flex items-start gap-4 cursor-pointer transform translate-y-[150%] opacity-0 transition-all duration-500 max-w-sm w-full";

  toast.innerHTML = `
        <div class="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600">
            <i class="fas fa-bell"></i>
        </div>
        <div class="flex-1">
            <h4 class="text-sm font-bold text-gray-900">${notif.title}</h4>
            <p class="text-[12px] text-gray-500 mt-1 line-clamp-2">${notif.description}</p>
        </div>
        <button class="text-gray-400 hover:text-gray-600 transition p-1" onclick="event.stopPropagation(); this.closest('#expenseflow-toast').remove();">
            <i class="fas fa-times"></i>
        </button>
    `;

  // Click to redirect
  toast.addEventListener("click", () => {
    window.location.hash = "#notifications";
  });

  document.body.appendChild(toast);

  // Trigger animation in
  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-[150%]", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-100");
  });

  // Auto dismiss
  setTimeout(() => {
    if (document.body.contains(toast)) {
      toast.classList.remove("translate-y-0", "opacity-100");
      toast.classList.add("translate-y-[150%]", "opacity-0");
      setTimeout(() => toast.remove(), 500);
    }
  }, 5000);
}

/* =========================================
   6. INITIALIZATION
   ========================================= */
// Run on load
updateStats();
renderTransactions();
renderBudgetBars();
if (typeof window.updateNotifDot === "function") {
  window.updateNotifDot();
}

/* =========================================
   7. PAGE FRAGMENT LOGIC
   ========================================= */
window.initNotifications = function () {
  const markReadBtn = document.getElementById("mark-read-btn");
  const feedContainer = document.getElementById("notifications-feed");
  const emptyState = document.getElementById("empty-state");

  if (!feedContainer) return; // safety

  let notifs =
    JSON.parse(localStorage.getItem("expenseFlow_notifications")) || [];

  // Category Config for Colors and Icons (reusing the same object or defining here if needed)
  const categoryConfigLocal = {
    "Food & Dining": {
      color: "orange",
      icon: "fa-utensils",
    },
    Transportation: {
      color: "blue",
      icon: "fa-bus",
    },
    Entertainment: {
      color: "red",
      icon: "fa-ticket-alt",
    },
    Shopping: {
      color: "purple",
      icon: "fa-shopping-bag",
    },
    "Bills & Utilities": {
      color: "green",
      icon: "fa-file-invoice-dollar",
    },
    Refund: {
      color: "emerald",
      icon: "fa-undo",
    },
    "Cash Income": {
      color: "emerald",
      icon: "fa-money-bill-wave",
    },
    "Subscription Cancellation": {
      color: "emerald",
      icon: "fa-ban",
    },
  };

  function renderNotifications() {
    feedContainer.innerHTML = "";

    if (notifs.length === 0) {
      emptyState.classList.remove("hidden");
      emptyState.classList.add("flex");
      if (markReadBtn) markReadBtn.classList.add("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    emptyState.classList.remove("flex");

    const hasNew = notifs.some((n) => n.isNew);
    if (markReadBtn) {
      if (hasNew) markReadBtn.classList.remove("hidden");
      else markReadBtn.classList.add("hidden");
    }

    notifs.sort((a, b) => b.id - a.id);

    notifs.forEach((notif) => {
      const conf = categoryConfigLocal[notif.category] || {
        color: "gray",
        icon: "fa-bell",
      };

      const card = document.createElement("div");
      // Using transition-transform for hover effect
      card.className = `notif-card p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4 mb-4 relative transition-transform hover:-translate-y-1 hover:shadow-md ${notif.isNew ? "bg-indigo-50/50" : "bg-white"}`;

      card.innerHTML = `
                <div class="w-12 h-12 rounded-full bg-${conf.color}-100 text-${conf.color}-500 flex items-center justify-center flex-shrink-0 text-lg">
                    <i class="fas ${conf.icon}"></i>
                </div>
                <div class="flex-1 pr-6">
                    <div class="flex justify-between items-start flex-col sm:flex-row">
                        <h3 class="font-bold text-gray-900 ${notif.isNew ? "text-indigo-900" : ""}">${notif.title}</h3>
                        <span class="text-xs text-gray-400 font-medium whitespace-nowrap sm:mt-0 mt-2">${window.timeAgo(notif.timestamp)}</span>
                    </div>
                    <p class="text-sm text-gray-600 mt-1 leading-relaxed">${notif.description}</p>
                </div>
                ${notif.isNew ? '<span class="absolute top-6 right-5 w-2.5 h-2.5 bg-indigo-500 rounded-full shadow-sm"></span>' : ""}
            `;
      feedContainer.appendChild(card);
    });
  }

  renderNotifications();

  if (markReadBtn) {
    // Clone button to strip any old listeners from previous router loads
    const newBtn = markReadBtn.cloneNode(true);
    markReadBtn.parentNode.replaceChild(newBtn, markReadBtn);
    newBtn.addEventListener("click", () => {
      notifs = notifs.map((n) => ({
        ...n,
        isNew: false,
      }));
      localStorage.setItem("expenseFlow_notifications", JSON.stringify(notifs));
      renderNotifications();
      if (typeof window.updateNotifDot === "function") {
        window.updateNotifDot();
      }
    });
  }
};

/* =========================================
   8. MOBILE NAVIGATION LOGIC
   ========================================= */
(function () {
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mainSidebar = document.getElementById("main-sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  let isMenuOpen = false;

  if (!hamburgerBtn || !mainSidebar || !sidebarBackdrop) return;

  const hamburgerIcon = hamburgerBtn.querySelector("i");
  const syncSidebarAvailability = () => {
    mainSidebar.inert = window.innerWidth < 768 && !isMenuOpen;
  };
  syncSidebarAvailability();

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    hamburgerBtn.setAttribute("aria-expanded", String(isMenuOpen));
    hamburgerBtn.setAttribute("aria-label", isMenuOpen ? "Close navigation menu" : "Open navigation menu");

    if (isMenuOpen) {
      syncSidebarAvailability();
      mainSidebar.classList.remove("-translate-x-full");
      sidebarBackdrop.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
      setTimeout(() => {
        sidebarBackdrop.classList.remove("opacity-0");
        sidebarBackdrop.classList.add("opacity-100");
      }, 10);

      if (hamburgerIcon) {
        hamburgerIcon.classList.remove("fa-bars");
        hamburgerIcon.classList.add("fa-times");
      }
      const firstLink = mainSidebar.querySelector("nav a");
      if (firstLink) firstLink.focus();
    } else {
      mainSidebar.classList.add("-translate-x-full");
      sidebarBackdrop.classList.remove("opacity-100");
      sidebarBackdrop.classList.add("opacity-0");
      document.body.classList.remove("overflow-hidden");
      syncSidebarAvailability();
      hamburgerBtn.focus();

      if (hamburgerIcon) {
        hamburgerIcon.classList.remove("fa-times");
        hamburgerIcon.classList.add("fa-bars");
      }

      setTimeout(() => {
        sidebarBackdrop.classList.add("hidden");
      }, 300);
    }
  }

  hamburgerBtn.addEventListener("click", toggleMenu);
  sidebarBackdrop.addEventListener("click", toggleMenu);
  window.addEventListener("resize", syncSidebarAvailability);
  window.addEventListener("keydown", (event) => {
    if (!isMenuOpen) return;
    if (event.key === "Escape") {
      toggleMenu();
      return;
    }
    if (event.key === "Tab") {
      const focusable = mainSidebar.querySelectorAll('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Close on link click (mobile only)
  const navLinks = mainSidebar.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768 && isMenuOpen) {
        toggleMenu();
      }
    });
  });
})();

/* =========================================
   9. TRANSACTIONS PAGE LOGIC
   ========================================= */
window.initTransactionsPage = function () {
  const tbody = document.getElementById("transactions-tbody");
  const searchInput = document.getElementById("txn-search-input");
  const macroFilterBtns = document.querySelectorAll(".macro-filter-btn");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const emptyState = document.getElementById("txn-empty-state");
  const bulkToolbar = document.getElementById("bulk-actions-toolbar");
  const selectAllCb = document.getElementById("select-all-cb");
  const selectedCountSpan = document.getElementById("selected-count");
  const bulkDeleteBtn = document.getElementById("bulk-delete-btn");
  const closeBulkBtn = document.getElementById("close-bulk-btn");
  const paginationInfo = document.getElementById("pagination-info");
  const pageNumbersContainer = document.getElementById("page-numbers");
  const pagePrev = document.getElementById("page-prev");
  const pageNext = document.getElementById("page-next");
  const listViewButton = document.getElementById("txn-list-view-btn");
  const gridViewButton = document.getElementById("txn-grid-view-btn");

  // Header buttons
  const newTxnBtn = document.getElementById("new-txn-btn");
  const addPolicyBtn = document.getElementById("add-policy-btn");
  const addPolicySection = document.getElementById("add-policy-section");
  const closePolicyBtn = document.getElementById("close-policy-btn");
  const resetFiltersLink = document.getElementById("reset-filters-link");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");

  let currentMacroFilter = "all";
  let currentFilter = "all";
  let searchQuery = "";
  let currentDateRange = "month";
  let currentCategory = "all";
  let currentPage = 1;
  const itemsPerPage = 8;
  let selectedIds = new Set();
  let filteredData = [];
  let transactionView = window.ExpenseFlowLocal?.get("transaction-view", "list") || "list";

  if (!tbody) return;
  const table = tbody.closest("table");
  let grid = document.getElementById("transactions-grid-view");
  if (!grid && table) { grid = document.createElement("div"); grid.id = "transactions-grid-view"; grid.className = "hidden grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4"; table.parentElement.insertBefore(grid, table); }
  const setView = (view) => {
    transactionView = view; window.ExpenseFlowLocal?.set("transaction-view", view);
    if (table) table.classList.toggle("hidden", view === "grid");
    if (grid) grid.classList.toggle("hidden", view !== "grid");
    [[listViewButton, "list"], [gridViewButton, "grid"]].forEach(([button, key]) => { if (!button) return; const active = key === view; button.setAttribute("aria-pressed", String(active)); button.classList.toggle("text-indigo-600", active); button.classList.toggle("bg-indigo-50", active); button.classList.toggle("text-gray-500", !active); });
  };
  listViewButton?.addEventListener("click", () => setView("list"));
  gridViewButton?.addEventListener("click", () => setView("grid"));
  setView(transactionView);

  // --- Event Delegation on tbody for row checks and delete action ---
  tbody.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".delete-btn");
    const editBtn = e.target.closest(".edit-btn");
    const rowCb = e.target.closest(".row-cb");
    const tr = e.target.closest("tr");

    if (deleteBtn) {
      e.stopPropagation();
      const id = parseInt(deleteBtn.dataset.id);
      if (confirm("Delete this transaction?")) {
        const txn = transactions.find((t) => t.id === id);
        transactions = transactions.filter((t) => t.id !== id);
        if (typeof saveTransactions === "function") saveTransactions();
        renderTable();

        if (txn) {
          const notifications =
            JSON.parse(localStorage.getItem("expenseFlow_notifications")) || [];
          const notif = {
            id: Date.now(),
            title: "Transaction Deleted",
            description: `You deleted ${txn.title} (₹${Math.abs(txn.amount)}).`,
            category: txn.category,
            timestamp: Date.now(),
            isNew: true,
          };
          notifications.unshift(notif);
          localStorage.setItem(
            "expenseFlow_notifications",
            JSON.stringify(notifications),
          );
          if (typeof showToast === "function") showToast(notif);
          if (typeof renderNotifications === "function") renderNotifications();
          if (typeof window.updateNotifDot === "function")
            window.updateNotifDot();
        }

        if (typeof renderTransactions === "function") {
          renderTransactions();
          updateStats();
          renderBudgetBars();
        }
      }
      return;
    }

    if (editBtn) {
      e.stopPropagation();
      openTransactionEditor(editBtn.dataset.id);
      return;
    }

    if (rowCb) {
      return;
    }

    if (tr) {
      if (
        e.target.tagName !== "INPUT" &&
        e.target.tagName !== "BUTTON" &&
        !e.target.closest("button")
      ) {
        const cb = tr.querySelector(".row-cb");
        if (cb) {
          cb.checked = !cb.checked;
          cb.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
    }
  });

  tbody.addEventListener("change", (e) => {
    const rowCb = e.target.closest(".row-cb");
    if (rowCb) {
      const id = parseInt(rowCb.dataset.id);
      if (rowCb.checked) selectedIds.add(id);
      else selectedIds.delete(id);
      rowCb.closest("tr")?.classList.toggle("transaction-selected", rowCb.checked);
      updateBulkToolbar();
      updateSelectAllState();
    }
  });
  if (grid) grid.addEventListener("click", (event) => {
    const edit = event.target.closest(".edit-btn"); const remove = event.target.closest(".delete-btn");
    if (edit) { openTransactionEditor(edit.dataset.id); return; }
    if (remove && confirm("Delete this transaction?")) { const id = Number(remove.dataset.id); transactions = transactions.filter((item) => Number(item.id) !== id); saveTransactions(); renderTable(); updateStats(); renderTransactions(); renderBudgetBars(); }
  });

  // --- Wiring Buttons ---
  if (newTxnBtn) {
    newTxnBtn.addEventListener("click", () => {
      if (typeof toggleModal === "function") toggleModal(true);
    });
  }

  if (addPolicyBtn && addPolicySection && closePolicyBtn) {
    addPolicyBtn.addEventListener("click", () => {
      addPolicySection.classList.remove("hidden");
    });
    closePolicyBtn.addEventListener("click", () => {
      addPolicySection.classList.add("hidden");
    });
  }

  const resetFilters = () => {
      if (searchInput) searchInput.value = "";
      searchQuery = "";
      currentDateRange = "all";
      currentCategory = "all";
      const dateLabel = document.getElementById("txn-date-filter-label");
      if (dateLabel) dateLabel.textContent = "All Dates";
      currentMacroFilter = "all";
      macroFilterBtns.forEach((btn) => {
        const active = btn.dataset.macroFilter === "all";
        btn.classList.toggle("active", active);
        btn.classList.toggle("bg-indigo-100", active);
        btn.classList.toggle("border-indigo-300", active);
        btn.classList.toggle("text-indigo-700", active);
        btn.classList.toggle("bg-gray-100", !active);
        btn.classList.toggle("border-gray-300", !active);
        btn.classList.toggle("text-gray-700", !active);
        const icon = btn.querySelector("i");
        if (icon) {
          icon.classList.toggle("text-indigo-600", active);
          icon.classList.toggle("text-gray-600", !active);
        }
      });
      filterTabs.forEach((t) =>
        t.classList.remove(
          "active",
          "bg-indigo-100",
          "border-indigo-400",
          "text-indigo-700",
          "bg-gray-50",
          "border-gray-200",
          "text-gray-700",
        ),
      );
      filterTabs.forEach((t) => {
        if (t.dataset.filter === "all") {
          t.classList.add(
            "active",
            "bg-indigo-100",
            "border-indigo-400",
            "text-indigo-700",
          );
        } else {
          t.classList.add("bg-gray-50", "border-gray-200", "text-gray-700");
        }
      });
      currentFilter = "all";
      currentPage = 1;
      renderTable();
  };
  [resetFiltersLink, clearFiltersBtn].filter(Boolean).forEach((button) => {
    button.addEventListener("click", resetFilters);
  });

  const dateFilterBtn = document.getElementById("txn-date-filter-btn");
  if (dateFilterBtn) dateFilterBtn.addEventListener("click", () => {
    currentDateRange = currentDateRange === "month" ? "all" : "month";
    const label = document.getElementById("txn-date-filter-label");
    if (label) label.textContent = currentDateRange === "month" ? "This Month" : "All Dates";
    currentPage = 1; renderTable();
  });

  const categoryFilterBtn = document.getElementById("txn-category-filter-btn");
  if (categoryFilterBtn) categoryFilterBtn.addEventListener("click", () => {
    const categories = [...new Set(transactions.map((item) => item.category).filter(Boolean))];
    const choice = prompt(`Filter by category (enter a number, or 0 for all):\n0. All categories\n${categories.map((name, index) => `${index + 1}. ${name}`).join("\n")}`);
    if (choice === null) return;
    const index = Number(choice);
    if (Number.isInteger(index) && index >= 0 && index <= categories.length) {
      currentCategory = index === 0 ? "all" : categories[index - 1];
      categoryFilterBtn.innerHTML = `<i class="fas fa-sliders-h text-gray-400"></i> ${currentCategory === "all" ? "Filters" : window.ExpenseFlowLocal.escape(currentCategory)}`;
      currentPage = 1; renderTable();
    }
  });

  const exportRows = (items) => {
    const rows = [["Date", "Description", "Details", "Category", "Source", "Amount"]];
    items.forEach((item) => rows.push([new Date(Number(item.date)).toLocaleDateString("en-IN"), item.title, item.subtitle || "", item.category, item.transactionType || "manual", item.amount]));
    window.ExpenseFlowLocal.downloadCsv("expenseflow-transactions.csv", rows);
  };
  const exportBtn = document.getElementById("txn-export-btn");
  if (exportBtn) exportBtn.addEventListener("click", () => exportRows(filteredData));
  const bulkExportBtn = document.getElementById("bulk-export-btn");
  if (bulkExportBtn) bulkExportBtn.addEventListener("click", () => exportRows(transactions.filter((item) => selectedIds.has(item.id))));
  const bulkCategorizeBtn = document.getElementById("bulk-categorize-btn");
  if (bulkCategorizeBtn) bulkCategorizeBtn.addEventListener("click", () => {
    if (!selectedIds.size) return;
    const category = prompt("Enter a category to apply to the selected transactions:");
    if (!category?.trim()) return;
    const count = selectedIds.size;
    transactions = transactions.map((item) => selectedIds.has(item.id) ? { ...item, category: category.trim() } : item);
    selectedIds.clear(); saveTransactions(); renderTable(); updateBulkToolbar();
    renderTransactions(); updateStats(); renderBudgetBars();
    window.ExpenseFlowLocal.notify("Transactions categorized", `Updated ${count} selected item(s).`, category.trim());
  });

  // Local document reminders keep metadata only. The selected file is not uploaded or scanned.
  const uploadArea = document.getElementById("upload-area");
  const fileInput = document.getElementById("file-input");
  const fileNameLabel = document.getElementById("policy-file-name");
  let selectedFileName = "";
  const policyList = document.getElementById("saved-policies");
  const renderPolicies = () => {
    if (!policyList) return;
    const policies = window.ExpenseFlowLocal.get("policy-reminders", []);
    policyList.innerHTML = policies.map((item) => `<div class="flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-lg p-3 text-sm"><span class="min-w-0 truncate"><strong>${window.ExpenseFlowLocal.escape(item.name)}</strong>${item.dueDate ? ` · Due ${window.ExpenseFlowLocal.escape(item.dueDate)}` : ""}${item.fileName ? ` · ${window.ExpenseFlowLocal.escape(item.fileName)}` : ""}</span><button type="button" class="policy-delete-btn text-rose-600" data-id="${window.ExpenseFlowLocal.escape(item.id)}" aria-label="Delete reminder">Delete</button></div>`).join("");
  };
  if (uploadArea && fileInput) {
    uploadArea.addEventListener("click", (event) => { if (event.target !== fileInput) fileInput.click(); });
    fileInput.addEventListener("click", (event) => event.stopPropagation());
    fileInput.addEventListener("change", () => { selectedFileName = fileInput.files?.[0]?.name || ""; if (fileNameLabel) fileNameLabel.textContent = selectedFileName ? `Selected locally: ${selectedFileName}` : ""; });
    uploadArea.addEventListener("dragover", (event) => { event.preventDefault(); uploadArea.classList.add("ring-2", "ring-indigo-400"); });
    uploadArea.addEventListener("dragleave", () => uploadArea.classList.remove("ring-2", "ring-indigo-400"));
    uploadArea.addEventListener("drop", (event) => { event.preventDefault(); uploadArea.classList.remove("ring-2", "ring-indigo-400"); const file = event.dataTransfer.files?.[0]; if (file) { selectedFileName = file.name; if (fileNameLabel) fileNameLabel.textContent = `Selected locally: ${file.name}`; } });
  }
  const savePolicyBtn = document.getElementById("save-policy-btn");
  if (savePolicyBtn) savePolicyBtn.addEventListener("click", () => {
    const nameInput = document.getElementById("policy-name");
    const dueInput = document.getElementById("policy-due-date");
    if (!nameInput.value.trim()) { nameInput.focus(); nameInput.reportValidity?.(); window.alert("Enter a policy or loan name first."); return; }
    const policies = window.ExpenseFlowLocal.get("policy-reminders", []);
    policies.unshift({ id: window.ExpenseFlowLocal.id(), name: nameInput.value.trim(), dueDate: dueInput.value, fileName: selectedFileName, createdAt: Date.now() });
    if (window.ExpenseFlowLocal.set("policy-reminders", policies)) { nameInput.value = ""; dueInput.value = ""; selectedFileName = ""; if (fileNameLabel) fileNameLabel.textContent = ""; renderPolicies(); }
  });
  if (policyList) {
    policyList.addEventListener("click", (event) => { const btn = event.target.closest(".policy-delete-btn"); if (!btn) return; window.ExpenseFlowLocal.set("policy-reminders", window.ExpenseFlowLocal.get("policy-reminders", []).filter((item) => String(item.id) !== btn.dataset.id)); renderPolicies(); });
    renderPolicies();
  }

  // --- Macro Filters (Bank/UPI/AI) ---
  macroFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMacroFilter = btn.dataset.macroFilter;

      // Remove active styles from all macro tabs
      macroFilterBtns.forEach((b) => {
        b.classList.remove(
          "active",
          "bg-indigo-100",
          "border-indigo-300",
          "text-indigo-700",
        );
        b.classList.add("bg-gray-100", "border-gray-300", "text-gray-700");
        const icon = b.querySelector("i");
        if (icon) {
          icon.classList.remove("text-indigo-600");
          icon.classList.add("text-gray-600");
        }
      });

      // Apply active styles to clicked tab
      btn.classList.add(
        "active",
        "bg-indigo-100",
        "border-indigo-300",
        "text-indigo-700",
      );
      btn.classList.remove("bg-gray-100", "border-gray-300", "text-gray-700");
      const icon = btn.querySelector("i");
      if (icon) {
        icon.classList.remove("text-gray-600");
        icon.classList.add("text-indigo-600");
      }

      currentPage = 1;
      renderTable();
    });
  });

  // --- Rendering Logic ---
  function renderTable() {
    window.renderTransactionsTable = renderTable;
    if (clearFiltersBtn) {
      const hasActiveFilters = searchQuery.trim() !== "" || currentFilter !== "all" || currentMacroFilter !== "all" || currentDateRange !== "all" || currentCategory !== "all";
      clearFiltersBtn.classList.toggle("hidden", !hasActiveFilters);
    }
    filteredData = transactions.filter((txn) => {
      const isMacroMatch =
        currentMacroFilter === "all" ||
        txn.transactionType === currentMacroFilter ||
        (!txn.transactionType && currentMacroFilter === "bank") ||
        (txn.transactionType === "expense" && currentMacroFilter === "bank");
      const isIncome = txn.amount > 0;
      const matchesFilter =
        currentFilter === "all" ||
        (currentFilter === "income" && isIncome) ||
        (currentFilter === "expense" && !isIncome);

      const q = searchQuery.toLowerCase();
      const matchesSearch =
        txn.title.toLowerCase().includes(q) ||
        (txn.subtitle && txn.subtitle.toLowerCase().includes(q)) ||
        txn.category.toLowerCase().includes(q) ||
        txn.amount.toString().includes(q);

      const matchesCategory = currentCategory === "all" || txn.category === currentCategory;
      const txnDate = new Date(Number(txn.date));
      const today = new Date();
      const matchesDate = currentDateRange === "all" || (txnDate.getFullYear() === today.getFullYear() && txnDate.getMonth() === today.getMonth());
      return isMacroMatch && matchesFilter && matchesSearch && matchesCategory && matchesDate;
    });

    const totalItems = filteredData.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const paginatedData = filteredData.slice(startIndex, endIndex);

    tbody.innerHTML = "";
    if (grid) grid.innerHTML = "";

    if (paginatedData.length === 0) {
      tbody.parentElement.classList.add("hidden");
      emptyState.classList.remove("hidden");
      emptyState.classList.add("flex");
    } else {
      tbody.parentElement.classList.remove("hidden");
      emptyState.classList.add("hidden");
      emptyState.classList.remove("flex");

      paginatedData.forEach((txn, index) => {
        const isIncome = txn.amount > 0;
        const sign = isIncome ? "+" : "";
        const formattedAmt = `₹${formatDashboardAmount(Math.abs(txn.amount))}`;
        const amtColor = isIncome ? "text-emerald-600" : "text-rose-600";
        const rowStatus = "Completed";
        const isChecked = selectedIds.has(txn.id);

        const tr = document.createElement("tr");
        tr.className = `hover:bg-gray-50 transition-colors group cursor-pointer${isChecked ? " transaction-selected" : ""}`;
        tr.dataset.transactionType = txn.transactionType || "bank";
        tr.style.animation = `fade-in 0.3s ease-out ${index * 0.03}s forwards`;
        tr.style.opacity = "0";

        tr.innerHTML = `
                    <td class="px-6 py-4">
                        <input type="checkbox" aria-label="Select ${txn.title}" class="row-cb w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer transition" data-id="${txn.id}" ${isChecked ? "checked" : ""}>
                    </td>
                    <td class="px-6 py-4 text-gray-900 font-medium whitespace-nowrap">${window.timeAgo(txn.date)}</td>
                    <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                            <div class="inline-flex items-center justify-center w-10 h-10 bg-${txn.color}-100 rounded-xl shadow-sm">
                                <i class="fas ${txn.icon} text-${txn.color}-600"></i>
                            </div>
                            <div>
                                <p class="text-gray-900 font-bold">${txn.title}</p>
                                <p class="text-gray-600 text-sm">${txn.subtitle || "Transaction"}</p>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4">
                        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                            ${txn.category}
                        </span>
                    </td>
                    <td class="px-6 py-4">
                        <span class="inline-flex items-center gap-1.5 text-emerald-600 font-bold text-sm">
                            <i class="fas fa-check-circle text-xs"></i> ${rowStatus}
                        </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <span class="${amtColor} font-extrabold text-lg">${sign}${formattedAmt}</span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <div class="flex items-center justify-end gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                            <button type="button" aria-label="Edit ${txn.title}" class="edit-btn p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Edit ${txn.title}" data-id="${txn.id}"><i class="fas fa-pen"></i></button>
                            <button type="button" aria-label="Delete ${txn.title}" class="delete-btn p-2 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Delete ${txn.title}" data-id="${txn.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
        tbody.appendChild(tr);
        if (grid) { const card = document.createElement("article"); card.className = "rounded-xl border border-gray-200 bg-white p-4 shadow-sm"; card.innerHTML = `<div class="flex justify-between gap-3"><div><p class="font-bold text-gray-900">${window.ExpenseFlowLocal.escape(txn.title)}</p><p class="text-xs text-gray-500">${window.ExpenseFlowLocal.escape(txn.subtitle || "Transaction")} · ${window.timeAgo(txn.date)}</p></div><strong class="${amtColor}">${sign}${formattedAmt}</strong></div><div class="mt-3 flex items-center justify-between"><span class="rounded-full bg-indigo-50 px-2 py-1 text-xs text-indigo-700">${window.ExpenseFlowLocal.escape(txn.category)}</span><div class="flex gap-2"><button type="button" class="edit-btn px-2 py-1 text-xs text-indigo-600" data-id="${txn.id}">Edit</button><button type="button" class="delete-btn px-2 py-1 text-xs text-rose-600" data-id="${txn.id}">Delete</button></div></div>`; grid.append(card); }
      });
    }
    setView(transactionView);

    document.getElementById("pag-start").innerText =
      totalItems === 0 ? 0 : startIndex + 1;
    document.getElementById("pag-end").innerText = endIndex;
    document.getElementById("pag-total").innerText = totalItems;

    pageNumbersContainer.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.className = `w-10 h-10 flex items-center justify-center rounded-lg transition font-bold text-sm ${i === currentPage ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "text-gray-600 hover:bg-gray-100"}`;
      btn.innerText = i;
      btn.setAttribute("aria-label", `Page ${i}`);
      if (i === currentPage) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", () => {
        currentPage = i;
        renderTable();
      });
      pageNumbersContainer.appendChild(btn);
    }

    if (pagePrev) pagePrev.disabled = currentPage === 1;
    if (pageNext)
      pageNext.disabled = currentPage === totalPages || totalPages === 0;

    updateSelectAllState();
  }

  function updateBulkToolbar() {
    if (!bulkToolbar) return;
    const count = selectedIds.size;
    if (selectedCountSpan) selectedCountSpan.innerText = count;
    if (count > 0) {
      bulkToolbar.classList.remove(
        "translate-y-32",
        "opacity-0",
        "pointer-events-none",
      );
    } else {
      bulkToolbar.classList.add(
        "translate-y-32",
        "opacity-0",
        "pointer-events-none",
      );
    }
  }

  function updateSelectAllState() {
    if (!selectAllCb) return;
    if (filteredData.length === 0) {
      selectAllCb.checked = false;
      selectAllCb.indeterminate = false;
      return;
    }
    const paginatedData = filteredData.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage,
    );
    const allSelected = paginatedData.every((txn) => selectedIds.has(txn.id));
    const someSelected = paginatedData.some((txn) => selectedIds.has(txn.id));
    selectAllCb.checked = allSelected;
    selectAllCb.indeterminate = someSelected && !allSelected;
  }

  if (selectAllCb) {
    selectAllCb.addEventListener("change", (e) => {
      const isChecked = e.target.checked;
      const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage,
      );
      paginatedData.forEach((txn) => {
        if (isChecked) selectedIds.add(txn.id);
        else selectedIds.delete(txn.id);
      });
      renderTable();
      updateBulkToolbar();
    });
  }

  if (closeBulkBtn) {
    closeBulkBtn.addEventListener("click", () => {
      selectedIds.clear();
      renderTable();
      updateBulkToolbar();
    });
  }

  if (bulkDeleteBtn) {
    bulkDeleteBtn.addEventListener("click", () => {
      if (
        confirm(
          `Are you sure you want to delete ${selectedIds.size} transactions?`,
        )
      ) {
        const count = selectedIds.size;
        transactions = transactions.filter((t) => !selectedIds.has(t.id));
        selectedIds.clear();
        if (typeof saveTransactions === "function") saveTransactions();
        renderTable();
        updateBulkToolbar();

        const notifications =
          JSON.parse(localStorage.getItem("expenseFlow_notifications")) || [];
        const notif = {
          id: Date.now(),
          title: "Bulk Delete",
          description: `You deleted ${count} transactions.`,
          category: "System",
          timestamp: Date.now(),
          isNew: true,
        };
        notifications.unshift(notif);
        localStorage.setItem(
          "expenseFlow_notifications",
          JSON.stringify(notifications),
        );
        if (typeof showToast === "function") showToast(notif);
        if (typeof renderNotifications === "function") renderNotifications();
        if (typeof window.updateNotifDot === "function")
          window.updateNotifDot();

        if (typeof renderTransactions === "function") {
          renderTransactions();
          updateStats();
          renderBudgetBars();
        }
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      currentPage = 1;
      renderTable();
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) =>
        t.classList.remove(
          "active",
          "bg-indigo-100",
          "border-indigo-400",
          "text-indigo-700",
          "bg-gray-50",
          "border-gray-200",
          "text-gray-700",
        ),
      );
      tab.classList.add(
        "active",
        "bg-indigo-100",
        "border-indigo-400",
        "text-indigo-700",
      );
      filterTabs.forEach((t) => {
        if (t !== tab)
          t.classList.add("bg-gray-50", "border-gray-200", "text-gray-700");
      });
      currentFilter = tab.dataset.filter;
      currentPage = 1;
      renderTable();
    });
  });

  if (pagePrev)
    pagePrev.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
      }
    });
  if (pageNext)
    pageNext.addEventListener("click", () => {
      if (currentPage >= Math.ceil(filteredData.length / itemsPerPage)) return;
      currentPage++;
      renderTable();
    });

  if (!document.getElementById("txn-animations")) {
    const style = document.createElement("style");
    style.id = "txn-animations";
    style.innerHTML = `
            @keyframes fade-in {
                0% { opacity: 0; transform: translateY(10px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
        `;
    document.head.appendChild(style);
  }

  renderTable();
};
