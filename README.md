<p align="center">
  <img src="public/logo.png" alt="SideKick – Micro-Agency Marketplace" width="420">
</p>

<h3 align="center">Your Skills. Your Side Hustle.</h3>

<p align="center">
  A mobile-first freelancing marketplace prototype that connects student freelancers with clients.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs">
  <img alt="React" src="https://img.shields.io/badge/React-18-black?logo=react">
  <img alt="Status" src="https://img.shields.io/badge/status-prototype-D4F26A?labelColor=111111">
  <img alt="Backend" src="https://img.shields.io/badge/backend-demo%20API-D4F26A?labelColor=111111">
</p>

---

## About

**SIdekick** is a student freelancing marketplace. Students showcase their skills, apply for projects and earn while studying. Clients (individuals, small businesses and organizations) discover student talent, post projects and hire the freelancers they need.

What sets SIdekick apart is **individual freelancer selection**. For a project that needs several skills, a client picks individual students, assigns each a responsibility and an agreed fee, and sends invitations. Each freelancer accepts or declines on their own. Once everyone accepts, the platform **automatically creates a shared project workspace** with a group chat.

> **This is a UI/UX prototype.** It uses sample data, a small demo API and no real authentication, database or payment gateway.

## Features

### Student freelancer
- Dashboard with earnings, profile completion and activity
- Browse projects and apply with a proposal
- Accept or decline project invitations
- Project workspace: overview, tasks, group chat and file uploads
- Submit work and respond to revision requests
- Wallet showing payouts after the 10% platform commission
- Rate and review clients

### Client
- Dashboard with the active project and its status
- Browse student freelancers and open their profiles
- **Select multiple freelancers**, assign each a role and compensation, and review the commission breakdown
- Send invitations and watch each freelancer’s response
- Approve completed work or request revisions
- Rate and review freelancers

### Administrator
- Platform dashboard (users, active and completed projects, reports)
- User list with account status

### Shared
- Notifications, settings (account, notifications, privacy, preferences, support) and a reviews screen with reviewed and not-yet-reviewed examples

## Core workflow

```
Client selects freelancers → assigns roles + pay → sends invitations
        ↓
Each freelancer accepts or declines
        ↓
All accepted → workspace + group chat created automatically
        ↓
Student submits work → Client approves or requests a revision
        ↓
Approved → payments released (90% freelancer / 10% platform) → reviews
```

Project statuses: `Freelancer Selection` → `Awaiting Acceptance` → `In Progress` → `Submitted for Review` → `Revision Requested` → `Completed`.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| UI | React 18, plain CSS (custom design system), Inter via `next/font` |
| Backend | Next.js route handlers (`/api/state`, `/api/action`) |
| Data | In-memory store saved to `data/db.json` |
| Design | Mobile-first, black, lime and white palette, bottom tab bar and bottom sheets |

## Demo backend

The prototype includes server-side rules for the major features only.

| Action | What the server does |
|---|---|
| `login` | Validates the account type (no passwords) |
| `apply` | Saves a proposal and blocks duplicate applications |
| `invite` | Validates roles and amounts, enforces the ₱4,500 budget and calculates the 10% commission and payouts |
| `respond` | Accept or decline. Creates the workspace when everyone accepts |
| `chat` / `upload` | Saves messages and files once the workspace exists |
| `submit` / `revise` / `approve` | Enforces status order and user roles, then releases payments on approval |
| `review` | Saves a 1–5 star rating and feedback |
| `reset` | Restores the demo data |

## Getting started

**Requirements:** Node.js 18.17 or newer.

```bash
git clone <your-repo-url>
cd sidekick
npm install
npm run dev
```

Open <http://localhost:3000>. The app is mobile-first, so on a desktop browser it appears inside a phone frame. Use your browser’s device mode for the best view.

### Production build
```bash
npm run build
npm run start
```

## Try the demo

1. On the welcome screen, choose **Student**, **Client** or **Admin**.
2. As the **Client**, open **Talent**, select two or three freelancers and go to **Team**. Set roles and pay, then send invitations.
3. Switch to **Student** (Me → Sign out → Student) and accept the invitation on the Home screen, or use **Simulate: everyone accepts** as the client.
4. Open **Work** to use the chat, upload files and submit work, then approve it as the client.
5. Check **Wallet** for the released payments and **Me → Rate & review** to leave a review.
6. Use **Me → Reset demo data** to start over.

Sample users: **John Aeron M. Hernando** (student), **Mary Kristine C. Villaflor** (client) and **Admin**.

## Project structure

```
sidekick/
├── app/
│   ├── api/
│   │   ├── state/route.js    # GET  – returns the demo state
│   │   └── action/route.js   # POST – server-side rules for each action
│   ├── globals.css           # Design system and component styles
│   ├── layout.js             # Root layout, fonts, viewport
│   └── page.js               # All screens and client logic
├── lib/db.js                 # In-memory store with JSON file persistence
├── public/logo.png           # SideKick logo
├── data/db.json              # Created on first write (gitignored)
├── jsconfig.json
└── package.json
```

## Limitations

- No real authentication, user accounts or password handling
- No real database. Data is stored in a JSON file and may reset on redeploy
- No real payments. Amounts and commissions are demonstrations
- A single sample project drives the collaboration workflow
- Screens for creating services, editing profiles and posting projects are not built yet

## Roadmap ideas

- Real authentication and registration
- A database such as PostgreSQL
- Service listings and a project posting form
- Multiple concurrent projects
- Real-time chat and push notifications
- Payment gateway integration
- Admin moderation tools

## Contributing

Issues and pull requests are welcome. Please keep changes focused, and test the main workflow above before opening a PR.

## License

Add a license of your choice (for example MIT) in a `LICENSE` file.

## Credits

Designed and built as a prototype for the SIdekick student freelancing platform.
