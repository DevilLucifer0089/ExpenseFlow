# ExpenseFlow 💸

**A Smart Web-Based Personal Expense Tracking &amp; Financial Management System**[1]

Managing money shouldn't feel like a chore or require an accounting degree[2]. **ExpenseFlow** brings your income, daily expenses, monthly budgets, and shared group costs together into one clean, mobile-first dashboard—helping you see where your money goes and how much is **Safe-to-Spend** before you overspend[3].

---

## ✨ What It Does

* **Unified Tracking:** Log and categorize income and expenses with smooth, single-page-style navigation across Overview, Transactions, Analytics, Budgets, and Trips &amp; Splits[4][6].
* **Real-Time Safe-to-Spend:** Automatically calculates what you can safely spend based on your category limits and the days remaining in your budget period[7].
* **Visual Analytics:** Interactive doughnut, bar, and line charts powered by Chart.js to track category breakdowns and month-over-month trends[6][8].
* **Smart Subscription Alerts:** Rule-based pattern detection flags recurring payments (like unused subscriptions) and unusual spending spikes[9][10].
* **Trips &amp; Splits:** Log shared group expenses and split them equally or by custom shares, with a live net-balance ledger showing who owes whom[10][11].
* **Data Portability:** Export your transaction history and reports anytime as CSV or PDF[12][13].

---

## 🔄 How It Works (Workflow)

ExpenseFlow follows a clean, layered **Client → REST API → Service → Database** flow so every action updates your financial picture in real time[14]:

1. **Authenticate:** Users sign up or log in to receive a signed **JWT (JSON Web Token)**, ensuring stateless, secure access to their own financial data[8].
2. **Send Request:** The JavaScript frontend sends HTTP requests (`GET`, `POST`, `PUT`, `DELETE`) to Spring Boot REST endpoints such as `/api/transactions`, `/api/budgets`, and `/api/trips`[15].
3. **Validate &amp; Process:** Spring MVC `@RestController` endpoints pass validated DTOs to the `@Service` layer, which runs core logic—including budget recalculations, the Safe-to-Spend engine, and recurring-payment detection[14].
4. **Persist:** Spring Data JPA and Hibernate ORM store and retrieve normalized records in **MySQL**[14][17].
5. **Instant Feedback Loop:** Updated JSON summaries are returned to the frontend, immediately refreshing dashboard cards, Chart.js visuals, and any new alert notifications[6][16].

---

## 🛠️ Tech Stack

| Layer               | Technologies                                                                            |
| ------------------- | --------------------------------------------------------------------------------------- |
| **Frontend**        | HTML5, CSS3, Bootstrap 5, Tailwind CSS, JavaScript (ES6+), Chart.js, Font Awesome[20] |
| **Backend**         | Java (JDK 17+), Spring Boot 3.x (Spring MVC REST Controllers, `@Service` layer)[14]   |
| **Security**        | Spring Security + JSON Web Tokens (JWT)[20]                                           |
| **Data &amp; ORM**      | MySQL 8, Spring Data JPA, Hibernate ORM[20][21]                                     |
| **Build &amp; Tooling** | Maven, Git &amp; GitHub, Postman                                                            |