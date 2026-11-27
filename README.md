# Coy — Discover Tab & Product Proposal

> **SDE Intern Assignment submission for Coy**  
> Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.  
> Adheres to Coy's foundational principle: **Double-Blind Asymmetric Privacy** (never reveal interest unless mutual).

---

## 📋 Overview of Assignment Parts

### Part A: Product Strategy Proposal
- Detailed analysis of Coy's consumer onboarding flow (Phone OTP, Adding a Crush, Email Verification, Invite Links, Extra-Slots Screen).
- Proposes two core features to solve consumer dating friction:
  1. **Campus Whisper Signals (Zero-Knowledge Proximity Clues)**: Driving viral curiosity and slot conversion without ever unmasking anonymous admirers.
  2. **Double-Blind Icebreakers & 14-Day Slot Recovery**: Eliminating post-match chat paralysis and unfreezing stale crush nominations.
- Read the full proposal in [PART_A_PRODUCT_PROPOSAL.md](file:///c:/Projects/Coy/PART_A_PRODUCT_PROPOSAL.md) or inspect it directly in the app via the **"Part A Proposal"** button in the header.

---

### Part B: The "Discover" Tab (Swipe-Based Experience)
A swipe-based discovery experience tailored for college communities with mutual matching logic and strict zero-leak privacy.

#### Core Features
- **32 Seeded Diverse Student Profiles**: Realistic photos, authentic college bios, campus names (Columbia, Stanford, NYU, Brown, RISD, Berkeley, etc.), and relatable interest tags.
- **Physics-Based Swipe Gestures**: Smooth card drag on mobile touch and desktop cursor, spring physics, realistic card tilt, and dynamic "LIKE" / "PASS" stamps with drag opacity scaling.
- **Desktop & Keyboard Controls**: Dedicated Pass (X) and Like (Heart) buttons, plus full keyboard accessibility (`←` to Pass, `→` to Like).
- **Double-Blind Mutual Matching**:
  - Matches happen **only** when both users like each other.
  - Profiles with prior interest match instantly on a right swipe.
  - Unrequited likes or passes never reveal private intent.
- **Celebratory "It's a Match!" Screen**: Celebratory modal with animated confetti, dual overlapping profile avatars, and direct transition to chat.
- **Mutual Matches View**:
  - Dedicated "Matches" tab with live count badge.
  - Search/filter matches by name, college, or interests.
  - Interactive direct messaging view with instant chat and campus icebreakers.
- **No-Repeat Guarantee & Persistence**: Swiped profiles are permanently recorded and never reappear. All swipes, matches, and state persist across page reloads and server restarts via disk storage (`data/coy_db.json`).
- **Clean Empty State & Instant Reset**: When the deck is finished, a clean empty state offers a 1-click "Reset Demo Deck" button for frictionless testing and grading.
- **Placeholder "Home" Tab**: Kept minimalist as specified in the assignment prompt.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Animations & Physics**: Framer Motion, Canvas Confetti
- **Icons**: Lucide React
- **Backend & APIs**: Next.js API Routes (`/api/feed`, `/api/swipe`, `/api/matches`, `/api/reset`) with clean rewrites to root paths (`/feed`, `/swipe`, `/matches`, `/reset`)
- **Data Persistence**: Atomic JSON disk store (`data/coy_db.json`) with zero-leak profile sanitization

---

## 🔌 API Endpoints Specification

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/feed` (or `/api/feed`) | Returns profiles the user has not swiped on yet. Internal fields (like `hasLikedUser`) are stripped to protect privacy. |
| `POST` | `/swipe` (or `/api/swipe`) | Body: `{ profileId: string, action: 'like' \| 'pass' }`. Records swipe and returns `{ matched: boolean, match?: MatchRecord }`. |
| `GET` | `/matches` (or `/api/matches`) | Returns the list of mutual matches with timestamps and public profiles. |
| `POST` | `/reset` (or `/api/reset`) | Resets swipes and matches back to original seeded state for demo testing. |

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Run
```bash
npm run build
npm start
```

---

## 🔒 Privacy & Edge Case Handling
- **Zero Client-Side Leakage**: The `/feed` endpoint strictly runs `sanitizeProfile()` on the server, removing `hasLikedUser` before sending data to the client. No inspector or network sniffing can determine who liked the user beforehand.
- **Replay / Duplicate Swipe Prevention**: Submitting duplicate swipes for the same profile returns the existing cached result without creating duplicate matches.
- **Persistence Across Reloads**: Swiping, exiting the browser, or refreshing maintains your exact progress and matches list.
