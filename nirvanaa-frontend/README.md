# Auchitya — Frontend (Justice-Tech Platform)

A modern, enterprise-grade frontend for **Auchitya**, a Justice-Tech platform addressing  
**PKPLG03 — Delays in the Justice System** by visualizing case readiness, enforcing accountability, and enabling judges to make faster, better-informed decisions.

---

## 🚨 Problem Context (PKPLG03)

Judicial delays are often caused by:
- Unprepared cases
- Missing documents
- Lawyer & witness no-shows
- Lack of real-time readiness visibility

The Auchitya frontend solves this by **making case readiness visible, actionable, and role-specific before the hearing day**.

---

## 🎯 Frontend Objectives

- Provide judges a **single-glance view** of case readiness
- Enable lawyers to **confirm hearings** with accountability
- Allow court staff to **track and validate documents**
- Reduce adjournments through **visual readiness indicators**
- Deliver a **premium, trustworthy UI** suitable for judicial systems

-___

## 🧩 Core UI Modules

### 🔐 Authentication & Role Selection
- Login & Registration with:
  - Real-time password strength indicator
  - Visual role selector (Judge, Lawyer, Staff)
- OTP verification flow (UI-ready)
- Secure, trust-focused design with gold accents

---

### 📊 Case Readiness Visualization
- Readiness Score Badge:
  - 🟢 Ready (≥ 80)
  - 🟡 Partial (50–79)
  - 🔴 High Risk (< 50)
- Readiness breakdown:
  - Lawyer confirmation
  - Witness confirmation
  - Document completeness

---

### 🧑‍⚖️ Role-Based Dashboards

#### 👨‍⚖️ Judge Dashboard
- Case readiness table
- High-risk case highlighting
- Drag-and-drop cause list UI
- Case detail drawer:
  - Parties
  - Documents
  - Readiness breakdown
  - Assigned lawyer

---

#### ⚖️ Lawyer Dashboard
- Upcoming hearings list
- Confirm / Decline hearing actions
- Reputation metrics UI:
  - Confirmation rate
  - No-shows
  - Response speed
- Past hearing history

---

#### 🧑‍💼 Court Staff Dashboard
- Document readiness checklist
- Witness information management
- Trigger SMS reminder actions (UI)
- Hearing schedule view

---

### 📁 Document Readiness UI
- Checklist-based document tracking:
  - Affidavits
  - Evidence
  - ID Proofs
  - Summons status
- Visual completion indicators
- Direct impact on readiness score display

---

### 🔍 Case Research & Insights (Non-AI)
- Searchable case list
- Auto-categorized tags
- Priority flags
- Metadata-based summaries

---

## 🎨 UI / UX Design System

### Visual Identity
- **Primary Theme:** Enterprise / Judicial
- **Accent Color:** Gold `#C89B3C` (Authority & Focus)
- **Trust Color:** Deep Blue `#1F3A5F`
- **Dark Mode:** Slate-950 background

### UI Enhancements
- Glassmorphism cards
- Subtle motion with Framer Motion
- Micro-interactions using `tailwindcss-animate`
- High-contrast typography for accessibility

---

## 🧱 Tech Stack (Frontend)

- **Framework:** React + TypeScript (Vite)
- **UI Library:** shadcn/ui (mandatory components)
- **Styling:** TailwindCSS
- **State Management:** React Query
- **Routing:** React Router
- **Animations:** Framer Motion
- **Icons:** lucide-react

---

## 📂 Project Structure

```bash
src/
├── components/        # Reusable UI components
├── pages/             # Route-level pages
├── layouts/           # Role-based layouts
├── hooks/             # Custom hooks
├── services/          # API services
├── lib/               # Utilities & configs
├── styles/            # Global styles
└── types/             # TypeScript types
