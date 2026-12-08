// script.js - Specific logic for Analytics and AI Chatbot

const AnalyticsApp = {
    // ========== CHART INSTANCES ==========
    charts: {
        spending: null,
        waterfall: null,
        forecast: null
    },

    // ========== STATE MANAGEMENT ==========
    state: {
        modalOpen: false,
        chatHistory: [],
        previousFocus: null,
        closeTimer: null,
        analyticsRangeDays: 30
    },

    initialized: false,

    // ========== INITIALIZATION ==========
    init: function() {
        // Prevent double initialization or initializing when not on Analytics page
        if (!document.getElementById('floating-chatbot-btn')) {
            return;
        }

        if (this.initialized) return;
        this.initialized = true;

        Object.keys(this.charts).forEach((key) => {
            if (this.charts[key]) {
                this.charts[key].destroy();
                this.charts[key] = null;
            }
        });

        this.initializeCharts();
        this.updateDateRange();
        this.refreshFromLocalTransactions();
        this.setupEventListeners();
        this.loadChatHistory();
    },

    // ========== CHART INITIALIZATION ==========
    initializeCharts: function() {
        this.initSpendingChart();
        this.initWaterfallChart();
        this.initForecastChart();
    },

    updateDateRange: function() {
        const filterLabel = document.getElementById('analytics-date-filter');
        const description = document.getElementById('analytics-date-description');
        const end = new Date();
        const start = new Date(end);
        start.setDate(start.getDate() - 29);
        const format = (date) => date.toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric'
        });
        if (filterLabel) filterLabel.textContent = 'Last 30 days';
        if (description) {
            description.textContent = `Here's how your finances look from ${format(start)} to ${format(end)}.`;
        }
    },

    refreshFromLocalTransactions: function() {
        if (!document.getElementById('floating-chatbot-btn')) return;
        const all = typeof window.getExpenseFlowTransactions === 'function' ? window.getExpenseFlowTransactions() : [];
        const cutoff = this.state.analyticsRangeDays === Infinity ? 0 : Date.now() - this.state.analyticsRangeDays * 86400000;
        const selected = all.filter((item) => Number(item.date) >= cutoff);
        const categories = {};
        let income = 0, expenses = 0;
        selected.forEach((item) => {
            const amount = Number(item.amount) || 0;
            if (amount > 0) income += amount;
            if (amount < 0) { const spent = Math.abs(amount); expenses += spent; categories[item.category || 'Other'] = (categories[item.category || 'Other'] || 0) + spent; }
        });
        const names = Object.keys(categories);
        const colors = ['#2563EB', '#14B8A6', '#D97706', '#EF4444', '#8B5CF6', '#EC4899', '#64748B'];
        if (this.charts.spending) {
            this.charts.spending.data.labels = names.length ? names : ['No expense data'];
            this.charts.spending.data.datasets[0].data = names.length ? names.map((name) => categories[name]) : [1];
            this.charts.spending.data.datasets[0].backgroundColor = names.length ? names.map((_, index) => colors[index % colors.length]) : ['#E5E7EB'];
            this.charts.spending.options.plugins.tooltip.callbacks.label = (context) => `${context.label}: ₹${Number(context.raw).toLocaleString('en-IN')}`;
            this.charts.spending.update();
        }
        if (this.charts.waterfall) {
            const top = Object.entries(categories).sort((a, b) => b[1] - a[1]).slice(0, 6);
            let running = income;
            const labels = ['Income', ...top.map(([name]) => name), 'Net balance'];
            const data = [[0, income]];
            top.forEach(([, amount]) => { const next = running - amount; data.push([running, Math.max(0, next)]); running = next; });
            data.push([0, Math.max(0, income - expenses)]);
            const palette = ['#10B981', ...top.map(() => '#EF4444'), '#10B981'];
            this.charts.waterfall.data.labels = labels;
            this.charts.waterfall.data.datasets[0].data = data;
            this.charts.waterfall.data.datasets[0].backgroundColor = palette;
            this.charts.waterfall.options.scales.y.max = Math.max(income, expenses, 1000) * 1.1;
            this.charts.waterfall.update();
        }
        if (this.charts.forecast) {
            const spanDays = Math.max(1, Math.min(this.state.analyticsRangeDays, 365));
            const weeklyIncome = income / spanDays * 7, weeklyExpense = expenses / spanDays * 7;
            const labels = Array.from({ length: 7 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() + (index + 1) * 7); return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); });
            this.charts.forecast.data.labels = labels;
            this.charts.forecast.data.datasets[0].data = labels.map((_, index) => weeklyIncome * (index + 1));
            this.charts.forecast.data.datasets[1].data = labels.map((_, index) => weeklyExpense * (index + 1));
            this.charts.forecast.update();
        }
        const label = document.getElementById('analytics-date-filter');
        const description = document.getElementById('analytics-date-description');
        const rangeText = this.state.analyticsRangeDays === Infinity ? 'All saved dates' : `Last ${this.state.analyticsRangeDays} days`;
        if (label) label.textContent = rangeText;
        if (description) description.textContent = `${selected.length} locally saved transactions · Income ${'₹' + income.toLocaleString('en-IN')} · Expenses ${'₹' + expenses.toLocaleString('en-IN')}. Forecasts are simple estimates from this period.`;
    },

    initSpendingChart: function() {
        const ctx = document.getElementById('insights-spending-chart');
        if (!ctx) return;

        this.charts.spending = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Food', 'Entertainment', 'Shopping', 'Bills'],
                datasets: [{
                    data: [40, 25, 20, 15],
                    backgroundColor: [
                        '#2563EB', // Blue
                        '#14B8A6', // Teal
                        '#D97706', // Amber
                        '#EF4444' // Red
                    ],
                    borderColor: '#FFFFFF',
                    borderWidth: 2,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: '70%',
                animation: {
                    duration: 800,
                    easing: 'easeInOutQuart',
                    animateRotate: true,
                    animateScale: false
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: {
                            size: 13,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 12
                        },
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });

        // Add fade-in animation to container
        const chartContainer = ctx.parentElement;
        if (chartContainer) {
            chartContainer.style.opacity = '0';
            setTimeout(() => {
                chartContainer.style.transition = 'opacity 0.5s ease-in';
                chartContainer.style.opacity = '1';
            }, 100);
        }
    },

    initWaterfallChart: function() {
        const ctx = document.getElementById('waterfall-chart');
        if (!ctx) return;

        this.charts.waterfall = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Total Income', 'Other Income', 'Rent', 'Food', 'Shopping', 'Transport', 'Entertainment', 'Investments', 'Net Savings'],
                datasets: [{
                    label: 'Cash Flow',
                    data: [
                        [0, 80000], // Total Income (+80k)
                        [80000, 85000], // Other Income (+5k)
                        [85000, 65000], // Rent (-20k)
                        [65000, 52550], // Food (-12.45k)
                        [52550, 48200], // Shopping (-4.35k)
                        [48200, 46880], // Transport (-1.32k)
                        [46880, 42530], // Entertainment (-4.35k)
                        [42530, 34000], // Investments (-8.53k)
                        [0, 34000] // Net Savings (+34k)
                    ],
                    backgroundColor: [
                        '#10B981', // emerald-500 (Income)
                        '#10B981', // emerald-500 (Other Income)
                        '#EF4444', // red-500 (Rent drop)
                        '#EF4444', // red-500 (Food drop)
                        '#EF4444', // red-500 (Shopping drop)
                        '#EF4444', // red-500 (Transport drop)
                        '#EF4444', // red-500 (Entertainment drop)
                        '#EF4444', // red-500 (Investments drop)
                        '#10B981' // emerald-500 (Savings)
                    ],
                    borderRadius: 4,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1000,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const index = context.dataIndex;
                                const raw = context.raw;
                                const diff = Math.abs(raw[1] - raw[0]);
                                let labelSign = '';
                                if (index === 0 || index === 1) {
                                    labelSign = '+';
                                } else if (index === 8) {
                                    labelSign = '';
                                } else {
                                    labelSign = '-';
                                }
                                return context.label + ': ' + (raw[1] > raw[0] ? '₹' : '₹') + raw[1].toLocaleString('en-IN') + ' (' + labelSign + '₹' + diff.toLocaleString('en-IN') + ')';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 9,
                                weight: '600'
                            },
                            color: '#4B5563'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 90000,
                        grid: {
                            color: 'rgba(243, 244, 246, 0.6)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'k';
                            },
                            font: {
                                size: 10,
                                weight: '500'
                            },
                            color: '#6B7280'
                        }
                    }
                }
            }
        });
    },

    initForecastChart: function() {
        const ctx = document.getElementById('forecast-chart');
        if (!ctx) return;

        const forecastLabels = Array.from({ length: 7 }, (_, index) => {
            const date = new Date();
            date.setDate(date.getDate() + index * 5);
            return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        });

        this.charts.forecast = new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: forecastLabels,
                datasets: [{
                        label: 'Projected Income',
                        data: [40000, 41000, 42000, 42000, 43500, 44000, 45000],
                        borderColor: '#10B981', // Emerald
                        backgroundColor: 'rgba(16, 185, 129, 0.04)',
                        fill: true,
                        tension: 0.35,
                        borderWidth: 2.5,
                        pointRadius: 2.5,
                        pointBackgroundColor: '#10B981'
                    },
                    {
                        label: 'Projected Expenses',
                        data: [28000, 27500, 29000, 28000, 27000, 26800, 26500],
                        borderColor: '#4F46E5', // Indigo
                        backgroundColor: 'rgba(79, 70, 229, 0.04)',
                        fill: true,
                        tension: 0.35,
                        borderWidth: 2.5,
                        pointRadius: 2.5,
                        pointBackgroundColor: '#4F46E5'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1000,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ₹' + context.parsed.y.toLocaleString('en-IN');
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 9
                            },
                            color: '#6B7280'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 50000,
                        grid: {
                            color: 'rgba(243, 244, 246, 0.6)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'k';
                            },
                            font: {
                                size: 9
                            },
                            color: '#6B7280'
                        }
                    }
                }
            }
        });
    },

    // ========== MODAL MANAGEMENT ==========
    openChatbotModal: function() {
        const modal = document.getElementById('chatbot-modal');
        const modalContent = document.getElementById('chatbot-modal-content');

        if (!modal || !modalContent) return;

        this.state.previousFocus = document.activeElement;
        clearTimeout(this.state.closeTimer);

        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.remove('chatbot-modal-backdrop-exit');
        modalContent.classList.remove('chatbot-modal-exit');
        modal.classList.add('chatbot-modal-backdrop-enter');
        modalContent.classList.add('chatbot-modal-enter');

        this.state.modalOpen = true;

        // Focus input after animation
        setTimeout(() => {
            const input = document.getElementById('modal-chat-input');
            if (input) input.focus();
        }, 350);
    },

    closeChatbotModal: function() {
        const modal = document.getElementById('chatbot-modal');
        const modalContent = document.getElementById('chatbot-modal-content');

        if (!modal || !modalContent) return;

        modal.classList.remove('chatbot-modal-backdrop-enter');
        modalContent.classList.remove('chatbot-modal-enter');

        modal.classList.add('chatbot-modal-backdrop-exit');
        modalContent.classList.add('chatbot-modal-exit');

        this.state.modalOpen = false;

        this.state.closeTimer = setTimeout(() => {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
            modal.classList.remove('chatbot-modal-backdrop-exit');
            modalContent.classList.remove('chatbot-modal-exit');
            if (this.state.previousFocus && this.state.previousFocus.isConnected) {
                this.state.previousFocus.focus();
            }
            this.state.closeTimer = null;
        }, 300);
    },

    // ========== CHAT FUNCTIONALITY ==========
    sendChatMessage: function(message) {
        if (!message || !message.trim()) return;

        // Add user message to history
        this.state.chatHistory.push({
            type: 'user',
            text: message,
            timestamp: new Date()
        });

        // Display user message
        this.displayUserMessage(message);

        // Clear input
        const input = document.getElementById('modal-chat-input');
        if (input) input.value = '';

        // The sample assistant has no live AI/data service. Return a prepared reply.
        setTimeout(() => {
            const response = "Sample reply: This assistant uses prepared responses and cannot access your saved transaction records.";

            this.state.chatHistory.push({
                type: 'ai',
                text: response,
                timestamp: new Date()
            });
            this.displayAIMessage(response);
            this.saveChatHistory();
        }, 500);

        this.saveChatHistory();
    },

    displayUserMessage: function(message) {
        const messagesContainer = document.getElementById('modal-chat-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex items-end gap-3 justify-end';
        messageDiv.innerHTML = `
            <div class="bg-indigo-600 text-white rounded-2xl rounded-br-sm p-3 max-w-xs shadow-sm">
                <p class="text-sm leading-relaxed font-medium">${this.escapeHtml(message)}</p>
            </div>
        `;

        const suggested = messagesContainer.querySelector('.mt-4.space-y-2');
        if (suggested) {
            messagesContainer.insertBefore(messageDiv, suggested);
        } else {
            messagesContainer.appendChild(messageDiv);
        }

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    },

    displayAIMessage: function(message) {
        const messagesContainer = document.getElementById('modal-chat-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex items-start gap-3';
        messageDiv.innerHTML = `
            <div class="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border-2 border-white">
                <i class="fas fa-robot text-white text-xs"></i>
            </div>
            <div class="bg-gray-100 rounded-2xl rounded-tl-sm p-3.5 max-w-xs shadow-sm border border-gray-200">
                <p class="text-sm text-gray-700 leading-relaxed font-medium">${this.escapeHtml(message)}</p>
            </div>
        `;

        const suggested = messagesContainer.querySelector('.mt-4.space-y-2');
        if (suggested) {
            messagesContainer.insertBefore(messageDiv, suggested);
        } else {
            messagesContainer.appendChild(messageDiv);
        }

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    },

    // ========== EVENT LISTENERS ==========
    setupEventListeners: function() {
        const dateButton = document.getElementById('analytics-date-btn');
        if (dateButton && !dateButton.dataset.localWired) {
            dateButton.dataset.localWired = 'true';
            dateButton.addEventListener('click', () => {
                const ranges = [30, 90, 365, Infinity];
                const index = ranges.indexOf(this.state.analyticsRangeDays);
                this.state.analyticsRangeDays = ranges[(index + 1) % ranges.length];
                this.refreshFromLocalTransactions();
            });
        }
        const exportButton = document.getElementById('analytics-export-btn');
        if (exportButton && !exportButton.dataset.localWired) {
            exportButton.dataset.localWired = 'true';
            exportButton.addEventListener('click', () => {
                const items = typeof window.getExpenseFlowTransactions === 'function' ? window.getExpenseFlowTransactions() : [];
                const rows = [['Date', 'Description', 'Category', 'Amount'], ...items.map((item) => [new Date(Number(item.date)).toLocaleDateString('en-IN'), item.title, item.category, item.amount])];
                if (window.ExpenseFlowLocal) window.ExpenseFlowLocal.downloadCsv('expenseflow-analytics.csv', rows);
            });
        }
        if (!document.documentElement.dataset.analyticsDataListener) {
            document.documentElement.dataset.analyticsDataListener = 'true';
            window.addEventListener('expenseflow:transactions-updated', () => this.refreshFromLocalTransactions());
        }
        // Floating button
        const floatingBtn = document.getElementById('floating-chatbot-btn');
        if (floatingBtn && !floatingBtn.dataset.listener) {
            floatingBtn.dataset.listener = 'true';
            floatingBtn.addEventListener('click', () => this.openChatbotModal());
        }

        // Close button
        const closeBtn = document.getElementById('close-modal-chatbot');
        if (closeBtn && !closeBtn.dataset.listener) {
            closeBtn.dataset.listener = 'true';
            closeBtn.addEventListener('click', () => this.closeChatbotModal());
        }

        // Modal backdrop click
        const modal = document.getElementById('chatbot-modal');
        if (modal && !modal.dataset.listener) {
            modal.dataset.listener = 'true';
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeChatbotModal();
                }
            });
        }

        // Send button
        const sendBtn = document.getElementById('send-chat-message');
        if (sendBtn && !sendBtn.dataset.listener) {
            sendBtn.dataset.listener = 'true';
            sendBtn.addEventListener('click', () => {
                const input = document.getElementById('modal-chat-input');
                if (input) this.sendChatMessage(input.value);
            });
        }

        // Enter key to send
        const input = document.getElementById('modal-chat-input');
        if (input && !input.dataset.listener) {
            input.dataset.listener = 'true';
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage(input.value);
                }
            });
        }

        if (!document.documentElement.dataset.chatbotEscapeListener) {
            document.documentElement.dataset.chatbotEscapeListener = 'true';
            document.addEventListener('keydown', (e) => {
                if (!this.state.modalOpen) return;
                if (e.key === 'Escape') {
                    this.closeChatbotModal();
                    return;
                }
                if (e.key === 'Tab') {
                    const modal = document.getElementById('chatbot-modal');
                    const focusable = modal ? modal.querySelectorAll('button:not([disabled]), input:not([disabled])') : [];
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
            });
        }

        // Suggested questions
        const suggestedBtns = document.querySelectorAll('.suggested-question-btn');
        suggestedBtns.forEach(btn => {
            if (btn.dataset.listener) return;
            btn.dataset.listener = 'true';
            btn.addEventListener('click', () => {
                const question = btn.querySelector('span').textContent;
                this.sendChatMessage(question);
            });
        });
    },

    // ========== UTILITY FUNCTIONS ==========
    saveChatHistory: function() {
        try {
            localStorage.setItem('chatHistory', JSON.stringify(this.state.chatHistory));
        } catch (e) {
            console.error('Failed to save chat history:', e);
        }
    },

    loadChatHistory: function() {
        try {
            const saved = localStorage.getItem('chatHistory');
            if (saved) {
                const parsedHistory = JSON.parse(saved);
                this.state.chatHistory = Array.isArray(parsedHistory) ? parsedHistory : [];
                const messagesContainer = document.getElementById('modal-chat-messages');
                if (messagesContainer) {
                    const welcomeMsg = messagesContainer.querySelector('.flex.items-start.gap-3');
                    const suggestedContainer = messagesContainer.querySelector('.mt-4.space-y-2');

                    messagesContainer.innerHTML = '';
                    if (welcomeMsg) messagesContainer.appendChild(welcomeMsg);

                    this.state.chatHistory.forEach(msg => {
                        if (!msg || typeof msg !== 'object') return;
                        const messageText = String(msg && msg.text ? msg.text : '');
                        if (msg.type === 'user') {
                            this.displayUserMessage(messageText);
                        } else if (msg.type === 'ai') {
                            this.displayAIMessage(messageText.startsWith('Sample reply:') ? messageText : `Saved sample reply: ${messageText}`);
                        }
                    });

                    if (suggestedContainer) messagesContainer.appendChild(suggestedContainer);
                }
            }
        } catch (e) {
            console.error('Failed to load chat history:', e);
        }
    },

    escapeHtml: function(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
};

