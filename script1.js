/* =========================================
   1. STATE MANAGEMENT
   ========================================= */
const defaultTransactions = [
    // Bank
    {
        id: 1,
        title: 'Stripe Payout',
        subtitle: 'Credit card transfer',
        category: 'Income',
        amount: 4250,
        date: Date.now() - 3600000 * 2,
        icon: 'fa-credit-card',
        color: 'blue',
        transactionType: 'bank'
    },
    {
        id: 2,
        title: 'AWS Web Services',
        subtitle: 'Debit card charge',
        category: 'Bills & Utilities',
        amount: -342.50,
        date: Date.now() - 86400000 * 1,
        icon: 'fa-server',
        color: 'blue',
        transactionType: 'bank'
    },
    {
        id: 3,
        title: 'Salary Deposit',
        subtitle: 'Direct bank transfer',
        category: 'Income',
        amount: 5000,
        date: Date.now() - 86400000 * 3,
        icon: 'fa-money-check',
        color: 'blue',
        transactionType: 'bank'
    },
    {
        id: 4,
        title: 'Coffee Shop',
        subtitle: 'Debit card purchase',
        category: 'Food & Dining',
        amount: -5.50,
        date: Date.now() - 3600000 * 1,
        icon: 'fa-coffee',
        color: 'blue',
        transactionType: 'bank'
    },
    // UPI
    {
        id: 5,
        title: 'Restaurant Payment',
        subtitle: 'Google Pay transaction',
        category: 'Food & Dining',
        amount: -450,
        date: Date.now() - 86400000 * 1,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 6,
        title: 'Rent Payment',
        subtitle: 'UPI sent',
        category: 'Bills & Utilities',
        amount: -15000,
        date: Date.now() - 86400000 * 5,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 7,
        title: 'Freelance Payment',
        subtitle: 'UPI received',
        category: 'Income',
        amount: 8500,
        date: Date.now() - 86400000 * 3,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 8,
        title: 'Utilities',
        subtitle: 'Phone Pe payment',
        category: 'Bills & Utilities',
        amount: -2200,
        date: Date.now() - 86400000 * 4,
        icon: 'fa-bolt',
        color: 'purple',
        transactionType: 'upi'
    },
    // AI-Monitored
    {
        id: 9,
        title: 'Netflix Premium',
        subtitle: 'Monthly subscription',
        category: 'Entertainment',
        amount: -649,
        date: Date.now() - 86400000 * 10,
        icon: 'fa-repeat',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    {
        id: 10,
        title: 'Adobe Creative Cloud',
        subtitle: 'Monthly subscription',
        category: 'Shopping',
        amount: -2999,
        date: Date.now() - 86400000 * 12,
        icon: 'fa-repeat',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    {
        id: 11,
        title: 'Spotify Premium',
        subtitle: 'Monthly subscription',
        category: 'Entertainment',
        amount: -119,
        date: Date.now() - 86400000 * 15,
        icon: 'fa-repeat',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    {
        id: 12,
        title: 'Amazon Prime',
        subtitle: 'Yearly subscription',
        category: 'Entertainment',
        amount: -1499,
        date: Date.now() - 86400000 * 20,
        icon: 'fa-box',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    {
        id: 13,
        title: 'Microsoft 365',
        subtitle: 'Yearly auto-renewal',
        category: 'Shopping',
        amount: -4899,
        date: Date.now() - 86400000 * 2,
        icon: 'fa-cloud',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    {
        id: 14,
        title: 'ChatGPT Plus',
        subtitle: 'Monthly subscription',
        category: 'Shopping',
        amount: -1650,
        date: Date.now() - 86400000 * 1,
        icon: 'fa-robot',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    {
        id: 15,
        title: 'Gold Gym',
        subtitle: 'Monthly auto-debit',
        category: 'Entertainment',
        amount: -1500,
        date: Date.now() - 86400000 * 5,
        icon: 'fa-dumbbell',
        color: 'orange',
        transactionType: 'ai-monitored'
    },
    // More UPI
    {
        id: 16,
        title: 'Grocery Store',
        subtitle: 'Paytm QR Code',
        category: 'Food & Dining',
        amount: -1200,
        date: Date.now() - 86400000 * 1,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 17,
        title: 'Split Cabs',
        subtitle: 'Phone Pe received',
        category: 'Income',
        amount: 250,
        date: Date.now() - 86400000 * 2,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 18,
        title: 'Zomato Order',
        subtitle: 'Google Pay',
        category: 'Food & Dining',
        amount: -550,
        date: Date.now() - 3600000 * 5,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 19,
        title: 'Swiggy Instamart',
        subtitle: 'UPI sent',
        category: 'Food & Dining',
        amount: -320,
        date: Date.now() - 86400000 * 2,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    },
    {
        id: 20,
        title: 'Gym Trainer',
        subtitle: 'WhatsApp Pay',
        category: 'Entertainment',
        amount: -2500,
        date: Date.now() - 86400000 * 4,
        icon: 'fa-mobile-alt',
        color: 'purple',
        transactionType: 'upi'
    }
];

let transactions = JSON.parse(localStorage.getItem('expenseFlow_transactions'));
if (!transactions || transactions.length === 0) {
    transactions = defaultTransactions;
} else {
    transactions = transactions.map(t => {
        if (!t.transactionType) t.transactionType = 'bank';
        if (!t.subtitle) t.subtitle = t.amount > 0 ? 'Bank deposit' : 'Card payment';
        return t;
    });

    // Inject missing test data for demonstration purposes without wiping local storage
    defaultTransactions.forEach(defTxn => {
        if (!transactions.some(t => t.id === defTxn.id)) {
            transactions.push(defTxn);
        }
    });
}

// Sort transactions newest first initially
transactions.sort((a, b) => b.date - a.date);

function saveTransactions() {
    localStorage.setItem('expenseFlow_transactions', JSON.stringify(transactions));
}

// --- Helper: Time Ago ---
window.timeAgo = function(dateParam) {
    if (!dateParam) return '';
    if (typeof dateParam === 'string' && !Number.isInteger(Number(dateParam))) return dateParam;
    const timestamp = typeof dateParam === 'string' ? parseInt(dateParam) : dateParam;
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
    budgetLimit: 40000 // Total weekly budget
};

// Budget Category Limits for Progress Bars
const categoryLimits = {
    'Food & Dining': 2000,
    'Transportation': 1500,
    'Entertainment': 1000,
    'Shopping': 5000,
    'Bills & Utilities': 3000
};

// Category Colors/Icons Map
const categoryConfig = {
    'Food & Dining': {
        color: 'orange',
        icon: 'fa-utensils'
    },
    'Transportation': {
        color: 'blue',
        icon: 'fa-bus'
    },
    'Entertainment': {
        color: 'red',
        icon: 'fa-ticket-alt'
    },
    'Shopping': {
        color: 'purple',
        icon: 'fa-shopping-bag'
    },
    'Bills & Utilities': {
        color: 'green',
        icon: 'fa-file-invoice-dollar'
    }
};

/* =========================================
   2. DOM ELEMENTS
   ========================================= */
const els = {
    // Displays
    dIncome: document.getElementById('display-income'),
    dExpense: document.getElementById('display-expense'),
    dSavings: document.getElementById('display-savings'),
    dSafe: document.getElementById('display-safe'),
    listContainer: document.getElementById('transaction-list'),
    budgetContainer: document.getElementById('budget-bars-container'),

    // Interactive Elements
    profileBtn: document.getElementById('profile-btn'),
    profileDropdown: document.getElementById('profile-dropdown'),
    notifBtn: document.getElementById('notif-btn'),
    notifDot: document.getElementById('notif-dot'),
    filterBtn: document.getElementById('filter-btn'),
    cancelSubBtn: document.getElementById('cancel-sub-btn'),
    aiCard: document.getElementById('ai-card'),
    sidebarLogout: document.getElementById('sidebar-logout'),
    dropdownLogout: document.getElementById('dropdown-logout'),

    // Modal & Form
    modal: document.getElementById('transaction-modal'),
    addBtn: document.getElementById('add-transaction-btn'),
    closeBtn: document.getElementById('close-modal-btn'),
    backdrop: document.getElementById('modal-backdrop'),
    form: document.getElementById('add-transaction-form'),
    inpAmount: document.getElementById('inp-amount'),
    inpCategory: document.getElementById('inp-category'),
    inpNote: document.getElementById('inp-note')
};

/* =========================================
   3. RENDER FUNCTIONS
   ========================================= */

/// --- Render Statistics (Income, Expenses, Savings, Safe-to-Spend) ---
function updateStats() {
    let totalExpenses = 0;
    let extraIncome = 0;

    transactions.forEach(txn => {
        if (txn.amount < 0) totalExpenses += Math.abs(txn.amount);
        if (txn.amount > 0) extraIncome += txn.amount;
    });

    const totalIncome = appState.income + extraIncome;
    const savings = totalIncome - totalExpenses;
    const safeToSpend = Math.max(0, appState.budgetLimit - totalExpenses);

    // Update DOM
    els.dIncome.innerText = totalIncome.toLocaleString('en-IN');
    els.dExpense.innerText = totalExpenses.toLocaleString('en-IN');
    els.dSavings.innerText = savings.toLocaleString('en-IN');
    els.dSafe.innerText = safeToSpend.toLocaleString('en-IN');
}

// --- Render Transaction List ---
function renderTransactions() {
    els.listContainer.innerHTML = '';

    const recentTxns = [...transactions]
        .sort((a, b) => b.date - a.date)
        .slice(0, 5);

    recentTxns.forEach(txn => {
        const isIncome = txn.amount > 0;
        const sign = isIncome ? '+' : '-';
        const amtColor = isIncome ? 'text-emerald-600' : 'text-gray-900';
        const formattedDate = window.timeAgo(txn.date);

        const item = document.createElement('div');
        item.className = 'transaction-row p-4 flex items-center justify-between transition-colors animate-fade-in group hover:bg-gray-50';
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
                <span class="font-bold text-sm ${amtColor}">${sign}₹${Math.abs(txn.amount).toLocaleString('en-IN')}</span>
                <button class="dash-del-btn text-gray-300 hover:text-rose-500 transition opacity-0 group-hover:opacity-100 p-1" data-id="${txn.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        els.listContainer.appendChild(item);
    });

    document.querySelectorAll('.dash-del-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(e.currentTarget.dataset.id);
            const txn = transactions.find(t => t.id === id);
            if (txn && confirm("Delete this transaction?")) {
                transactions = transactions.filter(t => t.id !== id);
                saveTransactions();
                renderTransactions();
                updateStats();
                renderBudgetBars();

                const notifications = JSON.parse(localStorage.getItem('expenseFlow_notifications')) || [];
                const notif = {
                    id: Date.now(),
                    title: "Transaction Deleted",
                    description: `You deleted ${txn.title} (₹${Math.abs(txn.amount)}).`,
                    category: txn.category,
                    timestamp: Date.now(),
                    isNew: true
                };
                notifications.unshift(notif);
                localStorage.setItem('expenseFlow_notifications', JSON.stringify(notifications));
                if (typeof showToast === 'function') showToast(notif);
                if (typeof renderNotifications === 'function') renderNotifications();
                if (typeof window.updateNotifDot === 'function') window.updateNotifDot();

                if (typeof window.initTransactionsPage === 'function' && document.getElementById('transactions-tbody')) {
                    window.initTransactionsPage();
                }
            }
        });
    });
}

// --- Render Budget Progress Bars ---
function renderBudgetBars() {
    els.budgetContainer.innerHTML = '';

    // 1. Calculate spending per category (expenses only)
    const categorySpend = {};
    transactions.forEach(t => {
        if (t.amount < 0) {
            categorySpend[t.category] = (categorySpend[t.category] || 0) + Math.abs(t.amount);
        }
    });

    // 2. Generate bars for top categories
    const categoriesToShow = ['Food & Dining', 'Transportation', 'Entertainment'];

    categoriesToShow.forEach(cat => {
        const spent = categorySpend[cat] || 0;
        const limit = categoryLimits[cat];
        const percent = Math.min((spent / limit) * 100, 100);

        let barColor = 'indigo';
        if (percent > 50) barColor = 'yellow';
        if (percent > 85) barColor = 'red';

        const barHTML = `
            <div>
                <div class="flex justify-between text-xs font-semibold mb-1.5">
                    <span class="text-gray-600">${cat}</span>
                    <span class="text-gray-900">₹${spent.toLocaleString('en-IN')} / ₹${limit.toLocaleString('en-IN')}</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-${barColor}-500 h-2 rounded-full transition-all duration-1000 ease-out" style="width: ${percent}%"></div>
                </div>
            </div>
        `;
        els.budgetContainer.insertAdjacentHTML('beforeend', barHTML);
    });
}

/* =========================================
   4. EVENT LISTENERS
   ========================================= */

// --- Profile Dropdown Toggle ---
els.profileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    els.profileDropdown.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
    if (!els.profileBtn.contains(e.target) && !els.profileDropdown.contains(e.target)) {
        els.profileDropdown.classList.add('hidden');
    }
});

// --- Modal Logic ---
let previousFocus = null;
const toggleModal = (show) => {
    if (show) {
        previousFocus = document.activeElement;
        els.modal.classList.remove('hidden');
        const amtInput = document.getElementById('inp-amount');
        if (amtInput) amtInput.focus();
    } else {
        els.modal.classList.add('hidden');
        if (previousFocus) {
            previousFocus.focus();
            previousFocus = null;
        } else {
            const active = document.activeElement;
            if (active) active.blur();
        }
    }
};
els.addBtn.addEventListener('click', () => toggleModal(true));
els.closeBtn.addEventListener('click', () => toggleModal(false));
els.backdrop.addEventListener('click', (e) => {
    if (e.target === els.backdrop || e.target.id === 'modal-backdrop') {
        toggleModal(false);
    }
});
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) {
        toggleModal(false);
    }
});

