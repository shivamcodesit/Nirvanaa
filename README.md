# 🏛️ AUCHITYA — Justice-Tech Platform

**Addressing Hackathon Problem Statement:** `PKPLG03` — *Delays in Justice System*

## 📌 Overview

**Auchitya** is a Justice-Tech platform built to solve:

> **[PKPLG03]** “Delays in Justice System: Case backlogs cause prolonged trials. How can technology streamline case management, research, and dispute resolution?”

The platform reduces adjournments and streamlines readiness by providing:

-   **Role-based dashboards** (Judge, Lawyer, Staff)
-   **Case readiness scoring**
-   **Lawyer & witness confirmation system**
-   **Document readiness tracking**
-   **Automated SMS notifications**
-   **Research-friendly case metadata**
-   **A clean, modern UI with shadcn/ui + Tailwind**

## 🎯 Product Goals

### Primary Goals
-   **Reduce delay-causing adjournments**
-   **Ensure cases are ready before hearings**
-   **Enable judges to see readiness at a glance**
-   **Improve coordination** between lawyers, staff, and witnesses

### Secondary Goals
-   **Improve document completeness**
-   **Increase lawyer accountability**
-   **Provide structured, searchable case data**

## ⚙️ Core Features

### 🔐 Authentication & RBAC (Enhanced)
-   **Secure Registration:**
    -   Fields: Name, Email, Phone, Strong Password.
    -   **New:** Enterprise-grade UI with **Gold focus states** and **Trust Signals**.
    -   **New:** Real-time **Password Strength Meter** (8+ chars, Uppercase, Lowercase, Number, Special char) with inline checklist.
    -   **New:** Visual Role Selector with icons (Scale for Advocate, Gavel for Judge).
-   **Role:** Judge | Lawyer | Staff.
-   **Security:**
    -   OTP verification via Twilio SMS.
    -   JWT Access Token (15 min) & HttpOnly Refresh Token.
    -   Strict role-based route protection.

### 📊 Case Readiness Scoring (CRS)
`CRS = 40% Lawyer Confirmation + 30% Witness Confirmation + 30% Document Readiness`

| Score | Status |
| :--- | :--- |
| **≥ 80** | 🟢 **Ready** |
| **50–79** | 🟡 **Partial** |
| **< 50** | 🔴 **High Risk** |

**API:** `GET /cases/readiness/:id`

### 📁 Document Readiness System
Court staff can track document completeness:
-   Affidavits
-   Evidence
-   ID proofs
-   Summons status
-   Readiness contributes directly to the CRS.

### 📞 Lawyer & Witness Confirmation System
-   Lawyer can **Confirm / Decline** the hearing.
-   Witnesses receive **attendance reminders**.
-   Staff can trigger **SMS notifications**.

### ✍️ Research & Case Insights (Non-AI)
-   Auto case categorization.
-   Priority flags.
-   Summaries based on stored metadata.
-   Searchable case database.

## 🧑‍⚖️ Role-Based Dashboards

### 1️⃣ Judge Dashboard
-   Case readiness table.
-   **Drag-and-drop** cause-list builder.
-   **Case detail drawer:** Parties, Documents, Readiness breakdown, Assigned lawyer.
-   **High-risk case identification.**

### 2️⃣ Lawyer Dashboard
-   **Reputation metrics:** Confirmation rate, No-shows, Response speed.
-   Upcoming hearings & Confirmation workflow.
-   Past hearings history.

### 3️⃣ Court Staff Dashboard
-   Document readiness management.
-   Witness info updates.
-   Trigger reminders.
-   Hearing schedule view.

## 🗄️ Database Model (Neon + Drizzle)

