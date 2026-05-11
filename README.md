# Global Finance — Personal Finance Tracker

A premium full-stack personal finance platform built with **Vue 3 + Vite + Pinia** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## Tech Stack

| Layer    | Tech                                      |
|----------|-------------------------------------------|
| Frontend | Vue 3, Vite, Pinia, Vue Router, Vue i18n  |
| Styling  | Tailwind CSS, Space Grotesk, Inter        |
| Charts   | Chart.js + vue-chartjs                    |
| Backend  | Node.js, Express.js                       |
| Database | MongoDB + Mongoose                        |
| Auth     | JWT + bcryptjs                            |

---

## Project Structure

```
globalfinance/
├── backend/
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express API routes
│   ├── middleware/       # JWT auth middleware
│   ├── server.js        # Entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ui/      # Globe, LangSwitcher
    │   │   ├── layout/  # Sidebar, AppLayout
    │   │   └── charts/  # LineChart
    │   ├── pages/       # Landing, Login, Register, Dashboard, Income, Expenses, Transactions, Loans
    │   ├── stores/      # Pinia stores (auth, finance)
    │   ├── router/      # Vue Router
    │   ├── i18n/        # EN / FR / RW translations
    │   ├── composables/ # Axios instance
    │   ├── App.vue
    │   ├── main.js
    │   └── index.css
    ├── public/
    │   └── favicon.svg
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB running locally (`mongod`) or MongoDB Atlas URI

---

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=6000
MONGODB_URI=mongodb://localhost:27017/globalfinance
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

Start backend:
```bash
npm run dev      # development (nodemon)
# or
npm start        # production
```

Backend runs on → **http://localhost:6000**

---

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Start frontend:
```bash
npm run dev
```

Frontend runs on → **http://localhost:5173**

> The Vite dev server proxies `/api` requests to `http://localhost:6000` automatically.

---

### 3. Build for Production

```bash
cd frontend
npm run build
```

Output in `frontend/dist/` — serve with any static host or Express.

---

## Features

### Authentication
- Register with full name, email, password
- Login with JWT — persistent sessions
- Protected routes — redirect to login if unauthenticated
- bcrypt password hashing

### Dashboard
- Total income, total expenses, net balance, active loans
- 6-month income and expense line charts
- Recent transactions feed
- Greeting with time of day

### Income
- Add income with amount, description, currency, category, date
- View full income history
- Delete entries
- Trend chart

### Expenses
- Add expenses with amount, description, currency, category, date
- View full expense history
- Delete entries
- Trend chart

### Transactions
- Complete unified transaction history
- Filter by: All, Income, Expense, Loan Given, Borrowed, Repayment

### Loans
- Record lent or borrowed money
- Fields: person name, amount, currency, due date, description
- Status: Active, Overdue (auto-flagged), Paid
- **Mark as Paid automation:**
  - Lent money repaid → automatically creates Income entry + Transaction record
  - Borrowed money repaid → automatically creates Expense entry + Transaction record
- Filter by status

### Multilingual
- English / Français / Kinyarwanda
- Instant full-site translation
- Language persisted in localStorage

### Currencies Supported
RWF, USD, EUR, GBP, JPY, CAD, NGN, KES, ZAR, INR

---

## API Endpoints

| Method | Endpoint                        | Description              |
|--------|---------------------------------|--------------------------|
| POST   | /api/auth/register              | Register new user        |
| POST   | /api/auth/login                 | Login                    |
| GET    | /api/auth/me                    | Get current user         |
| GET    | /api/income                     | List income              |
| GET    | /api/income/stats               | Monthly income stats     |
| POST   | /api/income                     | Add income               |
| DELETE | /api/income/:id                 | Delete income            |
| GET    | /api/expenses                   | List expenses            |
| GET    | /api/expenses/stats             | Monthly expense stats    |
| POST   | /api/expenses                   | Add expense              |
| DELETE | /api/expenses/:id               | Delete expense           |
| GET    | /api/transactions               | All transactions         |
| GET    | /api/transactions/recent        | Recent 8 transactions    |
| GET    | /api/loans                      | List loans               |
| POST   | /api/loans                      | Add loan                 |
| PATCH  | /api/loans/:id/mark-paid        | Mark loan paid (auto)    |
| DELETE | /api/loans/:id                  | Delete loan              |

---

## Environment Variables

### Backend (.env)
```
PORT=6000
MONGODB_URI=mongodb://localhost:27017/globalfinance
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

---

## Design Notes

- **Colors:** Deep midnight indigo dark theme with emerald/violet/rose accents
- **Typography:** Space Grotesk (headings) + Inter (body)
- **Globe:** Animated SVG rotating globe with latitude/longitude lines
- **Charts:** Chart.js smooth area line charts — green for income, red for expenses
- **Animations:** CSS transitions, fade-in, slide-up page transitions
- **Sidebar:** Collapsible with smooth width animation
- **Responsive:** Mobile, tablet, desktop optimized