// --- Form Submit (Add Transaction) ---
els.form.addEventListener('submit', (e) => {
    e.preventDefault();

    const amountVal = parseFloat(els.inpAmount.value);
    const category = els.inpCategory.value;
    const note = els.inpNote.value || category;

    const txnTypeInput = document.querySelector('input[name="txn-type"]:checked');
    const txnType = txnTypeInput ? txnTypeInput.value : 'expense';

    if (!amountVal || amountVal <= 0) return alert("Please enter a valid amount");

    const amount = txnType === 'expense' ? -Math.abs(amountVal) : Math.abs(amountVal);
    const typeLabel = txnType === 'expense' ? 'expense' : 'income';

    const newTxn = {
        id: Date.now(),
        title: note,
        category: category,
        amount: amount,
        date: Date.now(),
        icon: categoryConfig[category] ? categoryConfig[category].icon : 'fa-receipt',
        color: categoryConfig[category] ? categoryConfig[category].color : 'gray',
        transactionType: 'bank'
    };

    transactions.unshift(newTxn);
    saveTransactions();

    const notifications = JSON.parse(localStorage.getItem('expenseFlow_notifications')) || [];
    const newNotif = {
        id: Date.now(),
        title: "New Transaction Added",
        description: `You added a ${category} ${typeLabel} of ₹${Math.abs(amount)}. Note: ${note}`,
        category: category,
        timestamp: Date.now(),
        isNew: true
    };
    notifications.unshift(newNotif);
    localStorage.setItem('expenseFlow_notifications', JSON.stringify(notifications));

    if (typeof showToast === 'function') showToast(newNotif);
    if (typeof renderNotifications === 'function') renderNotifications();
    if (typeof window.updateNotifDot === 'function') window.updateNotifDot();

    updateStats();
    renderTransactions();
    renderBudgetBars();

    if (typeof window.renderTransactionsTable === 'function' && document.getElementById('transactions-tbody')) {
        window.renderTransactionsTable();
    }

    els.form.reset();
    toggleModal(false);
});

