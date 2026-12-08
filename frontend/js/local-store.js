/* Browser-only data helpers for ExpenseFlow. */
(function () {
  const prefix = "expenseFlow_";
  const safeParse = (raw, fallback) => {
    try { return raw == null ? fallback : JSON.parse(raw); } catch { return fallback; }
  };
  window.ExpenseFlowLocal = {
    get(key, fallback = null) {
      try { return safeParse(localStorage.getItem(prefix + key), fallback); }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; }
      catch (error) { console.error("Could not save ExpenseFlow data", error); window.alert("This browser could not save the change. Storage may be full or disabled."); return false; }
    },
    id() { return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`; },
    escape(value) {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    },
    downloadCsv(filename, rows) {
      if (!rows?.length) { window.alert("There is no data to export."); return; }
      const quote = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
      const csv = rows.map((row) => row.map(quote).join(",")).join("\r\n");
      const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url; link.download = filename; link.hidden = true;
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    notify(title, description, category = "System") {
      const items = this.get("notifications", []);
      const item = { id: Date.now(), title, description, category, timestamp: Date.now(), isNew: true };
      this.set("notifications", [item, ...items]);
      if (typeof window.showToast === "function") window.showToast(item);
      if (typeof window.renderNotifications === "function") window.renderNotifications();
      if (typeof window.updateNotifDot === "function") window.updateNotifDot();
      return item;
    }
  };
})();