function toggleAddTransactionBtnVisibility() {
    const addBtn = document.getElementById('add-transaction-btn');
    if (!addBtn) return;
    const hideOnHashes = ['#analytics', '#budgets', '#trips-splits'];
    if (hideOnHashes.includes(window.location.hash)) {
        addBtn.style.setProperty('display', 'none', 'important');
    } else {
        addBtn.style.setProperty('display', 'flex', 'important');
    }
}

// Initialization logic is fully handled via the expenseflow:route-loaded event listener.

// ========== BUDGETS CONTROLLER ==========
const BudgetsApp = {
    initialized: false,

    init: function() {
        if (window.LocalFrontendFeatures && document.getElementById('budget-category-grid')) {
            window.LocalFrontendFeatures.initBudgets();
            return;
        }
        // Wire up adjustments accept buttons
        const acceptBtns = document.querySelectorAll('.adjustment-accept-btn');
        acceptBtns.forEach(btn => {
            if (btn.dataset.listener) return;
            btn.dataset.listener = 'true';
            btn.addEventListener('click', function(e) {
                const parent = e.target.closest('.flex');
                if (parent) {
                    const titleNode = parent.querySelector('p');
                    const titleText = titleNode ? titleNode.textContent : 'Adjustment';
                    alert(`Budget Adjustment "${titleText}" successfully accepted!`);
                }
            });
        });

        // Wire up Add Note button
        const addNoteBtn = document.getElementById('add-note-btn');
        if (addNoteBtn && !addNoteBtn.dataset.listener) {
            addNoteBtn.dataset.listener = 'true';
            addNoteBtn.addEventListener('click', function() {
                const text = prompt("Enter Note or Reminder text:");
                if (text && text.trim()) {
                    const notesContainer = document.getElementById('notes-container');
                    if (notesContainer) {
                        const noteDiv = document.createElement('div');
                        noteDiv.className = 'bg-gray-50 border border-gray-200 p-4 rounded-xl flex items-start gap-3 hover:bg-gray-100/50 transition';
                        noteDiv.innerHTML = `
                            <div class="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0 text-sm">
                                💡
                            </div>
                            <div>
                                <p class="text-xs text-gray-800 leading-relaxed font-semibold">${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
                                <span class="text-[9px] text-gray-400 font-bold block mt-2 uppercase tracking-wide">Just Now</span>
                            </div>
                        `;
                        notesContainer.appendChild(noteDiv);
                    }
                }
            });
        }

        // Wire up Create Budget button
        const createBtn = document.getElementById('create-new-budget');
        if (createBtn && !createBtn.dataset.listener) {
            createBtn.dataset.listener = 'true';
            createBtn.addEventListener('click', function() {
                const name = prompt("Enter new budget category name:");
                if (name && name.trim()) {
                    alert(`Budget category "${name}" initiated!`);
                }
            });
        }
    }
};