// --- Filter Button (Reverse Sort) ---
let isNewest = true;
els.filterBtn.addEventListener('click', () => {
    isNewest = !isNewest;
    if (isNewest) {
        transactions.sort((a, b) => b.date - a.date);
    } else {
        transactions.sort((a, b) => a.date - b.date);
    }
    renderTransactions();
    els.filterBtn.innerText = isNewest ? 'Filter (Newest)' : 'Filter (Oldest)';
});

// --- Notification Button ---
// Handled via standard link to Details/Notifications.html

// --- Logout Logic ---
const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
        // Redirect to login page
        window.location.href = 'login.html';
    }
};
els.sidebarLogout.addEventListener('click', handleLogout);
els.dropdownLogout.addEventListener('click', handleLogout);

// --- Active Intelligence (Cancel Subscription) ---
els.cancelSubBtn.addEventListener('click', () => {
    // Animate removal
    els.aiCard.style.opacity = '0';
    setTimeout(() => {
        els.aiCard.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-green-600 animate-fade-in">
                <i class="fas fa-check-circle text-5xl mb-4"></i>
                <h3 class="text-xl font-bold">Success!</h3>
                <p class="text-sm text-gray-500">Subscription cancelled.</p>
                <p class="text-sm font-bold mt-2">You saved ₹499/mo</p>
            </div>
        `;
        els.aiCard.style.opacity = '1';
    }, 300);
});

/* =========================================
   5. TOAST & NOTIFICATION SYSTEM
   ========================================= */
window.updateNotifDot = function() {
    const notifDot = document.getElementById('notif-dot');
    if (notifDot) {
        const notifs = JSON.parse(localStorage.getItem('expenseFlow_notifications')) || [];
        const hasNew = notifs.some(n => n.isNew);
        if (hasNew) {
            notifDot.classList.remove('hidden');
        } else {
            notifDot.classList.add('hidden');
        }
    }
};

function showToast(notif) {
    // Remove existing toast if any
    const existingToast = document.getElementById('expenseflow-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.id = 'expenseflow-toast';
    toast.className = 'fixed bottom-8 right-8 z-[100] bg-white border-l-4 border-indigo-500 rounded-xl shadow-2xl p-4 flex items-start gap-4 cursor-pointer transform translate-y-[150%] opacity-0 transition-all duration-500 max-w-sm w-full';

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
    toast.addEventListener('click', () => {
        window.location.hash = '#notifications';
    });

    document.body.appendChild(toast);

    // Trigger animation in
    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-[150%]', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
    });

    // Auto dismiss
    setTimeout(() => {
        if (document.body.contains(toast)) {
            toast.classList.remove('translate-y-0', 'opacity-100');
            toast.classList.add('translate-y-[150%]', 'opacity-0');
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
if (typeof window.updateNotifDot === 'function') {
    window.updateNotifDot();
}

/* =========================================
   7. PAGE FRAGMENT LOGIC
   ========================================= */
window.initNotifications = function() {
    const markReadBtn = document.getElementById('mark-read-btn');
    const feedContainer = document.getElementById('notifications-feed');
    const emptyState = document.getElementById('empty-state');

    if (!feedContainer) return; // safety

    let notifs = JSON.parse(localStorage.getItem('expenseFlow_notifications')) || [];

    // Category Config for Colors and Icons (reusing the same object or defining here if needed)
    const categoryConfigLocal = {
        'Food & Dining': {
            color: 'orange',
            icon: 'fa-utensils'
        },
        'Transportation': {
            color: 'blue',
            icon: 'fa-bus'
        },
        'Entertainment': {
            color: 'red',
            icon: 'fa-ticket-alt'
        },
        'Shopping': {
            color: 'purple',
            icon: 'fa-shopping-bag'
        },
        'Bills & Utilities': {
            color: 'green',
            icon: 'fa-file-invoice-dollar'
        }
    };

    function renderNotifications() {
        feedContainer.innerHTML = '';

        if (notifs.length === 0) {
            emptyState.classList.remove('hidden');
            emptyState.classList.add('flex');
            if (markReadBtn) markReadBtn.classList.add('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        emptyState.classList.remove('flex');

        const hasNew = notifs.some(n => n.isNew);
        if (markReadBtn) {
            if (hasNew) markReadBtn.classList.remove('hidden');
            else markReadBtn.classList.add('hidden');
        }

        notifs.sort((a, b) => b.id - a.id);

        notifs.forEach(notif => {
            const conf = categoryConfigLocal[notif.category] || {
                color: 'gray',
                icon: 'fa-bell'
            };

            const card = document.createElement('div');
            // Using transition-transform for hover effect
            card.className = `notif-card p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4 mb-4 relative transition-transform hover:-translate-y-1 hover:shadow-md ${notif.isNew ? 'bg-indigo-50/50' : 'bg-white'}`;

            card.innerHTML = `
                <div class="w-12 h-12 rounded-full bg-${conf.color}-100 text-${conf.color}-500 flex items-center justify-center flex-shrink-0 text-lg">
                    <i class="fas ${conf.icon}"></i>
                </div>
                <div class="flex-1 pr-6">
                    <div class="flex justify-between items-start flex-col sm:flex-row">
                        <h3 class="font-bold text-gray-900 ${notif.isNew ? 'text-indigo-900' : ''}">${notif.title}</h3>
                        <span class="text-xs text-gray-400 font-medium whitespace-nowrap sm:mt-0 mt-2">${window.timeAgo(notif.timestamp)}</span>
                    </div>
                    <p class="text-sm text-gray-600 mt-1 leading-relaxed">${notif.description}</p>
                </div>
                ${notif.isNew ? '<span class="absolute top-6 right-5 w-2.5 h-2.5 bg-indigo-500 rounded-full shadow-sm"></span>' : ''}
            `;
            feedContainer.appendChild(card);
        });
    }

    renderNotifications();

    if (markReadBtn) {
        // Clone button to strip any old listeners from previous router loads
        const newBtn = markReadBtn.cloneNode(true);
        markReadBtn.parentNode.replaceChild(newBtn, markReadBtn);
        newBtn.addEventListener('click', () => {
            notifs = notifs.map(n => ({
                ...n,
                isNew: false
            }));
            localStorage.setItem('expenseFlow_notifications', JSON.stringify(notifs));
            renderNotifications();
            if (typeof window.updateNotifDot === 'function') {
                window.updateNotifDot();
            }
        });
    }
};

/* =========================================
   8. MOBILE NAVIGATION LOGIC
   ========================================= */
(function() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mainSidebar = document.getElementById('main-sidebar');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    let isMenuOpen = false;

    if (!hamburgerBtn || !mainSidebar || !sidebarBackdrop) return;

    const hamburgerIcon = hamburgerBtn.querySelector('i');

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            mainSidebar.classList.remove('-translate-x-full');
            sidebarBackdrop.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            setTimeout(() => {
                sidebarBackdrop.classList.remove('opacity-0');
                sidebarBackdrop.classList.add('opacity-100');
            }, 10);

            if (hamburgerIcon) {
                hamburgerIcon.classList.remove('fa-bars');
                hamburgerIcon.classList.add('fa-times');
            }
        } else {
            mainSidebar.classList.add('-translate-x-full');
            sidebarBackdrop.classList.remove('opacity-100');
            sidebarBackdrop.classList.add('opacity-0');
            document.body.classList.remove('overflow-hidden');

            if (hamburgerIcon) {
                hamburgerIcon.classList.remove('fa-times');
                hamburgerIcon.classList.add('fa-bars');
            }

            setTimeout(() => {
                sidebarBackdrop.classList.add('hidden');
            }, 300);
        }
    }

    hamburgerBtn.addEventListener('click', toggleMenu);
    sidebarBackdrop.addEventListener('click', toggleMenu);

    // Close on link click (mobile only)
    const navLinks = mainSidebar.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768 && isMenuOpen) {
                toggleMenu();
            }
        });
    });
})();

/* =========================================
   9. TRANSACTIONS PAGE LOGIC
   ========================================= */
window.initTransactionsPage = function() {
    const tbody = document.getElementById('transactions-tbody');
    const searchInput = document.getElementById('txn-search-input');
    const macroFilterBtns = document.querySelectorAll('.macro-filter-btn');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const emptyState = document.getElementById('txn-empty-state');
    const bulkToolbar = document.getElementById('bulk-actions-toolbar');
    const selectAllCb = document.getElementById('select-all-cb');
    const selectedCountSpan = document.getElementById('selected-count');
    const bulkDeleteBtn = document.getElementById('bulk-delete-btn');
    const closeBulkBtn = document.getElementById('close-bulk-btn');
    const paginationInfo = document.getElementById('pagination-info');
    const pageNumbersContainer = document.getElementById('page-numbers');
    const pagePrev = document.getElementById('page-prev');
    const pageNext = document.getElementById('page-next');

    // Header buttons
    const newTxnBtn = document.getElementById('new-txn-btn');
    const addPolicyBtn = document.getElementById('add-policy-btn');
    const addPolicySection = document.getElementById('add-policy-section');
    const closePolicyBtn = document.getElementById('close-policy-btn');
    const resetFiltersLink = document.getElementById('reset-filters-link');

    let currentMacroFilter = 'bank';
    let currentFilter = 'all';
    let searchQuery = '';
    let currentPage = 1;
    const itemsPerPage = 8;
    let selectedIds = new Set();
    let filteredData = [];

    if (!tbody) return;

    // --- Event Delegation on tbody for row checks and delete action ---
    tbody.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.delete-btn');
        const rowCb = e.target.closest('.row-cb');
        const tr = e.target.closest('tr');

        if (deleteBtn) {
            e.stopPropagation();
            const id = parseInt(deleteBtn.dataset.id);
            if (confirm("Delete this transaction?")) {
                const txn = transactions.find(t => t.id === id);
                transactions = transactions.filter(t => t.id !== id);
                if (typeof saveTransactions === 'function') saveTransactions();
                renderTable();

                if (txn) {
                    const notifications = JSON.parse(localStorage.getItem('expenseFlow_notifications')) || [];
                    const notif = {
                        id: Date.now(),
                        title: "Transaction Deleted",
                        description: `You deleted ${txn.title} (₹${Math.abs(txn.amount)}).`,
                        category: txn.category,
                        timestamp: Date.now(),
                        isNew: true
                    };
                    notifications.unshift(notif);
                    localStorage.setItem('expenseFlow_notifications', JSON.stringify(notifications));
                    if (typeof showToast === 'function') showToast(notif);
                    if (typeof renderNotifications === 'function') renderNotifications();
                    if (typeof window.updateNotifDot === 'function') window.updateNotifDot();
                }

                if (typeof renderTransactions === 'function') {
                    renderTransactions();
                    updateStats();
                    renderBudgetBars();
                }
            }
            return;
        }

        if (rowCb) {
            return;
        }

        if (tr) {
            if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON' && !e.target.closest('button')) {
                const cb = tr.querySelector('.row-cb');
                if (cb) {
                    cb.checked = !cb.checked;
                    cb.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        }
    });

    tbody.addEventListener('change', (e) => {
        const rowCb = e.target.closest('.row-cb');
        if (rowCb) {
            const id = parseInt(rowCb.dataset.id);
            if (rowCb.checked) selectedIds.add(id);
            else selectedIds.delete(id);
            updateBulkToolbar();
            updateSelectAllState();
        }
    });

    // --- Wiring Buttons ---
    if (newTxnBtn) {
        newTxnBtn.addEventListener('click', () => {
            if (typeof toggleModal === 'function') toggleModal(true);
        });
    }

    if (addPolicyBtn && addPolicySection && closePolicyBtn) {
        addPolicyBtn.addEventListener('click', () => {
            addPolicySection.classList.remove('hidden');
        });
        closePolicyBtn.addEventListener('click', () => {
            addPolicySection.classList.add('hidden');
        });
    }

    if (resetFiltersLink) {
        resetFiltersLink.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            filterTabs.forEach(t => t.classList.remove('active', 'bg-indigo-100', 'border-indigo-400', 'text-indigo-700', 'bg-gray-50', 'border-gray-200', 'text-gray-700'));
            filterTabs.forEach(t => {
                if (t.dataset.filter === 'all') {
                    t.classList.add('active', 'bg-indigo-100', 'border-indigo-400', 'text-indigo-700');
                } else {
                    t.classList.add('bg-gray-50', 'border-gray-200', 'text-gray-700');
                }
            });
            currentFilter = 'all';
            currentPage = 1;
            renderTable();
        });
    }

    // --- Macro Filters (Bank/UPI/AI) ---
    macroFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentMacroFilter = btn.dataset.macroFilter;

            // Remove active styles from all macro tabs
            macroFilterBtns.forEach(b => {
                b.classList.remove('active', 'bg-indigo-100', 'border-indigo-300', 'text-indigo-700');
                b.classList.add('bg-gray-100', 'border-gray-300', 'text-gray-700');
                const icon = b.querySelector('i');
                if (icon) {
                    icon.classList.remove('text-indigo-600');
                    icon.classList.add('text-gray-600');
                }
            });

            // Apply active styles to clicked tab
            btn.classList.add('active', 'bg-indigo-100', 'border-indigo-300', 'text-indigo-700');
            btn.classList.remove('bg-gray-100', 'border-gray-300', 'text-gray-700');
            const icon = btn.querySelector('i');
            if (icon) {
                icon.classList.remove('text-gray-600');
                icon.classList.add('text-indigo-600');
            }

            currentPage = 1;
            renderTable();
        });
    });

    // --- Rendering Logic ---
    function renderTable() {
        window.renderTransactionsTable = renderTable;
        filteredData = transactions.filter(txn => {
            const isMacroMatch = txn.transactionType === currentMacroFilter || (!txn.transactionType && currentMacroFilter === 'bank') || (txn.transactionType === 'expense' && currentMacroFilter === 'bank');
            const isIncome = txn.amount > 0;
            const matchesFilter =
                currentFilter === 'all' ||
                (currentFilter === 'income' && isIncome) ||
                (currentFilter === 'expense' && !isIncome);

            const q = searchQuery.toLowerCase();
            const matchesSearch =
                txn.title.toLowerCase().includes(q) ||
                (txn.subtitle && txn.subtitle.toLowerCase().includes(q)) ||
                txn.category.toLowerCase().includes(q) ||
                txn.amount.toString().includes(q);

            return isMacroMatch && matchesFilter && matchesSearch;
        });

        const totalItems = filteredData.length;
        const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
        if (currentPage > totalPages) currentPage = totalPages;

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
        const paginatedData = filteredData.slice(startIndex, endIndex);

        tbody.innerHTML = '';

        if (paginatedData.length === 0) {
            tbody.parentElement.classList.add('hidden');
            emptyState.classList.remove('hidden');
            emptyState.classList.add('flex');
        } else {
            tbody.parentElement.classList.remove('hidden');
            emptyState.classList.add('hidden');
            emptyState.classList.remove('flex');

            paginatedData.forEach((txn, index) => {
                const isIncome = txn.amount > 0;
                const sign = isIncome ? '+' : '';
                const formattedAmt = `₹${Math.abs(txn.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}`;
                const amtColor = isIncome ? 'text-emerald-600' : 'text-rose-600';
                const rowStatus = 'Completed';
                const isChecked = selectedIds.has(txn.id);

                const tr = document.createElement('tr');
                tr.className = 'hover:bg-gray-50 transition-colors group cursor-pointer';
                tr.dataset.transactionType = txn.transactionType || 'bank';
                tr.style.animation = `fade-in 0.3s ease-out ${index * 0.03}s forwards`;
                tr.style.opacity = '0';

                tr.innerHTML = `
                    <td class="px-6 py-4">
                        <input type="checkbox" class="row-cb w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer transition" data-id="${txn.id}" ${isChecked ? 'checked' : ''}>
                    </td>
                    <td class="px-6 py-4 text-gray-900 font-medium whitespace-nowrap">${window.timeAgo(txn.date)}</td>
                    <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                            <div class="inline-flex items-center justify-center w-10 h-10 bg-${txn.color}-100 rounded-xl shadow-sm">
                                <i class="fas ${txn.icon} text-${txn.color}-600"></i>
                            </div>
                            <div>
                                <p class="text-gray-900 font-bold">${txn.title}</p>
                                <p class="text-gray-600 text-sm">${txn.subtitle || 'Transaction'}</p>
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
                        <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button class="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="delete-btn p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Delete" data-id="${txn.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        document.getElementById('pag-start').innerText = totalItems === 0 ? 0 : startIndex + 1;
        document.getElementById('pag-end').innerText = endIndex;
        document.getElementById('pag-total').innerText = totalItems;

        pageNumbersContainer.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.className = `w-10 h-10 flex items-center justify-center rounded-lg transition font-bold text-sm ${i === currentPage ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'text-gray-600 hover:bg-gray-100'}`;
            btn.innerText = i;
            btn.addEventListener('click', () => {
                currentPage = i;
                renderTable();
            });
            pageNumbersContainer.appendChild(btn);
        }

        if (pagePrev) pagePrev.disabled = currentPage === 1;
        if (pageNext) pageNext.disabled = currentPage === totalPages || totalPages === 0;

        updateSelectAllState();
    }

    function updateBulkToolbar() {
        if (!bulkToolbar) return;
        const count = selectedIds.size;
        selectedCountSpan.innerText = count;
        if (count > 0) {
            bulkToolbar.classList.remove('translate-y-32', 'opacity-0', 'pointer-events-none');
        } else {
            bulkToolbar.classList.add('translate-y-32', 'opacity-0', 'pointer-events-none');
        }
    }

    function updateSelectAllState() {
        if (!selectAllCb) return;
        if (filteredData.length === 0) {
            selectAllCb.checked = false;
            return;
        }
        const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
        const allSelected = paginatedData.every(txn => selectedIds.has(txn.id));
        selectAllCb.checked = allSelected;
    }

    if (selectAllCb) {
        selectAllCb.addEventListener('change', (e) => {
            const isChecked = e.target.checked;
            const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
            paginatedData.forEach(txn => {
                if (isChecked) selectedIds.add(txn.id);
                else selectedIds.delete(txn.id);
            });
            renderTable();
            updateBulkToolbar();
        });
    }

    if (closeBulkBtn) {
        closeBulkBtn.addEventListener('click', () => {
            selectedIds.clear();
            renderTable();
            updateBulkToolbar();
        });
    }

    if (bulkDeleteBtn) {
        bulkDeleteBtn.addEventListener('click', () => {
            if (confirm(`Are you sure you want to delete ${selectedIds.size} transactions?`)) {
                const count = selectedIds.size;
                transactions = transactions.filter(t => !selectedIds.has(t.id));
                selectedIds.clear();
                if (typeof saveTransactions === 'function') saveTransactions();
                renderTable();
                updateBulkToolbar();

                const notifications = JSON.parse(localStorage.getItem('expenseFlow_notifications')) || [];
                const notif = {
                    id: Date.now(),
                    title: "Bulk Delete",
                    description: `You deleted ${count} transactions.`,
                    category: 'System',
                    timestamp: Date.now(),
                    isNew: true
                };
                notifications.unshift(notif);
                localStorage.setItem('expenseFlow_notifications', JSON.stringify(notifications));
                if (typeof showToast === 'function') showToast(notif);
                if (typeof renderNotifications === 'function') renderNotifications();
                if (typeof window.updateNotifDot === 'function') window.updateNotifDot();

                if (typeof renderTransactions === 'function') {
                    renderTransactions();
                    updateStats();
                    renderBudgetBars();
                }
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            currentPage = 1;
            renderTable();
        });
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active', 'bg-indigo-100', 'border-indigo-400', 'text-indigo-700', 'bg-gray-50', 'border-gray-200', 'text-gray-700'));
            tab.classList.add('active', 'bg-indigo-100', 'border-indigo-400', 'text-indigo-700');
            filterTabs.forEach(t => {
                if (t !== tab) t.classList.add('bg-gray-50', 'border-gray-200', 'text-gray-700');
            });
            currentFilter = tab.dataset.filter;
            currentPage = 1;
            renderTable();
        });
    });

    if (pagePrev) pagePrev.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
        }
    });
    if (pageNext) pageNext.addEventListener('click', () => {
        currentPage++;
        renderTable();
    });

    if (!document.getElementById('txn-animations')) {
        const style = document.createElement('style');
        style.id = 'txn-animations';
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