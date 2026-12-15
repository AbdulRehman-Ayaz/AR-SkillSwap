# AR SkillSwap — Zero-Currency Campus Peer Skill Exchange

> **Swap Skills. Grow Together. Zero Money Involved.**  
> Built for **AIRICE '26 — Vibe Coding Challenge** (Air University — Karachi Campus).

**AR SkillSwap** is a peer-to-peer student skill exchange marketplace designed in a bold **Retro-Brutalist Editorial** aesthetic. Students trade skills they know (such as Graphic Designing, Python Programming, UI/UX Design, Video Editing, or Public Speaking) for skills they want to learn—using **100% non-monetary barter** and **Karma XP**.

---

## Key Features

- **Guest Browsing & Password-Protected Accounts**
  - Browse the live campus marketplace immediately as a Guest, or **Sign Up** in seconds with your own password, contact number, skills, and custom avatar / compressed profile picture.
  - Switch between student accounts securely using per-profile passwords (seeded demo accounts use PIN **`1234`**).
- **Smart 2-Way & 1-Way Skill Matching**
  - Automatically detects **2-Way Mutual Matches** (e.g., *You teach Graphic Designing ↔ Peer teaches Python Programming*) and scores compatibility in real time (`src/utils/matching.js`).
- **Skill Blitz Arena (Knowledge-Based Game) & Readiness Quizzes**
  - Play a **30-second timed Skill Blitz** across 9+ skill tracks with combo multipliers (`1x–3x`), earn non-monetary **Karma XP**, climb the **Campus Leaderboard**, and jump straight to recommended mentors matched to your skill stage (`Beginner` / `Intermediate` / `Advanced`).
- **Marketplace Search, Category Arches & Quick Picks**
  - Filter peers by retro category arches, search by skill/department/name, use 1-click `#Quick Pick` tags, toggle **Mutual Only**, and sort by Best Match, Most Swaps, or Name.
- **Self-Learning Skill Vault**
  - Browse, search, and download peer-shared cheatsheets, notes, and PDFs—or publish your own study resources to earn `+25 Karma XP`.
- **Full Exchange Lifecycle & Live Peer Sync**
  - Propose swaps, **Accept / Decline / Withdraw / Mark Completed** with star ratings and peer feedback, coordinate via built-in **Session Chat** and **WhatsApp** links, and sync live across browser tabs (`BroadcastChannel` + `localStorage`) or across devices (`#sync=` shareable link).
- **100% Non-Monetary & Privacy-Safe**
  - Zero currency, zero payments, and zero hardcoded secrets or API keys.

---

## Tech Stack

- **Frontend:** React 18, Vite 6
- **Styling:** Tailwind CSS 3, Custom Retro-Brutalist CSS + Hand-Drawn SVG Doodles
- **Typography:** Playfair Display & Space Grotesk
- **Icons:** Lucide React
- **State & Sync:** Browser `localStorage` + `BroadcastChannel` API + URL `#sync=` state sharing

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open **`http://localhost:5173`** in your browser.  
*(Demo seeded student accounts use PIN **`1234`** to sign in, or click **Sign Up** to create a brand-new student profile.)*

---

## Project Structure

```text
AR-SkillSwap/
├── public/
│   └── ar-logo.png              # Brand mark
├── src/
│   ├── components/
│   │   ├── AvatarDisplay.jsx    # Custom retro SVG & uploaded photo avatars
│   │   ├── DashboardView.jsx    # Incoming/Sent/Active/Completed swaps & chat
│   │   ├── Doodles.jsx          # Hand-drawn editorial SVG doodles
│   │   ├── LearningVaultView.jsx# Self-learning materials & study vault
│   │   ├── LoginModal.jsx       # Password-protected sign in & switcher
│   │   ├── MyProfileView.jsx    # Auto-saving profile & skill manager
│   │   ├── Navbar.jsx           # Sticky navigation & account controls
│   │   ├── ProfileModal.jsx     # Full peer detail modal
│   │   ├── SignUpModal.jsx      # New student registration & avatar studio
│   │   ├── SkillGameModal.jsx   # 30s Skill Blitz knowledge game & leaderboard
│   │   ├── SkillQuizModal.jsx   # Multi-skill readiness quiz & score meter
│   │   ├── StudentCard.jsx      # Peer marketplace card
│   │   └── SwapModal.jsx        # Propose 1-on-1 skill swap modal
│   ├── data/
│   │   ├── quizzes.js           # Skill readiness question banks (9+ tracks)
│   │   └── seedData.js          # Campus seed profiles & initial exchanges
│   ├── utils/
│   │   ├── imageCompress.js     # Client-side 200x200 avatar compression
│   │   └── matching.js          # Mutual & 1-way skill matching engine
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

## Author

Built by **Abdul Rehman Ayaz** for **AIRICE '26 — Vibe Coding Challenge**.