window.initBudgetsPage = function() {
    BudgetsApp.init();
};

// ========== TRIPS CONTROLLER ==========
const TripsApp = {
    initialized: false,

    init: function() {
        if (window.LocalFrontendFeatures && document.getElementById('add-trip-expense-form')) {
            window.LocalFrontendFeatures.initTrips();
            return;
        }
        // 1. Wire up split logic buttons toggle styles
        const splitBtns = document.querySelectorAll('.split-logic-btn');
        splitBtns.forEach(btn => {
            if (btn.dataset.listener) return;
            btn.dataset.listener = 'true';
            btn.addEventListener('click', function(e) {
                // Remove active classes from all siblings
                splitBtns.forEach(b => {
                    b.classList.remove('border-indigo-300', 'bg-indigo-50', 'text-indigo-600');
                    b.classList.add('border-gray-300', 'bg-white', 'text-gray-700');
                });
                // Add active classes to clicked button
                btn.classList.remove('border-gray-300', 'bg-white', 'text-gray-700');
                btn.classList.add('border-indigo-300', 'bg-indigo-50', 'text-indigo-600');
            });
        });

        // 2. Wire up category filter tabs highlight styles
        const filterTabs = document.querySelectorAll('.trip-filter-tab');
        const tripExpensesList = document.getElementById('trip-expenses-list');
        let activeTripFilter = 'all';
        const applyTripFilter = () => {
            if (!tripExpensesList) return;
            Array.from(tripExpensesList.children).forEach((expense) => {
                expense.classList.toggle('hidden', activeTripFilter !== 'all' && expense.dataset.category !== activeTripFilter);
            });
        };
        filterTabs.forEach(tab => {
            if (tab.dataset.listener) return;
            tab.dataset.listener = 'true';
            tab.addEventListener('click', function() {
                    activeTripFilter = tab.dataset.filter || 'all';
                filterTabs.forEach(t => {
                    t.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-600');
                    t.classList.add('bg-white', 'text-gray-700', 'border-gray-300', 'hover:bg-gray-50');
                });
                tab.classList.remove('bg-white', 'text-gray-700', 'border-gray-300', 'hover:bg-gray-50');
                tab.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
                    filterTabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
                    applyTripFilter();
            });
        });

        // 3. Wire up Settle Up (UPI) triggers
        const settleBtns = document.querySelectorAll('.settle-upi-btn');
        settleBtns.forEach(btn => {
            if (btn.dataset.listener) return;
            btn.dataset.listener = 'true';
            btn.addEventListener('click', function(e) {
                const parent = e.target.closest('.p-2.5');
                let owesText = "Settlement";
                if (parent) {
                    const textNode = parent.querySelector('.flex.items-center');
                    if (textNode) owesText = textNode.textContent.trim().replace(/\s+/g, ' ');
                }
                alert(`Initiating UPI payment for: ${owesText}`);
            });
        });

        // 4. Form Submit handler logic
        const form = document.getElementById('add-trip-expense-form');
        if (form && !form.dataset.listener) {
            form.dataset.listener = 'true';
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const amount = document.getElementById('trip-expense-amount').value;
                const category = document.getElementById('trip-expense-category').value;
                const date = document.getElementById('trip-expense-date').value;
                const paidBy = document.getElementById('trip-expense-paidby').value;
                const note = document.getElementById('trip-expense-note').value;

                alert(`Expense Saved!\nAmount: ₹${amount}\nCategory: ${category}\nPaid By: ${paidBy}\nDate: ${date}\nNote: ${note}`);

                // Add new list item dynamically
                const list = document.getElementById('trip-expenses-list');
                if (list) {
                    const newDiv = document.createElement('div');
                    newDiv.className = 'bg-white rounded-lg p-3.5 border border-gray-200 shadow-xs hover:shadow-md transition duration-200';
                    const categoryKey = category.toLowerCase();
                    newDiv.dataset.category = categoryKey.includes('food') ? 'food' :
                        categoryKey.includes('transport') ? 'transportation' :
                        categoryKey.includes('accommodation') || categoryKey.includes('stay') ? 'stay' :
                        categoryKey.includes('activit') ? 'activities' : 'others';

                    // Emoji select based on category
                    let emoji = '💸';
                    if (category.toLowerCase().includes('food')) emoji = '🍿';
                    if (category.toLowerCase().includes('accommodation') || category.toLowerCase().includes('stay')) emoji = '🏨';
                    if (category.toLowerCase().includes('transport')) emoji = '🚕';
                    if (category.toLowerCase().includes('activity')) emoji = '🏄';
                    if (category.toLowerCase().includes('shopping')) emoji = '🛍️';
                    if (category.toLowerCase().includes('entertainment')) emoji = '🎬';

                    newDiv.innerHTML = `
                         <div class="flex items-start justify-between gap-3">
                            <div class="flex items-start gap-3 flex-1 min-w-0">
                                <div class="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 text-sm">
                                    ${emoji}
                                </div>
                                <div class="truncate">
                                    <p class="text-xs font-bold text-gray-800 truncate">${note || category}</p>
                                    <p class="text-[10px] text-gray-500 font-semibold mt-0.5 font-semibold">Paid by ${paidBy} • ${date}</p>
                                    <div class="flex items-center -space-x-1.5 mt-2">
                                        <div class="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-bold border border-white">R</div>
                                        <div class="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-bold border border-white">P</div>
                                        <span class="text-[9px] text-gray-400 font-bold ml-2 tracking-wide font-semibold">+2</span>
                                    </div>
                                </div>
                            </div>
                            <div class="flex items-start gap-1 flex-shrink-0">
                                <span class="text-xs font-black text-gray-900">₹${amount}</span>
                                <button class="p-1 text-gray-400 hover:text-gray-600 transition" aria-label="Transaction Options">
                                    <i class="fas fa-ellipsis-v text-[10px]"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    list.insertBefore(newDiv, list.firstChild);
                    applyTripFilter();
                }
                form.reset();
            });
        }

        // 5. New Trip custom naming logic
        const newTripBtn = document.getElementById('create-new-trip');
        if (newTripBtn && !newTripBtn.dataset.listener) {
            newTripBtn.dataset.listener = 'true';
            newTripBtn.addEventListener('click', function() {
                const name = prompt("Enter new Trip details name:");
                if (name && name.trim()) {
                    alert(`New Trip group "${name}" created!`);
                }
            });
        }
    }
};

window.initTripsPage = function() {
    TripsApp.init();
};

window.initAnalytics = function() {
    AnalyticsApp.initialized = false;
    AnalyticsApp.init();
};

window.initBudgets = function() {
    BudgetsApp.init();
};

window.initTrips = function() {
    TripsApp.init();
};

window.initTransactions = function() {
    if (typeof window.initTransactionsPage === 'function') {
        window.initTransactionsPage();
    }
};

// Event listener for route loading replacing MutationObserver
document.addEventListener('expenseflow:route-loaded', (e) => {
    const route = e.detail.route;
    
    // Control Add Transaction button visibility on route change
    const addBtn = document.getElementById('add-transaction-btn');
    if (addBtn) {
        const hideOnRoutes = ['analytics', 'budgets', 'trips-splits', 'notifications'];
        if (hideOnRoutes.includes(route)) {
            addBtn.style.setProperty('display', 'none', 'important');
        } else {
            addBtn.style.setProperty('display', 'flex', 'important');
        }
    }

    // Execute only on route-loaded for specific route
    if (route === 'analytics' || route === '') {
        window.initAnalytics();
    } else if (route === 'budgets') {
        window.initBudgets();
    } else if (route === 'trips-splits') {
        window.initTrips();
    } else if (route === 'transactions') {
        window.initTransactions();
    } else if (route === 'notifications') {
        if (typeof window.initNotifications === 'function') {
            window.initNotifications();
        }
    }
});
