/* Frontend-only interactions that persist in this browser. */
(function () {
  const store = () => window.ExpenseFlowLocal;
  const money = (value) => `₹${window.formatExpenseFlowAmount ? window.formatExpenseFlowAmount(value) : Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
  const safe = (value) => store().escape(value);
  const todayKey = () => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; };
  const transactions = () => typeof window.getExpenseFlowTransactions === "function" ? window.getExpenseFlowTransactions() : [];
  window.formatExpenseFlowAmount = (value) => {
    const settings = store().get("settings", {});
    const locale = settings["setting-3"] === "US" ? "en-US" : settings["setting-3"] === "EU" ? "de-DE" : "en-IN";
    return Number(value || 0).toLocaleString(locale, { maximumFractionDigits: 2 });
  };
  const defaultBudgets = [
    { id: "groceries", category: "Groceries", limit: 10000 },
    { id: "entertainment", category: "Entertainment", limit: 5000 },
    { id: "travel", category: "Travel", limit: 12000 },
    { id: "food", category: "Food & Dining", limit: 8000 },
    { id: "transport", category: "Transportation", limit: 5000 },
    { id: "bills", category: "Bills & Utilities", limit: 6000 }
  ];

  const LocalFrontendFeatures = {
    budgetRange: "month",
    initBudgets() {
      const grid = document.getElementById("budget-category-grid");
      if (!grid) return;
      if (!Array.isArray(store().get("budgets", null))) store().set("budgets", defaultBudgets);
      this.checkRecurringReminders();
      this.renderBudgets();
      this.initBudgetControls();
      this.initBudgetNotes();
      this.initBudgetRules();
      this.initBudgetCalendar();
      this.renderBudgetRecords();
    },
    renderBudgets() {
      const grid = document.getElementById("budget-category-grid");
      if (!grid) return;
      const budgets = store().get("budgets", defaultBudgets);
      const now = new Date();
      const spend = {};
      transactions().forEach((txn) => {
        const date = new Date(Number(txn.date));
        if (Number(txn.amount) < 0 && (this.budgetRange === "all" || (date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()))) {
          spend[txn.category] = (spend[txn.category] || 0) + Math.abs(Number(txn.amount));
        }
      });
      const total = budgets.reduce((sum, budget) => sum + Number(budget.limit || 0), 0);
      const used = Object.values(spend).reduce((sum, amount) => sum + amount, 0);
      const setText = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
      setText("budget-total-value", money(total)); setText("budget-used-value", money(used)); setText("budget-remaining-value", money(Math.max(total - used, 0)));
      setText("budget-overview-title", `${this.budgetRange === "month" ? now.toLocaleDateString("en-IN", { month: "long" }) : "All-time"} Budget Overview`);
      setText("budget-date-label", this.budgetRange === "month" ? now.toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "All Dates");
      grid.innerHTML = budgets.map((budget) => {
        const amount = spend[budget.category] || 0;
        const limit = Math.max(Number(budget.limit) || 0, 0);
        const pct = limit ? Math.min(Math.round(amount / limit * 100), 100) : 0;
        const color = pct >= 100 ? "rose" : pct >= 70 ? "amber" : "emerald";
        return `<article class="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <div class="flex items-center justify-between gap-2 mb-3"><div class="flex items-center gap-2.5 min-w-0"><div class="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">💰</div><span class="text-xs font-bold text-gray-800 truncate">${safe(budget.category)}</span></div><div class="flex gap-2"><button type="button" class="budget-edit-btn text-indigo-600" data-id="${safe(budget.id)}" aria-label="Edit ${safe(budget.category)} budget">Edit</button><button type="button" class="budget-delete-btn text-rose-600" data-id="${safe(budget.id)}" aria-label="Delete ${safe(budget.category)} budget">×</button></div></div>
          <p class="text-xs font-semibold text-gray-500 mb-2">${money(amount)} <span class="text-gray-400">/ ${money(limit)}</span></p><div class="h-1.5 bg-gray-100 rounded-full mb-2.5 overflow-hidden"><div class="h-full bg-${color}-500 rounded-full" style="width:${pct}%"></div></div><div class="flex justify-between text-[10px] font-bold"><span class="text-${color}-600">${pct}% used</span><span class="text-gray-600">Left: ${money(Math.max(limit - amount, 0))}</span></div>
        </article>`;
      }).join("") || `<p class="text-sm text-gray-500">No budgets yet. Choose Create Budget to add one.</p>`;
    },
    renderBudgetRecords() {
      const goalButton = document.querySelector('[aria-label="Add new goal"]');
      const goalList = goalButton?.parentElement?.querySelector(".space-y-3");
      if (goalList) { goalList.innerHTML = ""; const goals = store().get("budget-goals", []); goals.forEach((goal) => { const row = document.createElement("div"); row.dataset.localBudgetRecord = goal.id; row.className = "p-2 rounded-lg bg-indigo-50 text-xs"; const pct = Math.min(Math.round(Number(goal.saved || 0) / Number(goal.target || 1) * 100), 100); row.innerHTML = `<div class="flex justify-between gap-2"><strong>${safe(goal.name)}</strong><span>${pct}%</span></div><div class="h-1 bg-white rounded-full overflow-hidden mt-2"><div class="h-full bg-indigo-600" style="width:${pct}%"></div></div><p class="mt-1 text-gray-500">${money(goal.saved)} / ${money(goal.target)}${goal.monthlyTarget ? ` · ${money(goal.monthlyTarget)}/mo target` : ""}</p><div class="flex gap-3 mt-2"><button type="button" class="goal-add-funds text-indigo-700 font-bold" data-id="${safe(goal.id)}">Add funds</button><button type="button" class="goal-edit text-gray-600" data-id="${safe(goal.id)}">Edit</button><button type="button" class="goal-delete text-rose-600" data-id="${safe(goal.id)}">Delete</button></div>`; goalList.append(row); }); if (!goals.length) goalList.innerHTML = '<p class="text-xs text-gray-500">No local goals yet.</p>'; }
      const recurringButton = document.querySelector('[aria-label="Add recurring budget"]');
      const recurringList = recurringButton?.parentElement?.querySelector(".space-y-2");
      if (recurringList) { recurringList.innerHTML = ""; const items = store().get("recurring-budgets", []); items.forEach((item) => { const row = document.createElement("div"); row.dataset.localBudgetRecord = item.id; row.className = "p-2 rounded-lg bg-gray-50 text-xs flex items-center justify-between gap-2"; row.innerHTML = `<span>${safe(item.name)} · ${money(item.amount)} · ${safe(item.frequency)} · next ${safe(item.nextDue || "not scheduled")}</span><button type="button" class="recurring-delete text-rose-600" data-id="${safe(item.id)}" aria-label="Delete recurring reminder">×</button>`; recurringList.append(row); }); if (!items.length) recurringList.innerHTML = '<p class="text-xs text-gray-500">No recurring reminders yet.</p>'; }
      const templateButton = document.querySelector('[aria-label="Create new template"]');
      const templateList = templateButton?.parentElement?.querySelector(".space-y-2");
      if (templateList) { templateList.querySelectorAll("[data-local-budget-record]").forEach((node) => node.remove()); store().get("budget-templates", []).forEach((template) => { const row = document.createElement("div"); row.dataset.localBudgetRecord = template.id; row.className = "flex items-center justify-between gap-2 p-2 rounded bg-indigo-50 text-xs"; row.innerHTML = `<span>${safe(template.name)}</span><button type="button" class="apply-local-template text-indigo-700 font-bold" data-id="${safe(template.id)}">Use</button>`; templateList.append(row); row.querySelector("button").addEventListener("click", () => { const values = store().get("budget-templates", []).find((item) => item.id === template.id); if (values && confirm(`Apply ${values.name}? This adds its categories to your current budgets.`)) { const budgets = store().get("budgets", defaultBudgets); budgets.push(...values.budgets.map((item) => ({ ...item, id: store().id() }))); store().set("budgets", budgets); this.renderBudgets(); } }); }); }
    },
    initBudgetControls() {
      const grid = document.getElementById("budget-category-grid");
      if (grid && !grid.dataset.localWired) {
        grid.dataset.localWired = "true";
        grid.addEventListener("click", (event) => {
          const edit = event.target.closest(".budget-edit-btn");
          const remove = event.target.closest(".budget-delete-btn");
          let budgets = store().get("budgets", defaultBudgets);
          if (edit) {
            const item = budgets.find((budget) => String(budget.id) === edit.dataset.id);
            if (!item) return;
            const value = prompt(`New monthly limit for ${item.category}:`, String(item.limit));
            if (value === null) return;
            const limit = Number(value);
            if (!Number.isFinite(limit) || limit <= 0) return alert("Enter a positive budget amount.");
            item.limit = limit; store().set("budgets", budgets); this.renderBudgets();
          }
          if (remove && confirm("Delete this budget category?")) {
            store().set("budgets", budgets.filter((budget) => String(budget.id) !== remove.dataset.id)); this.renderBudgets();
          }
        });
      }
      const create = document.getElementById("create-new-budget");
      if (create && !create.dataset.localWired) {
        create.dataset.localWired = "true";
        create.addEventListener("click", () => {
          const category = prompt("Budget category name:"); if (!category?.trim()) return;
          const limit = Number(prompt("Monthly limit in rupees:", "5000"));
          if (!Number.isFinite(limit) || limit <= 0) return alert("Enter a positive budget amount.");
          const budgets = store().get("budgets", defaultBudgets);
          budgets.push({ id: store().id(), category: category.trim(), limit });
          if (store().set("budgets", budgets)) this.renderBudgets();
        });
      }
      const range = document.getElementById("budget-date-range");
      if (range && !range.dataset.localWired) {
        range.dataset.localWired = "true";
        range.addEventListener("click", () => { this.budgetRange = this.budgetRange === "month" ? "all" : "month"; range.setAttribute("aria-label", this.budgetRange === "month" ? "Showing this month" : "Showing all dates"); this.renderBudgets(); });
      }
      document.querySelectorAll(".adjustment-accept-btn").forEach((button) => {
        if (button.dataset.localWired) return; button.dataset.localWired = "true";
        button.addEventListener("click", () => {
          const card = button.closest(".bg-white"); const label = card?.querySelector("p")?.textContent?.trim() || "Adjustment";
          const category = prompt(`Save this suggestion as a budget category. Category name:`, label.replace(/^(increase|reduce)\s+/i, ""));
          if (!category?.trim()) return;
          const limit = Number(prompt("Set the monthly limit in rupees:", "5000")); if (!Number.isFinite(limit) || limit <= 0) return;
          const budgets = store().get("budgets", defaultBudgets); budgets.push({ id: store().id(), category: category.trim(), limit }); store().set("budgets", budgets); this.renderBudgets();
        });
      });
      document.querySelectorAll('[aria-label^="Use "][aria-label$=" budget template"]').forEach((button) => {
        if (button.dataset.localWired) return; button.dataset.localWired = "true";
        button.addEventListener("click", () => {
          const cardName = button.closest(".flex.items-center.justify-between")?.querySelector("p")?.textContent || "Budget template";
          if (!confirm(`Add the ${cardName} sample categories to your local budgets?`)) return;
          const templates = cardName.startsWith("Family") ? [{ category: "Groceries", limit: 14000 }, { category: "Housing", limit: 18000 }, { category: "Transport", limit: 6000 }] : cardName.startsWith("Student") ? [{ category: "Food & Dining", limit: 5000 }, { category: "Books", limit: 2000 }, { category: "Transport", limit: 2500 }] : [{ category: "Food & Dining", limit: 7000 }, { category: "Bills & Utilities", limit: 6000 }, { category: "Transportation", limit: 4000 }];
          const budgets = store().get("budgets", defaultBudgets); templates.forEach((item) => budgets.push({ id: store().id(), ...item })); store().set("budgets", budgets); this.renderBudgets();
        });
      });
      const addGoal = document.querySelector('[aria-label="Add new goal"]');
      if (addGoal && !addGoal.dataset.localWired) { addGoal.dataset.localWired = "true"; addGoal.addEventListener("click", () => { const name = prompt("Savings goal name:"); if (!name?.trim()) return; const target = Number(prompt("Goal amount in rupees:", "10000")); if (!Number.isFinite(target) || target <= 0) return alert("Enter a positive goal amount."); const goals = store().get("budget-goals", []); goals.push({ id: store().id(), name: name.trim(), target, saved: 0 }); if (store().set("budget-goals", goals)) this.renderBudgetRecords(); }); }
      const goalList = addGoal?.parentElement?.querySelector(".space-y-3");
      if (goalList && !goalList.dataset.localWired) { goalList.dataset.localWired = "true"; goalList.addEventListener("click", (event) => { const button = event.target.closest("button[data-id]"); if (!button) return; const goals = store().get("budget-goals", []); const goal = goals.find((item) => String(item.id) === button.dataset.id); if (!goal) return; if (button.classList.contains("goal-add-funds")) { const amount = Number(prompt(`Amount to add to ${goal.name}:`, "500")); if (!Number.isFinite(amount) || amount <= 0) return alert("Enter a positive amount."); goal.saved = Number(goal.saved || 0) + amount; } else if (button.classList.contains("goal-edit")) { const name = prompt("Goal name:", goal.name); if (name === null || !name.trim()) return; const target = Number(prompt("Target amount:", String(goal.target))); if (!Number.isFinite(target) || target <= 0) return alert("Enter a positive target."); goal.name = name.trim(); goal.target = target; } else if (button.classList.contains("goal-delete")) { if (!confirm(`Delete the ${goal.name} goal?`)) return; store().set("budget-goals", goals.filter((item) => String(item.id) !== button.dataset.id)); this.renderBudgetRecords(); return; } if (store().set("budget-goals", goals)) this.renderBudgetRecords(); }); }
      const addRecurring = document.querySelector('[aria-label="Add recurring budget"]');
      if (addRecurring && !addRecurring.dataset.localWired) { addRecurring.dataset.localWired = "true"; addRecurring.addEventListener("click", () => { const name = prompt("Recurring budget name:"); if (!name?.trim()) return; const amount = Number(prompt("Amount in rupees:", "1000")); if (!Number.isFinite(amount) || amount <= 0) return alert("Enter a positive amount."); const frequencyInput = (prompt("Frequency (weekly, monthly, yearly):", "monthly") || "monthly").trim().toLowerCase(); const frequency = ["weekly", "monthly", "yearly"].includes(frequencyInput) ? frequencyInput : "monthly"; const items = store().get("recurring-budgets", []); items.push({ id: store().id(), name: name.trim(), amount, frequency, nextDue: todayKey() }); if (store().set("recurring-budgets", items)) { this.checkRecurringReminders(); this.renderBudgetRecords(); } }); }
      const recurringList = addRecurring?.parentElement?.querySelector(".space-y-2");
      if (recurringList && !recurringList.dataset.localWired) { recurringList.dataset.localWired = "true"; recurringList.addEventListener("click", (event) => { const button = event.target.closest(".recurring-delete"); if (!button || !confirm("Delete this recurring reminder?")) return; store().set("recurring-budgets", store().get("recurring-budgets", []).filter((item) => String(item.id) !== button.dataset.id)); this.renderBudgetRecords(); }); }
      const createTemplate = Array.from(document.querySelectorAll("button[aria-label='Create new template']"))[0];
      if (createTemplate && !createTemplate.dataset.localWired) { createTemplate.dataset.localWired = "true"; createTemplate.addEventListener("click", () => { const name = prompt("Name this budget template:"); if (!name?.trim()) return; const templates = store().get("budget-templates", []); templates.push({ id: store().id(), name: name.trim(), budgets: store().get("budgets", defaultBudgets) }); if (store().set("budget-templates", templates)) { this.renderBudgetRecords(); alert(`“${name.trim()}” saved as a local template.`); } }); }
      const viewAllCategories = Array.from(document.querySelectorAll('[aria-label="View all categories"]'))[0];
      if (viewAllCategories && !viewAllCategories.dataset.localWired) { viewAllCategories.dataset.localWired = "true"; viewAllCategories.addEventListener("click", () => document.getElementById("budget-category-grid")?.scrollIntoView({ behavior: "smooth", block: "start" })); }
      const viewAllNotes = Array.from(document.querySelectorAll('[aria-label="Manage all notes"]'))[0];
      if (viewAllNotes && !viewAllNotes.dataset.localWired) { viewAllNotes.dataset.localWired = "true"; viewAllNotes.addEventListener("click", () => { const notes = store().get("budget-notes", []); alert(`${notes.length} saved local note(s). Use × beside a note to remove it.`); }); }
      const viewTargets = [["View all suggestions", ".adjustment-accept-btn"], ["View all goals", '[aria-label="Add new goal"]'], ["View all templates", '[aria-label="Create new template"]'], ["View all recurring budgets", '[aria-label="Add recurring budget"]']];
      viewTargets.forEach(([label, selector]) => { const button = document.querySelector(`[aria-label="${label}"]`); if (!button || button.dataset.localWired) return; button.dataset.localWired = "true"; button.addEventListener("click", () => { const target = document.querySelector(selector); target?.closest(".bg-white")?.scrollIntoView({ behavior: "smooth", block: "center" }); }); });
      const manageRules = Array.from(document.querySelectorAll('[aria-label="Manage rules"]'))[0];
      if (manageRules && !manageRules.dataset.localWired) { manageRules.dataset.localWired = "true"; manageRules.addEventListener("click", () => manageRules.closest(".bg-white")?.scrollIntoView({ behavior: "smooth", block: "center" })); }
      if (!document.documentElement.dataset.budgetTxnListener) { document.documentElement.dataset.budgetTxnListener = "true"; window.addEventListener("expenseflow:transactions-updated", () => { if (document.getElementById("budget-category-grid")) this.renderBudgets(); }); }
    },
    initBudgetCalendar() {
      const card = Array.from(document.querySelectorAll("#content-container h2")).find((node) => node.textContent.trim() === "Budget Calendar")?.closest(".bg-white");
      if (!card || card.dataset.localCalendarWired) return;
      card.dataset.localCalendarWired = "true";
      const headerButton = card.querySelector('[aria-label="Add calendar event"], [aria-label="View all calendar events"]');
      const list = card.querySelector(".space-y-3");
      if (!list) return;
      const render = () => {
        const events = store().get("budget-calendar", []);
        const prefs = store().get("local-notification-preferences", { reminders: true }); let changed = false;
        events.forEach((item) => { if (item.date <= todayKey() && !item.notified) { if (prefs.reminders !== false) store().notify("Budget calendar reminder", `${item.title}${Number(item.amount) ? ` · ${money(item.amount)}` : ""} is due.`, "Budget"); item.notified = true; changed = true; } });
        if (changed) store().set("budget-calendar", events);
        list.innerHTML = events.length ? events.sort((a,b) => a.date.localeCompare(b.date)).map((item) => `<div class="flex items-center justify-between gap-2 p-2 border-b border-gray-100"><div class="min-w-0"><p class="text-xs font-bold text-gray-800">${safe(item.title)}</p><p class="text-[10px] text-gray-500">${safe(item.date)}${item.note ? ` · ${safe(item.note)}` : ""}</p></div><div class="flex items-center gap-2"><span class="text-xs font-bold">${Number(item.amount) ? money(item.amount) : "Reminder"}</span><button type="button" class="calendar-edit text-indigo-600" data-id="${safe(item.id)}">Edit</button><button type="button" class="calendar-delete text-rose-600" data-id="${safe(item.id)}">×</button></div></div>`).join("") : '<p class="text-xs text-gray-500 py-2">No calendar reminders yet.</p>';
      };
      if (headerButton) { headerButton.textContent = "Add event"; headerButton.setAttribute("aria-label", "Add calendar event"); headerButton.addEventListener("click", () => { const title = prompt("Reminder title:"); if (!title?.trim()) return; const date = prompt("Date (YYYY-MM-DD):", todayKey()); if (!date || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date)) return alert("Enter a date in YYYY-MM-DD format."); const amount = Number(prompt("Amount (enter 0 if not applicable):", "0")); if (!Number.isFinite(amount) || amount < 0) return alert("Enter a valid amount."); const note = prompt("Optional note:", "") || ""; const events = store().get("budget-calendar", []); events.push({ id: store().id(), title: title.trim(), date, amount, note: note.trim() }); if (store().set("budget-calendar", events)) render(); }); }
      list.addEventListener("click", (event) => { const button = event.target.closest("button[data-id]"); if (!button) return; let events = store().get("budget-calendar", []); const item = events.find((entry) => entry.id === button.dataset.id); if (!item) return; if (button.classList.contains("calendar-delete")) { if (!confirm(`Delete ${item.title}?`)) return; events = events.filter((entry) => entry.id !== item.id); } else { const title = prompt("Reminder title:", item.title); if (title === null || !title.trim()) return; const date = prompt("Date (YYYY-MM-DD):", item.date); if (!date || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date)) return alert("Enter a date in YYYY-MM-DD format."); const amount = Number(prompt("Amount (0 if not applicable):", String(item.amount || 0))); if (!Number.isFinite(amount) || amount < 0) return alert("Enter a valid amount."); const note = prompt("Optional note:", item.note || ""); if (note === null) return; item.title = title.trim(); item.date = date; item.amount = amount; item.note = note.trim(); item.notified = false; } if (store().set("budget-calendar", events)) render(); });
      render();
    },
    checkRecurringReminders() {
      const items = store().get("recurring-budgets", []); const today = todayKey(); const notificationPrefs = store().get("local-notification-preferences", { reminders: true }); let changed = false;
      items.forEach((item) => { if (!item.nextDue) { item.nextDue = today; changed = true; } if (item.nextDue > today) return; if (item.lastNotified !== item.nextDue && notificationPrefs.reminders !== false) store().notify("Recurring budget reminder", `${item.name}: ${money(item.amount)} is due.`, "Budget"); let due = new Date(`${item.nextDue}T12:00:00`); item.lastNotified = item.nextDue; do { if (item.frequency === "weekly") due.setDate(due.getDate() + 7); else if (item.frequency === "yearly") due.setFullYear(due.getFullYear() + 1); else due.setMonth(due.getMonth() + 1); } while (due <= new Date(`${today}T12:00:00`)); item.nextDue = `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, "0")}-${String(due.getDate()).padStart(2, "0")}`; changed = true; });
      if (changed) store().set("recurring-budgets", items);
    },
    initBudgetNotes() {
      const container = document.getElementById("notes-container"); const add = document.getElementById("add-note-btn");
      if (!container || !add || add.dataset.localWired) return; add.dataset.localWired = "true";
      const notes = store().get("budget-notes", []);
      const render = () => {
        container.querySelectorAll("[data-local-note]").forEach((node) => node.remove());
        store().get("budget-notes", []).forEach((note) => { const card = document.createElement("div"); card.dataset.localNote = note.id; card.className = "bg-gray-50 border border-gray-200 p-4 rounded-xl flex items-start justify-between gap-2"; card.innerHTML = `<p class="text-xs text-gray-800 font-semibold">${safe(note.text)}</p><button type="button" class="delete-local-note text-rose-600" data-id="${safe(note.id)}" aria-label="Delete note">×</button>`; container.append(card); });
      };
      if (!notes.length) store().set("budget-notes", []); render();
      add.addEventListener("click", () => { const text = prompt("Enter a note or reminder:"); if (!text?.trim()) return; const list = store().get("budget-notes", []); list.unshift({ id: store().id(), text: text.trim() }); store().set("budget-notes", list); render(); });
      container.addEventListener("click", (event) => { const btn = event.target.closest(".delete-local-note"); if (!btn) return; store().set("budget-notes", store().get("budget-notes", []).filter((note) => note.id !== btn.dataset.id)); render(); });
    },
    initBudgetRules() {
      document.querySelectorAll("#budget-category-grid").forEach(() => {});
      const rules = store().get("budget-rules", null);
      const checkboxes = Array.from(document.querySelectorAll("input[type=checkbox][aria-label^='Toggle']"));
      if (rules) checkboxes.forEach((checkbox, index) => { if (rules[index] !== undefined) checkbox.checked = rules[index]; });
      checkboxes.forEach((checkbox, index) => { if (checkbox.dataset.localWired) return; checkbox.dataset.localWired = "true"; checkbox.addEventListener("change", () => { const values = checkboxes.map((item) => item.checked); store().set("budget-rules", values); }); });
    },
    initProfile() {
      const form = document.querySelector("#content-container form"); if (!form || form.dataset.localWired) return; form.dataset.localWired = "true";
      const fields = Array.from(form.querySelectorAll("input")); const saved = store().get("profile", {});
      fields.forEach((field, index) => { field.dataset.profileKey = ["firstName", "lastName", "email", "phone", "location"][index] || `field${index}`; if (saved[field.dataset.profileKey]) field.value = saved[field.dataset.profileKey]; });
      const renderIdentity = () => {
        const profile = store().get("profile", {}); const fullName = `${profile.firstName || fields[0]?.value || "Random"} ${profile.lastName || fields[1]?.value || "Trail"}`.trim();
        const heading = document.querySelector("#content-container h2"); if (heading) heading.textContent = fullName;
        const dashboardName = document.querySelector("#profile-btn span"); if (dashboardName) dashboardName.textContent = fullName;
        const avatar = document.querySelector("#content-container img[alt='Profile']"); if (avatar && profile.avatar) avatar.src = profile.avatar;
        const cover = document.querySelector("#content-container .rounded-b-3xl"); if (cover && profile.cover) cover.style.backgroundImage = `url("${profile.cover}")`;
        const status = document.getElementById("local-profile-status"); if (status) status.textContent = "Personal profile";
        const net = transactions().reduce((sum, item) => sum + Number(item.amount || 0), 0); const netNode = document.getElementById("local-profile-net"); if (netNode) netNode.textContent = money(net);
        let joinedAt = profile.createdAt; if (!joinedAt) { joinedAt = Date.now(); profile.createdAt = joinedAt; store().set("profile", profile); }
        const joinedNode = document.getElementById("local-profile-joined"); if (joinedNode) joinedNode.textContent = new Date(joinedAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
      };
      renderIdentity();
      form.addEventListener("submit", (event) => event.preventDefault());
      const save = form.querySelector("button"); if (save) save.addEventListener("click", () => { const previous = store().get("profile", {}); const profile = { ...previous, ...Object.fromEntries(fields.map((field) => [field.dataset.profileKey, field.value.trim()])) }; if (store().set("profile", profile)) { renderIdentity(); alert("Profile saved in this browser."); } });
      const buttons = document.querySelectorAll("#content-container button");
      buttons.forEach((button) => { const text = button.textContent.trim(); if (/Change Password|2-Factor Auth|Manage Plan/i.test(text)) { button.disabled = true; button.title = "This account security or payment feature requires a backend service."; button.classList.add("opacity-50", "cursor-not-allowed"); } });
      const share = Array.from(buttons).find((button) => button.textContent.includes("Share Profile"));
      if (share) share.addEventListener("click", async () => { const profile = store().get("profile", {}); const text = `${profile.firstName || ""} ${profile.lastName || ""} · ${profile.email || ""}`.trim(); try { await navigator.clipboard.writeText(text); alert("Profile details copied to clipboard."); } catch { window.prompt("Copy these profile details:", text); } });
      document.querySelectorAll("[data-profile-image-picker]").forEach((input) => input.remove());
      const localImagePicker = document.createElement("input"); localImagePicker.type = "file"; localImagePicker.accept = "image/*"; localImagePicker.hidden = true; localImagePicker.dataset.profileImagePicker = "true"; document.body.append(localImagePicker);
      const photoButtons = Array.from(buttons).filter((button) => button.querySelector(".fa-camera, .fa-pencil-alt"));
      photoButtons.forEach((button) => button.addEventListener("click", () => { localImagePicker.dataset.imageTarget = button.querySelector(".fa-camera") ? "cover" : "avatar"; localImagePicker.click(); }));
      localImagePicker.addEventListener("change", () => {
        const file = localImagePicker.files?.[0]; if (!file) return;
        if (file.size > 300000) { alert("Choose an image under 300 KB so this browser can store it locally."); localImagePicker.value = ""; return; }
        const reader = new FileReader(); reader.onload = () => { const profile = store().get("profile", {}); profile[localImagePicker.dataset.imageTarget] = String(reader.result); if (store().set("profile", profile)) renderIdentity(); }; reader.readAsDataURL(file);
      });
    },
    initSubscriptions() {
      const card = document.getElementById("ai-card"); if (!card || card.dataset.localSubscriptionsWired) return; card.dataset.localSubscriptionsWired = "true";
      const render = () => {
        const items = store().get("subscriptions", []);
        card.innerHTML = `<div><div class="flex items-center justify-between gap-2 mb-3"><span class="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Subscriptions</span><span class="text-xs text-gray-500">${items.length} saved</span></div><h3 class="font-bold text-gray-900 text-lg mb-2">Recurring payments</h3><div class="space-y-2" data-subscription-list>${items.map((item) => `<div class="flex items-center justify-between gap-2 rounded-xl bg-gray-50 border border-gray-100 p-3"><div class="min-w-0"><p class="text-sm font-bold truncate">${safe(item.name)}</p><p class="text-xs text-gray-500">${money(item.amount)} · due ${safe(item.dueDate)}</p></div><div class="flex gap-2 shrink-0"><button type="button" class="subscription-paid text-xs font-bold text-emerald-700" data-id="${safe(item.id)}">Paid</button><button type="button" class="subscription-delete text-xs text-rose-600" data-id="${safe(item.id)}" aria-label="Remove subscription">×</button></div></div>`).join("") || '<p class="text-sm text-gray-500">No subscriptions saved. Add one to keep its amount and renewal date here.</p>'}</div></div><button type="button" data-add-subscription class="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-sm">Add subscription</button>`;
        card.querySelector("[data-add-subscription]").addEventListener("click", () => { const name = prompt("Subscription name:"); if (!name?.trim()) return; const amount = Number(prompt("Monthly amount in rupees:", "0")); if (!Number.isFinite(amount) || amount <= 0) return alert("Enter a positive monthly amount."); const dueDate = prompt("Next renewal date (YYYY-MM-DD):", todayKey()); if (!dueDate || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return alert("Enter the renewal date as YYYY-MM-DD."); const saved = store().get("subscriptions", []); saved.push({ id: store().id(), name: name.trim(), amount, dueDate }); if (store().set("subscriptions", saved)) render(); });
        card.querySelector("[data-subscription-list]").addEventListener("click", (event) => { const button = event.target.closest("button[data-id]"); if (!button) return; let saved = store().get("subscriptions", []); const item = saved.find((entry) => entry.id === button.dataset.id); if (!item) return; if (button.classList.contains("subscription-delete")) { if (!confirm(`Remove ${item.name}?`)) return; saved = saved.filter((entry) => entry.id !== item.id); } else { if (typeof window.addExpenseFlowTransaction === "function") window.addExpenseFlowTransaction({ id: Date.now(), title: item.name, subtitle: "Subscription payment", category: "Bills & Utilities", amount: -Number(item.amount), date: Date.now(), icon: "fa-repeat", color: "indigo", transactionType: "manual" }); const due = new Date(`${item.dueDate}T12:00:00`); do { due.setMonth(due.getMonth() + 1); } while (due <= new Date()); item.dueDate = due.toISOString().slice(0, 10); } if (store().set("subscriptions", saved)) render(); });
      };
      render();
    },
    initAnalyticsLocal() {
      const root = document.getElementById("content-container"); if (!root || !document.getElementById("forecast-chart")) return;
      const data = transactions(); const now = new Date(); const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime(); const previousStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime();
      const current = data.filter((item) => Number(item.date) >= monthStart); const previous = data.filter((item) => Number(item.date) >= previousStart && Number(item.date) < monthStart);
      const spent = (rows) => rows.filter((item) => Number(item.amount) < 0); const currentSpend = spent(current); const previousSpend = spent(previous);
      const categoryTotals = (rows) => rows.reduce((result, item) => { const name = item.category || "Other"; result[name] = (result[name] || 0) + Math.abs(Number(item.amount)); return result; }, {});
      const currentByCategory = categoryTotals(currentSpend); const previousByCategory = categoryTotals(previousSpend); const ranking = Object.entries(currentByCategory).sort((a,b) => b[1]-a[1]);
      const net = current.reduce((sum, item) => sum + Number(item.amount), 0); const monthDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(); const estimate = Math.round(net / Math.max(now.getDate(), 1) * monthDays);
      const cardFor = (title) => Array.from(root.querySelectorAll("h3")).find((node) => node.textContent.trim() === title)?.closest(".bg-white, .bg-gray-50, .bg-gradient-to-br");
      const setText = (node, value) => { if (node) node.textContent = value; };
      const ahead = root.querySelector(".bg-gradient-to-br.from-indigo-500.to-indigo-600");
      if (ahead) { const strong = ahead.querySelector("strong"); setText(strong, money(estimate)); const p = ahead.querySelector("p"); if (p) p.firstChild.textContent = "Estimated month-end net cash flow: "; const button = ahead.querySelector("button"); if (button && !button.dataset.localWired) { button.dataset.localWired = "true"; button.addEventListener("click", () => document.getElementById("forecast-chart")?.scrollIntoView({ behavior: "smooth", block: "center" })); } }
      const forecastCard = cardFor("Cash Flow Forecast"); const forecastText = forecastCard?.querySelector("strong"); setText(forecastText, money(estimate)); if (forecastText) forecastText.parentElement.innerHTML = `Based on saved transactions, estimated month-end net cash flow is <strong class="text-emerald-600 font-bold">${money(estimate)}</strong>.`;
      const billCard = cardFor("Upcoming Bills"); const billList = billCard?.querySelector(".space-y-3");
      if (billList) { const bills = store().get("subscriptions", []).slice().sort((a,b) => a.dueDate.localeCompare(b.dueDate)); billList.innerHTML = bills.length ? bills.slice(0, 4).map((item) => `<div class="flex items-center justify-between"><div><p class="text-xs font-bold text-gray-900">${safe(item.name)}</p><p class="text-[10px] text-gray-500">Due ${safe(item.dueDate)}</p></div><span class="text-xs font-bold">${money(item.amount)}</span></div>`).join("") : '<p class="text-xs text-gray-500">No saved subscription renewals. Add them on the Overview page.</p>'; const count = billCard.querySelector("p.text-xs.text-gray-500"); setText(count, `${bills.length} saved renewal${bills.length === 1 ? "" : "s"}`); }
      const billsButton = document.getElementById("analytics-view-bills-btn"); if (billsButton && !billsButton.dataset.localWired) { billsButton.dataset.localWired = "true"; billsButton.addEventListener("click", () => { window.location.hash = "#"; }); }
      const goals = store().get("budget-goals", []); const goalCard = cardFor("Goal Projection");
      if (goalCard) { const goal = goals[0]; const vals = Array.from(goalCard.querySelectorAll("p")); if (goal) { const pct = Math.min(100, Math.round(Number(goal.saved || 0) / Math.max(1, Number(goal.target)) * 100)); setText(vals[1], goal.name); setText(vals[2], money(goal.saved)); setText(vals[3], `(${pct}%)`); const bar = goalCard.querySelector(".h-full"); if (bar) bar.style.width = `${pct}%`; setText(vals[4], `Target: ${money(goal.target)}`); const monthlySavings = Math.max(0, net); const months = monthlySavings ? Math.ceil(Math.max(0, goal.target - (goal.saved || 0)) / monthlySavings) : null; setText(vals[5]?.querySelector("strong"), months ? `${months} month${months === 1 ? "" : "s"}` : "Add savings data"); } else { goalCard.querySelector(".mb-4")?.replaceChildren(Object.assign(document.createElement("p"), { className: "text-sm text-gray-500", textContent: "Create a budget goal to see your progress here." })); setText(vals[4], "No savings goal yet"); setText(vals[5]?.querySelector("strong"), "—"); } }
      const actionCards = Array.from(root.querySelectorAll("h3")).filter((node) => ["Reduce Food Spending", "Cancel Subscription", "Save Daily Goal", "Emergency Fund"].includes(node.textContent.trim())).map((node) => node.closest(".bg-white"));
      const top = ranking[0];
      if (actionCards[0]) { const p = actionCards[0].querySelector("p.text-xs.text-gray-600"); const save = actionCards[0].querySelector("p.text-sm"); setText(p, top ? `${top[0]} is your highest expense category this month (${money(top[1])}).` : "Add expense transactions to get a category-specific saving suggestion."); setText(save, top ? `10% target: ${money(top[1] * .1)}/mo` : "No estimate yet"); }
      if (actionCards[1]) { const subs = store().get("subscriptions", []); const p = actionCards[1].querySelector("p.text-xs.text-gray-600"); const save = actionCards[1].querySelector("p.text-sm"); setText(p, subs.length ? `You have ${subs.length} locally saved subscription${subs.length === 1 ? "" : "s"} to review.` : "Add your subscriptions on Overview to compare their costs."); setText(save, subs.length ? `Total ${money(subs.reduce((sum,item)=>sum+Number(item.amount),0))}/mo` : "No subscriptions saved"); }
      if (actionCards[2]) { setText(actionCards[2].querySelector("p.text-xs.text-gray-600"), goals[0] ? `Your “${goals[0].name}” goal is ${Math.min(100, Math.round(Number(goals[0].saved || 0) / Math.max(1, Number(goals[0].target)) * 100))}% funded.` : "Create a savings goal and use this action to set a local monthly saving target."); setText(actionCards[2].querySelector("p.text-sm"), goals[0] ? `Remaining ${money(Math.max(0, goals[0].target - goals[0].saved))}` : "Create a goal first"); }
      if (actionCards[3]) { setText(actionCards[3].querySelector("p.text-xs.text-gray-600"), goals.length ? `${goals.length} local savings goal${goals.length === 1 ? "" : "s"} available for contributions.` : "Create a savings goal before recording a contribution."); setText(actionCards[3].querySelector("p.text-sm"), goals.length ? "Add a contribution" : "No goal yet"); }
      actionCards.forEach((card, index) => { const button = card?.querySelector("button"); if (!button) return; if (!goals.length && index === 2) button.textContent = "Create Savings Goal"; if (!goals.length && index === 3) button.textContent = "Create Emergency Goal"; if (button.dataset.localWired) return; button.dataset.localWired = "true"; button.addEventListener("click", () => { if (index === 0) alert(top ? `Consider setting a monthly ${top[0]} budget. This month: ${money(top[1])}; last month: ${money(previousByCategory[top[0]] || 0)}.` : "Add expense transactions to receive personalized category tips."); else if (index === 1) { const name = prompt("Subscription to review:"); if (!name?.trim()) return; const amount = Number(prompt("Monthly amount:", "0")); if (!Number.isFinite(amount) || amount <= 0) return alert("Enter a positive monthly amount."); const dueDate = prompt("Next renewal date (YYYY-MM-DD):", todayKey()); if (!dueDate || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dueDate)) return alert("Enter the renewal date as YYYY-MM-DD."); const subscriptions = store().get("subscriptions", []); subscriptions.push({ id: store().id(), name: name.trim(), amount, dueDate }); if (store().set("subscriptions", subscriptions)) { alert("Subscription saved locally. Manage it from Overview."); this.initAnalyticsLocal(); } } else { let currentGoals = store().get("budget-goals", []); if (!currentGoals.length) { const name = prompt("Savings goal name:", index === 2 ? "Monthly savings" : "Emergency fund"); if (!name?.trim()) return; const target = Number(prompt("Goal target in rupees:", "10000")); if (!Number.isFinite(target) || target <= 0) return; currentGoals.push({ id: store().id(), name: name.trim(), target, saved: 0, monthlyTarget: index === 2 ? 1500 : 0 }); } else if (index === 2) { const goal = currentGoals[0]; const amount = Number(prompt(`Monthly contribution target for ${goal.name}:`, "1500")); if (!Number.isFinite(amount) || amount <= 0) return; goal.monthlyTarget = amount; } else { const names = currentGoals.map((goal, i) => `${i + 1}. ${goal.name}`).join("\n"); const choice = Number(prompt(`Choose a goal to add funds to:\n${names}`, "1")); const goal = currentGoals[choice - 1]; if (!goal) return; const amount = Number(prompt(`Contribution amount for ${goal.name}:`, "500")); if (!Number.isFinite(amount) || amount <= 0) return; goal.saved = Number(goal.saved || 0) + amount; } if (store().set("budget-goals", currentGoals)) this.initAnalyticsLocal(); } }); });
      const topCard = cardFor("Top Expenses"); if (topCard) { const list = topCard.querySelector(".space-y-2"); if (list) list.innerHTML = ranking.slice(0, 4).map(([name, amount]) => `<div class="flex justify-between py-0.5"><span>${safe(name)}</span><strong>${money(amount)}</strong></div>`).join("") || '<p class="text-xs text-gray-500">No expenses recorded this month.</p>'; }
      const habitsCard = cardFor("Spending Habits"); if (habitsCard) { const weekdays = currentSpend.filter((item) => [0,6].includes(new Date(Number(item.date)).getDay())).reduce((sum,item)=>sum+Math.abs(Number(item.amount)),0); const list = habitsCard.querySelector(".space-y-2"); if (list) list.innerHTML = `<p class="py-0.5">Weekend spending: ${money(weekdays)}</p><p class="py-0.5">Transactions this month: ${current.length}</p><p class="py-0.5">Highest category: ${safe(top?.[0] || "—")}</p>`; }
      const changesCard = cardFor("Biggest Changes"); if (changesCard) { const list = changesCard.querySelector(".space-y-2\.5"); if (list) list.innerHTML = Object.entries(currentByCategory).sort((a,b) => Math.abs(b[1]-(previousByCategory[a[0]]||0))-Math.abs(a[1]-(previousByCategory[b[0]]||0))).slice(0,4).map(([name,amount]) => { const old = previousByCategory[name] || 0; const pct = old ? Math.round((amount-old)/old*100) : null; return `<div class="flex justify-between"><span>${safe(name)}</span><strong>${pct === null ? "New" : `${pct > 0 ? "↑" : "↓"} ${Math.abs(pct)}%`}</strong></div>`; }).join("") || '<p class="text-xs text-gray-500">Add more transactions to compare months.</p>'; }
      const achievementCard = cardFor("Achievements"); if (achievementCard) { const list = achievementCard.querySelector(".space-y-2"); const budgetList = store().get("budgets", []); const underBudget = budgetList.length > 0 && budgetList.every((budget) => Number(currentByCategory[budget.category] || 0) <= Number(budget.limit || 0)); if (list) list.innerHTML = `<p>📊 ${current.length} transactions recorded this month</p><p>${underBudget ? "✅ Current spending is within saved budgets" : "🎯 Set budgets to track monthly progress"}</p><p>💰 Net cash flow: ${money(net)}</p>`; }
      const tip = root.querySelector("h3"); const tipCard = Array.from(root.querySelectorAll("h3")).find((node) => node.textContent.trim() === "Tip of the Day")?.parentElement; if (tipCard) setText(tipCard.querySelector("p"), top ? `Review your ${top[0]} spending (${money(top[1])}) and set a category limit that fits your monthly plan.` : "Record a few transactions to see spending tips based on your own activity.");
      const projected = document.querySelector("#forecast-chart")?.closest(".bg-white")?.querySelector("p.text-xs.text-gray-600"); if (projected) projected.innerHTML = `Estimate from this month's saved records: <strong class="text-emerald-600 font-bold">${money(estimate)}</strong> net cash flow by month end.`;
    },
    initSettings() {
      const root = document.getElementById("content-container"); if (!root) return;
      const pane = root.querySelector(".flex-1.bg-white.rounded-3xl");
      const tabs = Array.from(root.querySelectorAll(".lg\\:w-64 button"));
      if (!pane || !tabs.length) return;
      if (!pane.dataset.appearanceHtml) pane.dataset.appearanceHtml = pane.innerHTML;
      const saved = store().get("settings", {});
      const selectTab = (active) => {
        tabs.forEach((tab) => { const selected = tab === active; tab.classList.toggle("bg-indigo-50", selected); tab.classList.toggle("text-indigo-700", selected); tab.classList.toggle("font-bold", selected); tab.classList.toggle("border", selected); tab.classList.toggle("border-indigo-100", selected); });
      };
      const persistControl = (control, key) => {
        const current = store().get("settings", {}); current[key] = control.type === "checkbox" ? control.checked : control.value; store().set("settings", current);
      };
      const renderCategories = () => {
        const list = store().get("categories", ["Food & Dining", "Transportation", "Entertainment", "Shopping", "Bills & Utilities", "Refund", "Cash Income"]);
        pane.innerHTML = `<h2 class="text-xl font-bold text-gray-900 mb-2">Categories</h2><p class="text-sm text-gray-500 mb-5">Manage categories saved on this device. New categories are available in the transaction form.</p><div class="flex gap-2 mb-5"><input id="local-category-input" class="flex-1 px-3 py-2 border border-gray-200 rounded-lg" placeholder="New category name"><button id="local-category-add" type="button" class="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold">Add</button></div><div id="local-category-list" class="space-y-2">${list.map((name, i) => `<div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"><span>${safe(name)}</span><button type="button" class="local-category-delete text-rose-600" data-index="${i}">Remove</button></div>`).join("")}</div>`;
        pane.querySelector("#local-category-add").addEventListener("click", () => { const input = pane.querySelector("#local-category-input"); const name = input.value.trim(); const values = store().get("categories", list); if (name && !values.some((value) => value.toLowerCase() === name.toLowerCase())) { values.push(name); store().set("categories", values); renderCategories(); } });
        pane.querySelector("#local-category-list").addEventListener("click", (event) => { const button = event.target.closest(".local-category-delete"); if (!button) return; const values = store().get("categories", list); values.splice(Number(button.dataset.index), 1); store().set("categories", values); renderCategories(); });
      };
      const renderOther = (section) => {
        if (section === "Notifications") {
          const prefs = store().get("local-notification-preferences", { newTxn: true, budget: true, reminders: true });
          pane.innerHTML = `<h2 class="text-xl font-bold mb-2">Local Notifications</h2><p class="text-sm text-gray-500 mb-5">Choose which in-app notices this browser shows. Email and push delivery are not connected.</p>${[["newTxn","Transaction changes"],["budget","Budget threshold notices"],["reminders","Local reminders"]].map(([key,label]) => `<label class="flex items-center justify-between border-b py-4"><span>${label}</span><input type="checkbox" data-pref="${key}" ${prefs[key] ? "checked" : ""}></label>`).join("")}`;
          pane.querySelectorAll("[data-pref]").forEach((input) => input.addEventListener("change", () => { const values = store().get("local-notification-preferences", prefs); values[input.dataset.pref] = input.checked; store().set("local-notification-preferences", values); }));
        } else {
          pane.innerHTML = `<h2 class="text-xl font-bold mb-2">Data & Export</h2><p class="text-sm text-gray-500 mb-5">Create a backup file or restore one. Data remains in this browser unless you download a backup.</p><div class="flex flex-wrap gap-3"><button id="local-export-backup" type="button" class="px-4 py-3 bg-indigo-600 text-white rounded-lg font-bold">Download backup</button><button id="local-import-backup" type="button" class="px-4 py-3 border rounded-lg font-bold">Restore backup</button><button id="local-clear-data" type="button" class="px-4 py-3 bg-rose-600 text-white rounded-lg font-bold">Clear local data</button></div><input id="local-backup-file" type="file" accept="application/json,.json" hidden><p class="text-xs text-gray-500 mt-4">This backup includes ExpenseFlow data stored under this site in this browser.</p>`;
          pane.querySelector("#local-export-backup").addEventListener("click", () => { const data = {}; for (let index = 0; index < localStorage.length; index++) { const key = localStorage.key(index); if (key?.startsWith("expenseFlow_") || key === "chatHistory") data[key] = localStorage.getItem(key); } const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "expenseflow-local-backup.json"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); });
          const file = pane.querySelector("#local-backup-file"); pane.querySelector("#local-import-backup").addEventListener("click", () => file.click());
          file.addEventListener("change", () => { const chosen = file.files?.[0]; if (!chosen) return; const reader = new FileReader(); reader.onload = () => { try { const data = JSON.parse(String(reader.result)); if (!confirm("Restore this backup? Existing local ExpenseFlow data will be replaced.")) return; Object.keys(localStorage).filter((key) => key.startsWith("expenseFlow_") || key === "chatHistory").forEach((key) => localStorage.removeItem(key)); Object.entries(data).forEach(([key, value]) => { if ((key.startsWith("expenseFlow_") || key === "chatHistory") && typeof value === "string") localStorage.setItem(key, value); }); location.reload(); } catch { alert("That backup file could not be read."); } }; reader.readAsText(chosen); });
          pane.querySelector("#local-clear-data").addEventListener("click", () => { if (!confirm("Clear this browser’s ExpenseFlow data? This cannot be undone unless you have a backup.")) return; Object.keys(localStorage).filter((key) => key.startsWith("expenseFlow_") || key === "chatHistory").forEach((key) => localStorage.removeItem(key)); location.reload(); });
        }
      };
      const restoreAppearance = () => {
        pane.innerHTML = pane.dataset.appearanceHtml;
        const controls = Array.from(pane.querySelectorAll("input,select"));
        controls.forEach((control, index) => { const key = control.name || control.id || `setting-${index}`; control.dataset.localSetting = key; if (saved[key] !== undefined) { if (control.type === "checkbox") control.checked = saved[key]; else control.value = saved[key]; } control.addEventListener("change", () => persistControl(control, key)); });
        const save = Array.from(pane.querySelectorAll("button")).find((button) => button.textContent.includes("Save Preferences"));
        if (save) save.addEventListener("click", () => { const values = store().get("settings", {}); controls.forEach((control) => { values[control.dataset.localSetting] = control.type === "checkbox" ? control.checked : control.value; }); if (store().set("settings", values)) alert("Preferences saved in this browser."); });
        const themeButtons = Array.from(pane.querySelectorAll(".grid.grid-cols-1.md\\:grid-cols-3 button"));
        const savedTheme = saved.localTheme || "Light";
        themeButtons.forEach((button) => { const theme = button.querySelector("span")?.textContent.trim(); const activate = () => { themeButtons.forEach((item) => { item.classList.remove("border-2", "border-indigo-600", "bg-indigo-50/50", "text-indigo-700"); item.classList.add("border", "border-gray-200"); item.setAttribute("aria-pressed", "false"); }); button.classList.remove("border", "border-gray-200"); button.classList.add("border-2", "border-indigo-600", "bg-indigo-50/50", "text-indigo-700"); button.setAttribute("aria-pressed", "true"); const values = store().get("settings", {}); values.localTheme = theme; store().set("settings", values); if (theme === "Dark") document.documentElement.dataset.localTheme = "dark"; else if (theme === "System") document.documentElement.dataset.localTheme = "system"; else delete document.documentElement.dataset.localTheme; }; button.addEventListener("click", activate); if (theme === savedTheme) activate(); });
      };
      tabs.forEach((tab) => {
        if (tab.dataset.localTabWired) return; tab.dataset.localTabWired = "true";
        tab.addEventListener("click", () => { selectTab(tab); const title = tab.textContent.trim(); if (/Appearance/.test(title)) restoreAppearance(); else if (/Categories/.test(title)) renderCategories(); else renderOther(title); });
      });
      restoreAppearance(); selectTab(tabs[0]);
    },
    initTrips() {
      const form = document.getElementById("add-trip-expense-form"); if (!form || form.dataset.localReady) return; form.dataset.localReady = "true";
      const list = document.getElementById("trip-expenses-list"); const tripKey = "trip-expenses";
      let activeTripFilter = "all";
      let currentTrip = store().get("active-trip", { id: "local-default", name: "My Trip", createdAt: Date.now() });
      store().set("active-trip", currentTrip);
      const tripHeading = document.querySelector("#content-container h2"); if (tripHeading) tripHeading.textContent = currentTrip.name;
      const tripBanner = document.getElementById("trip-banner-name"); if (tripBanner) tripBanner.textContent = currentTrip.name;
      const tripLabel = document.getElementById("trip-local-label"); if (tripLabel) tripLabel.textContent = "Local trip · stored in this browser";
      const membersSelect = document.getElementById("trip-expense-paidby");
      let members = store().get("trip-members", ["Rahul (You)", "Priya", "Aman", "Neha"]);
      if (membersSelect) membersSelect.innerHTML = members.map((name) => `<option value="${safe(name)}">${safe(name)}</option>`).join("");
      const memberList = document.getElementById("trip-members-list");
      const renderMembers = () => {
        if (memberList) memberList.innerHTML = members.map((name, index) => `<div class="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-lg"><div class="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">${safe(name.charAt(0).toUpperCase())}</div><span class="text-xs font-bold flex-1">${safe(name.replace(/\s*\(You\)$/, ""))}${index === 0 ? " · You" : ""}</span><button type="button" class="trip-member-edit text-indigo-600 text-xs" data-index="${index}" aria-label="Edit ${safe(name)}">Edit</button>${index ? `<button type="button" class="trip-member-remove text-rose-600 text-xs" data-index="${index}" aria-label="Remove ${safe(name)}">Remove</button>` : ""}</div>`).join("");
        const heading = document.getElementById("trip-members-heading"); if (heading) heading.textContent = `Trip Members (${members.length})`;
        const count = document.getElementById("trip-member-count"); if (count) count.textContent = String(members.length);
        if (membersSelect) membersSelect.innerHTML = members.map((name) => `<option value="${safe(name)}">${safe(name)}</option>`).join("");
      };
      renderMembers();
      const history = store().get("trip-history", []);
      const snapshotTrip = () => ({ ...currentTrip, expenses: store().get(tripKey, []), members: store().get("trip-members", members), settlements: store().get("trip-settlements", []) });
      const switchTrip = (trip) => {
        history.push(snapshotTrip());
        const matchIndex = history.findIndex((item) => item.id === trip.id);
        if (matchIndex >= 0) history.splice(matchIndex, 1);
        currentTrip = trip;
        store().set("trip-history", history);
        store().set("active-trip", { id: trip.id, name: trip.name, createdAt: trip.createdAt });
        store().set(tripKey, trip.expenses || []); members = trip.members || ["Rahul (You)", "Priya", "Aman", "Neha"];
        store().set("trip-members", members); store().set("trip-settlements", trip.settlements || []);
        if (membersSelect) membersSelect.innerHTML = members.map((name) => `<option value="${safe(name)}">${safe(name)}</option>`).join("");
        if (tripHeading) tripHeading.textContent = trip.name; if (tripBanner) tripBanner.textContent = trip.name; renderMembers(); render();
      };
      const render = () => {
        if (!list) return;
        list.innerHTML = "";
        const expenses = store().get(tripKey, []);
        expenses.forEach((expense) => { const item = document.createElement("article"); item.dataset.localTripExpense = expense.id; item.dataset.category = expense.categoryKey; item.className = "bg-white rounded-lg p-3.5 border border-gray-200 shadow-xs"; item.hidden = activeTripFilter !== "all" && item.dataset.category !== activeTripFilter; item.innerHTML = `<div class="flex justify-between gap-3"><div class="min-w-0"><p class="text-xs font-bold text-gray-800">${safe(expense.note || expense.category)}</p><p class="text-[10px] text-gray-500">Paid by ${safe(expense.paidBy)} · ${safe(expense.date)} · ${safe(expense.splitLogic)} split</p><p class="text-[10px] text-indigo-600 mt-1">${safe(expense.shareSummary || "Equal shares")}</p></div><div class="text-right shrink-0"><strong>${money(expense.amount)}</strong><div class="flex gap-2 justify-end mt-1"><button type="button" class="trip-expense-edit text-indigo-600 text-[10px] font-bold" data-id="${safe(expense.id)}">Edit</button><button type="button" class="trip-expense-delete text-rose-600 text-[10px] font-bold" data-id="${safe(expense.id)}">Delete</button></div></div></div>`; list.append(item); });
        const total = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
        const paidByYou = expenses.filter((item) => item.paidBy.includes("You")).reduce((sum, item) => sum + Number(item.amount || 0), 0);
        const set = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
        const balances = Object.fromEntries(members.map((member) => [member, 0]));
        expenses.forEach((expense) => { const shares = expense.shares || Object.fromEntries(members.map((member) => [member, Number(expense.amount) / Math.max(1, members.length)])); balances[expense.paidBy] = (balances[expense.paidBy] || 0) + Number(expense.amount); Object.entries(shares).forEach(([member, share]) => { balances[member] = (balances[member] || 0) - Number(share); }); });
        const paidTransfers = store().get("trip-settlements", []); paidTransfers.forEach((item) => { balances[item.from] = (balances[item.from] || 0) + Number(item.amount); balances[item.to] = (balances[item.to] || 0) - Number(item.amount); });
        const creditors = Object.entries(balances).filter(([, value]) => value > 0.01).map(([name, value]) => ({ name, value })).sort((a,b) => b.value-a.value);
        const debtors = Object.entries(balances).filter(([, value]) => value < -0.01).map(([name, value]) => ({ name, value: -value })).sort((a,b) => b.value-a.value);
        const transfers = []; let ci = 0, di = 0; while (ci < creditors.length && di < debtors.length) { const amount = Math.min(creditors[ci].value, debtors[di].value); transfers.push({ from: debtors[di].name, to: creditors[ci].name, amount }); creditors[ci].value -= amount; debtors[di].value -= amount; if (creditors[ci].value < 0.01) ci++; if (debtors[di].value < 0.01) di++; }
        set("trip-total-spent", money(total)); set("trip-you-paid", money(paidByYou)); set("trip-balance-paid", money(balances[members[0]] || 0)); set("trip-per-person", money(members.length ? total / members.length : 0)); set("trip-average", money(members.length ? total / members.length : 0)); set("trip-expense-count", String(expenses.length)); set("trip-settlement-count", String(paidTransfers.length));
        const settlementList = document.getElementById("trip-settlements-list"); if (settlementList) { const reminders = store().get("trip-reminders", []).filter((item) => item.tripId === currentTrip.id); settlementList.innerHTML = `${transfers.length ? transfers.map((transfer, index) => `<div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-gray-50"><span class="text-xs">${safe(transfer.from)} pays ${safe(transfer.to)} <strong>${money(transfer.amount)}</strong></span><button type="button" class="trip-settle text-indigo-600 text-xs font-bold" data-index="${index}">Mark paid</button></div>`).join("") : '<p class="text-xs text-emerald-700">Everyone is settled up.</p>'}${reminders.length ? `<div class="border-t pt-2 mt-2"><p class="text-[10px] font-bold text-gray-600 mb-1">Local reminder notes</p>${reminders.map((item) => `<p class="text-[10px] text-gray-500">${safe(item.text)}</p>`).join("")}</div>` : ""}`; settlementList.dataset.transfers = JSON.stringify(transfers); }
      };
      render();
      if (list && !list.dataset.localActionsWired) { list.dataset.localActionsWired = "true"; list.addEventListener("click", (event) => { const button = event.target.closest("button[data-id]"); if (!button) return; const entries = store().get(tripKey, []); const entry = entries.find((item) => item.id === button.dataset.id); if (!entry) return; if (button.classList.contains("trip-expense-delete")) { if (!confirm("Delete this trip expense?")) return; const next = entries.filter((item) => item.id !== entry.id); store().set(tripKey, next); if (entry.transactionId && typeof window.removeExpenseFlowTransaction === "function") window.removeExpenseFlowTransaction(entry.transactionId); render(); } else if (button.classList.contains("trip-expense-edit")) { const amount = Number(prompt("Expense amount:", String(entry.amount))); if (!Number.isFinite(amount) || amount <= 0) return alert("Enter a positive amount."); const note = prompt("Description:", entry.note || ""); if (note === null) return; const payer = prompt(`Paid by (${members.join(", ")}):`, entry.paidBy); if (payer === null) return; if (!members.includes(payer)) return alert("Choose a current trip participant."); entry.amount = amount; entry.note = note.trim(); entry.paidBy = payer; entry.shares = Object.fromEntries(members.map((name) => [name, amount / members.length])); entry.shareSummary = `Equal share · ${money(amount / members.length)} each`; if (entry.transactionId && typeof window.updateExpenseFlowTransaction === "function") window.updateExpenseFlowTransaction(entry.transactionId, { title: entry.note || `Trip · ${entry.category}`, subtitle: `Trip expense · paid by ${payer}`, amount: -amount }); if (store().set(tripKey, entries)) render(); } }); }
      const settlementList = document.getElementById("trip-settlements-list");
      if (settlementList && !settlementList.dataset.localActionsWired) { settlementList.dataset.localActionsWired = "true"; settlementList.addEventListener("click", (event) => { const button = event.target.closest(".trip-settle"); if (!button) return; const transfers = JSON.parse(settlementList.dataset.transfers || "[]"); const transfer = transfers[Number(button.dataset.index)]; if (!transfer || !confirm(`Record that ${transfer.from} paid ${transfer.to} ${money(transfer.amount)}?`)) return; const paid = store().get("trip-settlements", []); paid.push({ ...transfer, id: store().id(), paidAt: Date.now() }); store().set("trip-settlements", paid); render(); }); }
      if (memberList && !memberList.dataset.localActionsWired) { memberList.dataset.localActionsWired = "true"; memberList.addEventListener("click", (event) => { const button = event.target.closest("button[data-index]"); if (!button) return; const index = Number(button.dataset.index); const oldName = members[index]; if (!oldName) return; const editing = button.classList.contains("trip-member-edit"); if (editing) { const name = prompt("Participant name:", oldName); if (name === null || !name.trim() || members.some((item, i) => i !== index && item.toLowerCase() === name.trim().toLowerCase())) return; members[index] = name.trim(); } else { if (index === 0) return alert("The trip owner cannot be removed."); if (!confirm(`Remove ${oldName} from this trip? Their shares will be redistributed among remaining members.`)) return; members.splice(index, 1); if (!members.length) return; } const newName = editing ? members[index] : ""; const entries = store().get(tripKey, []); entries.forEach((expense) => { if (expense.paidBy === oldName) expense.paidBy = members[0]; if (expense.shares?.[oldName] !== undefined) { const value = Number(expense.shares[oldName]); delete expense.shares[oldName]; if (editing) expense.shares[newName] = value; else { const each = value / members.length; members.forEach((member) => { expense.shares[member] = Number(expense.shares[member] || 0) + each; }); } } }); store().set(tripKey, entries); store().set("trip-members", members); renderMembers(); render(); }); }
      document.querySelectorAll(".split-logic-btn").forEach((button) => button.addEventListener("click", () => {
        document.querySelectorAll(".split-logic-btn").forEach((item) => { item.classList.remove("border-indigo-300", "bg-indigo-50", "text-indigo-600"); item.classList.add("border-gray-300", "bg-white", "text-gray-700"); });
        button.classList.remove("border-gray-300", "bg-white", "text-gray-700"); button.classList.add("border-indigo-300", "bg-indigo-50", "text-indigo-600");
      }));
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const amount = Number(document.getElementById("trip-expense-amount").value);
        const category = document.getElementById("trip-expense-category").value;
        const date = document.getElementById("trip-expense-date").value || todayKey();
        const paidBy = document.getElementById("trip-expense-paidby").value;
        const note = document.getElementById("trip-expense-note").value.trim();
        const logic = document.querySelector(".split-logic-btn.bg-indigo-50")?.dataset.logic || "equal";
        const participants = Array.from(document.getElementById("trip-expense-paidby").options).map((option) => option.value);
        let shares = Object.fromEntries(participants.map((member) => [member, amount / participants.length]));
        if (logic !== "equal") { const isPercent = logic === "percent"; const total = isPercent ? 100 : amount; const raw = prompt(`Enter each participant's ${isPercent ? "percentage" : "share amount"} in this order:\n${participants.join(", ")}\nSeparate values with commas (they must total ${isPercent ? "100%" : money(amount)}).`, participants.map(() => (total / participants.length).toFixed(2)).join(", ")); if (raw === null) return; const values = raw.split(",").map((value) => Number(value.trim())); if (values.length !== participants.length || values.some((value) => !Number.isFinite(value) || value < 0) || Math.abs(values.reduce((sum, value) => sum + value, 0) - total) > 0.01) return alert(`Enter one non-negative ${isPercent ? "percentage" : "amount"} per participant and make sure the values add up to ${isPercent ? "100%" : "the expense total"}.`); const amounts = isPercent ? values.map((value) => amount * value / 100) : values; shares = Object.fromEntries(participants.map((member, index) => [member, amounts[index]])); }
        const shareSummary = participants.map((member) => `${member}: ${money(shares[member])}`).join(" · ");
        const categoryKey = category.toLowerCase().includes("food") ? "food" : category.toLowerCase().includes("transport") ? "transportation" : category.toLowerCase().includes("accommodation") ? "stay" : category.toLowerCase().includes("activit") ? "activities" : "others";
        const entries = store().get(tripKey, []); const expenseId = store().id(); entries.unshift({ id: expenseId, amount, category, categoryKey, date, paidBy, note, splitLogic: logic, shareSummary, shares });
        if (store().set(tripKey, entries)) {
          const [year, month, day] = date.split("-").map(Number);
          if (typeof window.addExpenseFlowTransaction === "function") { const txnId = Date.now(); entries[0].transactionId = txnId; store().set(tripKey, entries); window.addExpenseFlowTransaction({ id: txnId, title: note || `Trip · ${category}`, subtitle: `Trip expense · paid by ${paidBy}`, category, amount: -amount, date: new Date(year, month - 1, day, 12).getTime(), icon: "fa-suitcase", color: "indigo", transactionType: "manual" }); }
          render(); form.reset(); const dateInput = document.getElementById("trip-expense-date"); if (dateInput) dateInput.value = todayKey();
        }
      });
      const tripButton = document.getElementById("create-new-trip");
      if (tripButton && !tripButton.dataset.localWired) { tripButton.dataset.localWired = "true"; tripButton.addEventListener("click", () => { const name = prompt("Name this local trip:"); if (!name?.trim()) return; history.push(snapshotTrip()); currentTrip = { id: store().id(), name: name.trim(), createdAt: Date.now() }; store().set("trip-history", history); store().set("active-trip", currentTrip); store().set(tripKey, []); members = ["Rahul (You)"]; store().set("trip-members", members); store().set("trip-settlements", []); if (membersSelect) membersSelect.innerHTML = `<option value="Rahul (You)">Rahul (You)</option>`; if (tripHeading) tripHeading.textContent = name.trim(); if (tripBanner) tripBanner.textContent = name.trim(); renderMembers(); render(); }); }
      const actionsButton = document.getElementById("trip-actions-btn");
      if (actionsButton && !actionsButton.dataset.localWired) { actionsButton.dataset.localWired = "true"; actionsButton.addEventListener("click", () => { const savedTrips = store().get("trip-history", []); if (!savedTrips.length) return alert("There are no other saved local trips yet."); const choice = prompt(`Saved local trips:\n${savedTrips.map((trip, index) => `${index + 1}. ${trip.name}`).join("\n")}\n\nEnter a number to switch trips:`); if (choice === null) return; const target = savedTrips[Number(choice) - 1]; if (target) switchTrip(target); else alert("Choose one of the listed trip numbers."); }); }
      const invite = Array.from(document.querySelectorAll("#content-container button")).find((button) => button.textContent.includes("Invite Members"));
      if (invite && !invite.dataset.localWired) { invite.dataset.localWired = "true"; invite.addEventListener("click", () => { const name = prompt("Add a participant name to this browser’s local trip:"); if (!name?.trim()) return; if (members.some((item) => item.toLowerCase() === name.trim().toLowerCase())) return alert("That participant is already on this trip."); members.push(name.trim()); store().set("trip-members", members); if (membersSelect) membersSelect.add(new Option(name.trim(), name.trim())); renderMembers(); render(); }); }
      const manageMembers = Array.from(document.querySelectorAll("#content-container button")).find((button) => button.textContent.trim() === "Manage");
      if (manageMembers && !manageMembers.dataset.localWired) { manageMembers.dataset.localWired = "true"; manageMembers.addEventListener("click", () => memberList?.scrollIntoView({ behavior: "smooth", block: "center" })); }
      const viewExpenses = Array.from(document.querySelectorAll("#content-container button")).find((button) => button.textContent.includes("View All Expenses"));
      if (viewExpenses) viewExpenses.addEventListener("click", () => document.getElementById("trip-expenses-list")?.scrollIntoView({ behavior: "smooth" }));
      document.querySelectorAll("#trip-settlements-list").forEach((node) => node.closest(".bg-white")?.querySelectorAll("button").forEach((button) => { if (button.dataset.localWired) return; button.dataset.localWired = "true"; button.addEventListener("click", () => node.scrollIntoView({ behavior: "smooth", block: "center" })); }));
      document.querySelectorAll(".smart-tool-item").forEach((tool, index) => {
        if (tool.dataset.localWired) return; tool.dataset.localWired = "true"; tool.setAttribute("role", "button"); tool.tabIndex = 0;
        const run = () => {
          const expenses = store().get(tripKey, []);
          if (index === 0) {
            const note = prompt("Write a local reminder note for this trip:"); if (!note?.trim()) return;
            const reminders = store().get("trip-reminders", []); reminders.unshift({ id: store().id(), tripId: currentTrip.id, text: note.trim(), createdAt: Date.now() });
            if (store().set("trip-reminders", reminders)) alert("Reminder note saved in this browser. It will not send an alert later.");
          } else if (index === 1) {
            if (!expenses.length) return alert("Add a trip expense to see category totals.");
            const totals = {}; expenses.forEach((item) => { totals[item.category] = (totals[item.category] || 0) + Number(item.amount || 0); });
            alert(`Local trip spending by category:\n${Object.entries(totals).map(([category, total]) => `${category}: ${money(total)}`).join("\n")}`);
          } else if (index === 2) {
            const rows = [["Date", "Category", "Note", "Paid by", "Amount", "Split", "Share note"], ...expenses.map((item) => [item.date, item.category, item.note, item.paidBy, item.amount, item.splitLogic, item.shareSummary])];
            store().downloadCsv(`${currentTrip.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "trip"}-expenses.csv`, rows);
          } else {
            let dialog = document.getElementById("local-trip-chart-dialog");
            if (!dialog) { dialog = document.createElement("dialog"); dialog.id = "local-trip-chart-dialog"; dialog.className = "rounded-2xl p-0 shadow-2xl backdrop:bg-slate-900/60 w-[min(92vw,520px)]"; document.body.append(dialog); }
            const totals = {}; expenses.forEach((item) => { totals[item.category] = (totals[item.category] || 0) + Number(item.amount || 0); });
            const max = Math.max(1, ...Object.values(totals));
            dialog.innerHTML = `<div class="p-5"><div class="flex justify-between items-center mb-4"><h2 class="text-lg font-bold">${safe(currentTrip.name)} · Spending by category</h2><button type="button" class="local-trip-chart-close text-2xl text-gray-500" aria-label="Close chart">×</button></div>${Object.entries(totals).sort((a,b) => b[1]-a[1]).map(([category, amount]) => `<div class="mb-3"><div class="flex justify-between text-xs mb-1"><span>${safe(category)}</span><strong>${money(amount)}</strong></div><div class="h-3 bg-gray-100 rounded-full overflow-hidden"><div class="h-full bg-indigo-600 rounded-full" style="width:${Math.max(2, amount / max * 100)}%"></div></div></div>`).join("") || '<p class="text-sm text-gray-500">Add trip expenses to see the chart.</p>'}</div>`;
            dialog.querySelector(".local-trip-chart-close").addEventListener("click", () => dialog.close());
            if (!dialog.open) dialog.showModal();
          }
        };
        tool.addEventListener("click", run); tool.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); run(); } });
      });
      const filterTabs = Array.from(document.querySelectorAll(".trip-filter-tab"));
      const applyFilter = (filter) => { activeTripFilter = filter; if (!list) return; Array.from(list.children).forEach((item) => item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter)); };
      filterTabs.forEach((tab) => {
        if (tab.dataset.localFilterWired) return; tab.dataset.localFilterWired = "true";
        tab.addEventListener("click", () => { const filter = tab.dataset.filter || "all"; filterTabs.forEach((item) => { item.setAttribute("aria-pressed", String(item === tab)); item.classList.toggle("bg-indigo-600", item === tab); item.classList.toggle("text-white", item === tab); item.classList.toggle("bg-white", item !== tab); item.classList.toggle("text-gray-700", item !== tab); }); applyFilter(filter); render(); });
      });
    }
  };
  window.LocalFrontendFeatures = LocalFrontendFeatures;
  LocalFrontendFeatures.applyDashboardSettings = () => {
    const prefs = store().get("settings", {});
    const safeBalance = document.getElementById("display-safe");
    const safeCard = safeBalance?.closest(".lg\\:col-span-2");
    if (safeCard && prefs["setting-0"] !== undefined) safeCard.hidden = !prefs["setting-0"];
    document.querySelectorAll(".transaction-row").forEach((row) => { if (prefs["setting-1"] === true) { row.classList.remove("p-4"); row.classList.add("p-2"); } else { row.classList.remove("p-2"); row.classList.add("p-4"); } });
  };
  LocalFrontendFeatures.applyDashboardSettings();
  const savedProfile = store().get("profile", {});
  if (savedProfile.firstName || savedProfile.lastName) {
    const fullName = `${savedProfile.firstName || ""} ${savedProfile.lastName || ""}`.trim();
    const nameNode = document.querySelector("#profile-btn span"); if (nameNode) nameNode.textContent = fullName;
    const avatar = document.querySelector("#profile-btn img"); if (avatar && savedProfile.avatar) avatar.src = savedProfile.avatar;
  }
  const savedTheme = store().get("settings", {}).localTheme;
  if (savedTheme === "Dark") document.documentElement.dataset.localTheme = "dark";
  else if (savedTheme === "System") document.documentElement.dataset.localTheme = "system";
  document.addEventListener("expenseflow:route-loaded", (event) => {
    if (event.detail.route === "budgets") LocalFrontendFeatures.initBudgets();
    if (event.detail.route === "trips-splits") LocalFrontendFeatures.initTrips();
    if (event.detail.route === "profile") LocalFrontendFeatures.initProfile();
    if (event.detail.route === "settings") LocalFrontendFeatures.initSettings();
    if (event.detail.route === "") { if (typeof window.refreshExpenseFlowDashboard === "function") window.refreshExpenseFlowDashboard(); LocalFrontendFeatures.applyDashboardSettings(); LocalFrontendFeatures.initSubscriptions(); }
    if (event.detail.route === "analytics") setTimeout(() => { window.dispatchEvent(new Event("expenseflow:transactions-updated")); LocalFrontendFeatures.initAnalyticsLocal(); }, 0);
  });
  window.addEventListener("expenseflow:transactions-updated", () => { if (document.getElementById("forecast-chart")) LocalFrontendFeatures.initAnalyticsLocal(); if (document.getElementById("ai-card")) LocalFrontendFeatures.initSubscriptions(); const net = document.getElementById("local-profile-net"); if (net) net.textContent = money(transactions().reduce((sum, item) => sum + Number(item.amount || 0), 0)); });
})();