-   **shared.users:** `id`, `name`, `email`, `phone`, `password_hash`, `role`, `verified`
-   **shared.cases:** `case_number`, `title`, `category`, `court_type`, `lawyer_confirmation`, `witness_confirmation`, `document_status`, `readiness_score`, `hearing_date/time`
-   **shared.documents:** `case_id`, `checklist_item`, `is_ready`
-   **shared.confirmations:** `lawyer_id`, `case_id`, `status`
-   **lawyers.lawyer_metrics:** `confirmation_rate`, `no_shows`, `avg_response_time`

### 📦 Mock Data (1,000 Cases)
On first backend startup, the system generates:
-   1,000 realistic cases.
-   Random lawyers and hearing dates.
-   Pre-calculated CRS scores.

## 🎨 UI/UX Guidelines & Recent Enhancements

**Aesthetics:**
-   **Premium/Enterprise Feel:** High-contrast typography, **Gold (#C89B3C)** accent colors for focus/active states to represent authority.
-   **Dark Mode Support:** Fully integrated dark mode with `slate-950` backgrounds and `slate-200` text.
-   **Glassmorphism:** Subtle glass effects on cards and overlays.
-   **Courtroom Branding:** Hero sections feature curated high-quality judicial imagery.

**Tech & Components:**
-   **Framework:** React (Vite)
-   **Library:** **shadcn/ui** (mandatory for Select, Inputs, Cards, Dialogs).
-   **Styling:** TailwindCSS with `tailwindcss-animate` for micro-interactions (fade-ins, scale effects).
-   **Icons:** `lucide-react` (Scale, Gavel, FileText, Lock, ShieldCheck).

**Color Palette:**
| Element | Hex | Notes |
| :--- | :--- | :--- |
| **Navbar** | `#1F3A5F` | Deep Blue (Trust) |
| **Accent/Focus** | `#C89B3C` | Gold (Authority) |
| **Primary Btn** | `#1F3A5F` | Gradient variants used |
| **Secondary** | `#C9A227` | |
| **Danger** | `#DC2626` | |
| **Cards** | `#FFFFFF` | With backdrop blur |
| **Background** | `#F9FAFB` | Light Mode |
| **Dark Bg** | `#020617` | Slate-950 (Dark Mode) |

## 🔧 Technology Stack

### Frontend
-   **React** + **TypeScript**
-   **TailwindCSS** + **shadcn/ui**
-   **React Query** (State Management)
-   **React Router** (Navigation)
-   **Framer Motion** (Animations)

### Backend
-   **Node.js** + **TypeScript**
-   **Express.js** or **Fastify**
-   **Drizzle ORM**
-   **Twilio SMS** for OTP & reminders
-   **JWT Auth**

### DevOps
-   **Docker** (Backend + Frontend)
-   **Neon PostgreSQL** (Database)
-   **Vercel** & **Railway** (Deployment targets)

## 📈 Success Metrics (KPIs)
| KPI | Target |
| :--- | :--- |
| Adjournment reduction | **30–50%** |
| Document readiness | **90%+** |
| Lawyer confirmation rate | **80%+** |
| Case readiness improvement | **40%+** |
| Dashboard load time | **< 2 seconds** |

## ⚠️ Risks & Mitigation
-   **Lawyers ignoring updates:** Auto SMS reminders.
-   **Incomplete documents:** Mandatory checklist with staff validation.
-   **Low staff adoption:** Simple, minimal-training UI.
-   **Scaling issues:** Efficient database queries + pagination.

## 🛣️ Roadmap

### Phase 1 (Hackathon)
-   [x] Project Setup & Architecture
-   [x] UI/UX Design System (Gold/Enterprise Theme)
-   [x] **Authentication Pages (Login/Register)**
-   [ ] OTP Auth (Twilio)
-   [ ] RBAC & Dashboards
-   [ ] Readiness Engine
-   [ ] Mock Data

### Phase 2 (Pilot)
-   Integration with eCourts.
-   Advanced analytics.
-   Lawyer ranking system.

### Phase 3 (Scale-Up)
-   **AI Integration:** Document extraction, Case summarization, Predictive adjournment modeling.
