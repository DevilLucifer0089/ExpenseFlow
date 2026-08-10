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
        chatHistory: []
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

        this.initializeCharts();
        this.setupEventListeners();
        this.loadChatHistory();
    },

    // ========== CHART INITIALIZATION ==========
    initializeCharts: function() {
        this.initSpendingChart();
        this.initWaterfallChart();
        this.initForecastChart();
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

        this.charts.forecast = new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['1 Jul', '5 Jul', '10 Jul', '15 Jul', '20 Jul', '25 Jul', '30 Jul'],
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

        modal.style.display = 'flex';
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

        setTimeout(() => {
            modal.style.display = 'none';
            modal.classList.remove('chatbot-modal-backdrop-exit');
            modalContent.classList.remove('chatbot-modal-exit');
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

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "That's a great question! Based on your spending patterns, I notice your food expenses have increased by 15% this month.",
                "I can help with that! Your entertainment spending is trending upward. Would you like suggestions for optimization?",
                "Looking at your data, your savings have increased by 12.5% - great job! Keep it up!",
                "Your monthly growth is at 8.4%. This is a positive trend. Let me analyze your spending categories."
            ];
            const response = responses[Math.floor(Math.random() * responses.length)];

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
                <p class="text-xs leading-relaxed font-medium">${this.escapeHtml(message)}</p>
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
                <p class="text-xs text-gray-700 leading-relaxed font-medium">${this.escapeHtml(message)}</p>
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
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage(input.value);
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
                this.state.chatHistory = JSON.parse(saved);
                const messagesContainer = document.getElementById('modal-chat-messages');
                if (messagesContainer) {
                    const welcomeMsg = messagesContainer.querySelector('.flex.items-start.gap-3');
                    const suggestedContainer = messagesContainer.querySelector('.mt-4.space-y-2');

                    messagesContainer.innerHTML = '';
                    if (welcomeMsg) messagesContainer.appendChild(welcomeMsg);

                    this.state.chatHistory.forEach(msg => {
                        if (msg.type === 'user') {
                            this.displayUserMessage(msg.text);
                        } else if (msg.type === 'ai') {
                            this.displayAIMessage(msg.text);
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
                                <p class="text-xs text-gray-805 leading-relaxed font-semibold">${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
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
        filterTabs.forEach(tab => {
            if (tab.dataset.listener) return;
            tab.dataset.listener = 'true';
            tab.addEventListener('click', function() {
                filterTabs.forEach(t => {
                    t.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-605', 'border-indigo-600');
                    t.classList.add('bg-white', 'text-gray-700', 'border-gray-300', 'hover:bg-gray-50');
                });
                tab.classList.remove('bg-white', 'text-gray-700', 'border-gray-300', 'hover:bg-gray-50');
                tab.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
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