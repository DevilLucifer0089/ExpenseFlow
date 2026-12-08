# ExpenseFlow local app guide

This guide explains the browser-only features. There is no backend in this project. Records stay in the current browser profile and are not protected by a user account or synchronized to another device.

## Start the app

1. Open the `ExpenseFlow` folder in Antigravity.
2. Run the folder with Antigravity's local preview or a static local web server. The dashboard loads page sections through `fetch`, so use a local web address such as `http://localhost:5500/` rather than opening `DashBoard.html` directly as a `file://` URL.
3. Open the dashboard. It starts with sample transactions. New records are saved in this browser.

The local storage helpers are in `frontend/js/local-store.js`; the added local page behaviors are in `frontend/js/local-features.js`; appearance styles are in `frontend/css/local-themes.css`.

## What works locally

### Transactions

- Add, edit, delete, search, and filter transactions.
- Switch between list and grid views; the selected view is saved in this browser.
- Choose This Month or All Dates and filter by category or source.
- Select multiple transactions to categorize or delete them.
- Export the current filtered rows or selected rows as CSV.
- Add a policy or loan reminder with a due date and an optional local file name.

The file picker only records the selected file name. It does not save or upload the file, read its contents, or scan it.

### Analytics

- Charts use transactions saved in this browser.
- The date button cycles through 30 days, 90 days, 365 days, and all saved dates.
- Export downloads local transaction rows as CSV.
- Forecasts are simple estimates from the selected saved data, not financial advice or predictions from an AI service.
- Monthly category summaries, comparisons, spending patterns, budget achievements, and the displayed tip use saved transactions.
- Save a monthly target for a local savings goal, add goal contributions, and track locally entered subscriptions and renewal dates.
- The chatbot still uses prepared replies and does not read transaction data.

### Budgets

- Create, edit, and delete local category budgets.
- Compare category limits with saved expense transactions; switch between this month and all dates.
- Budget threshold alerts can appear in the local notification list when a new transaction crosses a configured threshold.
- Save notes, goals, recurring budget reminders, and templates in this browser. Goals can be edited, removed, and updated with contributions.
- Add, edit, and remove dated calendar entries. Recurring reminders are checked when the Budgets page is opened; the browser cannot run them while the app is closed.
- Budget preferences and dashboard display preferences persist locally.

### Trips

- Create a local trip, add, rename, and remove participant names, and save, edit, or delete expenses.
- Create additional trips and switch between saved trips with the trip-actions menu.
- Equal, exact, percentage, and custom splits are calculated locally from the participant shares entered.
- Trip expenses are also recorded in the main local transaction list.
- View trip spending by category, save reminder notes, and download trip expenses as CSV.
- Settlement suggestions are calculated locally and can be marked as paid for record keeping. No money is transferred and trip data is not shared with participants.

### Profile, settings, notifications, and backup

- Profile fields, small profile/cover images, net cash flow, join date, appearance, settings, and notification preferences can be saved in this browser.
- Categories can be managed from Settings and then used in the transaction form.
- The Data & Export settings section can download or restore a JSON backup, or clear local ExpenseFlow data.
- Transaction CSV export is available in Transactions and Analytics.

## Back up or clear your data

1. Open **Settings → Data & Export**.
2. Choose **Download backup** to save a JSON file outside the browser.
3. Use **Restore backup** to load that JSON file later. Restoring replaces the existing local ExpenseFlow data in this browser.
4. Use **Clear local data** to remove saved ExpenseFlow records. The page reloads with the original sample transactions.

Browser storage can be cleared by the browser itself, by clearing site data, or when using a different browser/device. Keep a downloaded backup if you want a portable copy.

## Offline/service limitations

Sign-in does not validate credentials; sign-up saves a local profile, not a secure account. Passwords are not stored. Password reset emails, bank connections, cloud sync, push/email delivery, online AI, OCR, payments, subscriptions, shared accounts, and secure multi-user access require backend or external services and are not implemented here.

CSV is the implemented export format. Excel/PDF export, real currency conversion, and uploaded/retained receipt files are not included. Data in `localStorage` is not encrypted and should not be used for sensitive financial records.

Budget calendar entries, recurring reminders, subscription dates, trip records, and savings contributions stay in the current browser. Reminders do not run while the app is closed, and trip participants cannot see shared data from their own devices.
