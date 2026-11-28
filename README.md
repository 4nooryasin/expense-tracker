# 💰 Expense Tracker

A lightweight, modern, and responsive web application to track daily income and expenses. Built with pure Vanilla JavaScript, HTML5, and CSS3 with automatic data persistence using browser `localStorage`.

![Expense Tracker Logo](./expense-tracker-logo.svg)

---

## ✨ Features

- **Real-Time Financial Summary:** Automatically calculates and displays your **Total Balance**, **Total Income**, and **Total Expenses**.
- **Transaction Management:** Add income or expense transactions with category, amount, date, and optional notes.
- **Delete Transactions:** Remove any transaction from history with a single click.
- **Data Persistence:** Automatically saves transactions to browser `localStorage` so your data persists across sessions.
- **Indian Rupee (₹) Formatting:** Automatically formats amounts in Indian Rupee format (`en-IN`) with proper decimal precision.
- **Responsive & Accessible Design:**
  - Optimized for mobile, tablet, and desktop screens.
  - Supports system preferences like `prefers-reduced-motion` and `prefers-contrast`.
- **Security:** Built-in HTML escaping to prevent Cross-Site Scripting (XSS) vulnerabilities.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic markup structure.
- **CSS3:** Modern design system using CSS Variables, Flexbox, and CSS Grid.
- **JavaScript (ES6+):** Pure Vanilla JS DOM manipulation, LocalStorage API, and `Intl.NumberFormat`.

---

## 📁 Project Structure

```text
expense-tracker/
├── index.html               # Main HTML markup and UI structure
├── style.css                # Custom CSS styling and responsive layout
├── script.js                # Application logic, calculations, and storage
├── expense-tracker-logo.svg # Vector brand logo / favicon
└── README.md                # Project documentation
```

---


## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
