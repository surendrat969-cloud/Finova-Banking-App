# Finova — Digital Banking Mobile App Concept

> **Independent Student / Concept Project** by **Surendra Reddy** (B.Tech CSE – AI & ML, REVA University, Bengaluru, Class of 2027).  
> Built strictly for UI/UX, product design, and frontend portfolio demonstration. **No real banking services, accounts, or payments are connected.**

Finova is a mobile-first digital banking UI/UX prototype and companion case study designed around a calm white canvas, high-trust **Midnight Navy (`#0B1F3A`)**, and **Emerald Green (`#10B981`)**.

## Preview Screenshots

Stored in the [`screenshots/`](./screenshots/) directory:
- `01-welcome.png` — Onboarding welcome view with emerald card stack
- `02-home-dashboard.png` — Home dashboard, privacy toggle, quick actions & cashflow chart
- `03-balances-cards.png` — Accounts & virtual card freeze controls + spending donut
- `04-money-transfer.png` — Validated money transfer entry & recipient picker
- `05-transaction-history.png` — Searchable & filterable transaction ledger
- `06-case-study.png` — Separate project documentation / UX case study page

## Key Features

- **13 Interactive Screens:** Welcome, Login, Registration, Home Dashboard, Account Balance & Cards, Transaction History, Transaction Details, Money Transfer, Transfer Confirmation, Transfer Success, Notifications, User Profile, and Settings & Security.
- **Simulated Money Transfer Flow:** Adding a new recipient, validating live balance, reviewing fee (`₹0.00`), animated confirmation, and updating balances, transaction history, and notifications in real time.
- **Interactive Charts (Recharts):** 6-month income vs. expense bar chart and December category spending donut chart.
- **Form Validation & Demo Login:** Instant "Try Demo" onboarding plus client-side email/password checks.
- **Privacy & Card Controls:** Toggle balance masking, freeze/unfreeze the primary card, adjust daily transfer limit slider, rotate demo PIN, and edit profile fields.
- **Receipt Export:** Download a plain-text simulated receipt from any transaction detail view.
- **Separate Case Study Page:** Toggle between **Interactive App** and **Case Study & Docs** from the top bar.

## Technologies Used

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion**
- **Recharts**
- **Lucide React**

## Folder Structure

```text
Finova-Banking-App/
├── screenshots/          # Captured app & case study screenshots
├── src/
│   ├── components/       # FinovaLogo, CategoryIcon, CaseStudyView
│   ├── data/             # Simulated accounts, contacts, transactions & charts
│   ├── screens/          # Auth, Core, Transfer & Profile/Settings screens
│   ├── types/            # TypeScript interfaces
│   ├── App.tsx           # Phone viewport shell, state & quick-jumper
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml          # Free Netlify deployment config
├── vercel.json           # Free Vercel SPA rewrite config
├── package.json
└── README.md
```

## Installation & Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

Output is generated in `dist/`.

## Free Deployment (Vercel or Netlify)

- **Vercel:** Import the `Finova-Banking-App` GitHub repo, framework preset `Vite`, build command `npm run build`, output directory `dist`. `vercel.json` is pre-configured.
- **Netlify:** Connect the GitHub repo; `netlify.toml` automatically sets `npm run build`, `dist`, and SPA fallback redirects.

## Author

- **Surendra Reddy** — [surendrat969@gmail.com](mailto:surendrat969@gmail.com)
- LinkedIn: https://linkedin.com/in/surendra-reddy-a6baa23b5
- GitHub: https://github.com/surendrat969-cloud
