# Frontend code map

ExpenseFlow is a browser-based app. These files provide features that run and save data locally.

## Folders

- `js/local-store.js` — namespaced `localStorage` helpers, CSV download, notices, and safe text escaping.
- `js/local-features.js` — local budget, trip, profile, settings, and backup interactions.
- `css/local-themes.css` — browser-local light, dark, and system appearance styles.

The existing `script1.js` still owns dashboard and transaction rendering. `script.js` owns analytics, charting, the sample chatbot, and route-level budget/trip startup. The new scripts are loaded by `DashBoard.html` after those existing scripts.

## Data locations

Most values use the `expenseFlow_` prefix in this browser's `localStorage`. Transaction rows use `expenseFlow_transactions`; notification records use `expenseFlow_notifications`. Chat history uses `chatHistory` for compatibility with the original app.

For usage, backup, restore, clearing browser data, and connectivity limitations, see [`docs/frontend/LOCAL_APP_GUIDE.md`](../docs/frontend/LOCAL_APP_GUIDE.md).
