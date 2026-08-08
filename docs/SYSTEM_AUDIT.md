# 🔍 SYSTEM AUDIT & INTEGRATION ARCHITECTURE PLAN (PHASE 0)
**Project**: AI Personal Productivity Assistant (TaskPulse AI Orchestrator)  
**Author**: Lead Systems Architect & Full-Stack AI Engineer  
**Timestamp**: 2026-08-08  

---

## 1. Executive Summary & Audit Findings

### A. Frontend Audit
- **Framework**: Vite + React 18 + Tailwind CSS v3 + Lucide Icons.
- **UI State & Pages**:
  - `LoginPage.jsx` & `SignUpPage.jsx`: Authentication views.
  - `HomePage.jsx`: Dashboard showing Today's Schedule Table, Category Filter, Total & Completed Stat Cards, Cumulative Task Input Box, and AI Schedule Generator button.
  - `WhatNextPage.jsx`: Real-time active task checker vs system clock, featuring the AI decision breakdown ("WHY" box).
  - `ProfilePage.jsx`: Basic user information, AI Verified Productivity Metrics, and Daily Fixed Routine configuration (Wake up time, College hours, Lunch break, Play time, Bedtime).
  - `SchedulePage.jsx`: Date picker calendar strip & task addition for specific dates.
  - `TaskEditPage.jsx`: Full CRUD manager (Edit, Delete) with interactive AI Reschedule Modal (3 options: Accept AI Plan, Decline Plan, Create Myself).
  - `HistoryPage.jsx`: Historical task execution records for past dates.
  - `AiRecommendationsPage.jsx`: Interactive AI Assistant prompt chat & visual completion percentage radial graph.
- **Frontend Status**: Highly functional, polished glassmorphism design system. All interactive states currently consume a clean mock dataset (`mockData.js`) and need seamless backend API binding.

### B. Backend Audit
- **Status**: Backend REST API service layer needed.
- **Target Stack**: Python FastAPI + Pydantic v2 + SQLAlchemy 2.0 ORM + APScheduler (Background Automation Engine) + SQLite/PostgreSQL support via environment configuration.

### C. Database Audit
- **Target Relational Schema**: SQL Database with normalized tables (`users`, `user_preferences`, `tasks`, `task_dependencies`, `events`, `reminders`, `availability`, `locations`, `activity_context`, `focus_sessions`, `schedule_items`, `notifications`, `ai_recommendations`, `productivity_metrics`, `automation_rules`).

### D. AI Intelligence Audit
- **10 Core AI Intelligence Modules**:
  1. Natural Language Understanding (Entity & Intent Extraction)
  2. Unified Context Engine
  3. Smart Deterministic Priority Scoring Engine (Score = 0.30*Urgency + 0.20*Importance + 0.15*Dependency + 0.15*Risk + 0.10*Context + 0.10*Preference)
  4. Deadline Risk Engine
  5. Recommendation Engine ("What Should I Do Now?")
  6. Smart Scheduler (Routine-aware constraint solver)
  7. Dynamic Replanner (Automatic trigger on schedule disruption)
  8. Focus Guardian (Fatigue & distraction monitoring)
  9. Personalization & Productivity Analytics
  10. AI Agent + Tool Calling Orchestrator (Safe JSON execution layer)

---

## 2. Frontend-to-Backend Integration Mapping

| Frontend View / Component | REST API Endpoint | Backend Service / AI Module | Database Tables Involved |
| :--- | :--- | :--- | :--- |
| `LoginPage` / `SignUpPage` | `POST /api/auth/login`<br>`POST /api/auth/signup` | `AuthService` | `users`, `user_preferences` |
| `HomePage` (Daily Tasks) | `GET /api/tasks?date=YYYY-MM-DD`<br>`PUT /api/tasks/{id}/complete` | `TaskService` | `tasks`, `productivity_metrics` |
| `HomePage` (Cumulative Input) | `POST /api/ai/generate-schedule` | `Module 6: Smart Scheduler` + `Module 1: NLU` | `user_preferences`, `schedule_items` |
| `WhatNextPage` ("What Now?") | `GET /api/ai/what-next` | `Module 5: Recommendation` + `Module 2: Context` | `tasks`, `events`, `activity_context` |
| `ProfilePage` (Routine & Stats) | `GET /api/user/profile`<br>`PUT /api/user/routine` | `Module 9: Personalization` | `users`, `user_preferences`, `productivity_metrics` |
| `TaskEditPage` (CRUD & Reschedule) | `PUT /api/tasks/{id}`<br>`DELETE /api/tasks/{id}`<br>`POST /api/ai/reschedule` | `TaskService` + `Module 7: Dynamic Replanner` | `tasks`, `schedule_items`, `ai_risk_assessments` |
| `HistoryPage` | `GET /api/tasks/history?date=YYYY-MM-DD` | `TaskService` | `tasks`, `schedule_items` |
| `AiRecommendationsPage` | `POST /api/ai/chat`<br>`GET /api/analytics` | `Module 10: AI Agent` + `Module 9: Analytics` | `ai_interactions`, `productivity_metrics` |

---

## 3. Implementation Roadmap

- **Phase 0**: System Audit & Architecture Integration Plan (THIS DOCUMENT).
- **Phase 1**: Database SQL Schema Script (`database/schema.sql`).
- **Phase 2**: Backend FastAPI Foundation & SQLAlchemy Models.
- **Phase 3**: 10 Core AI Intelligence Modules & Automation Engine.
- **Phase 4**: REST APIs & Frontend API Service Integration.
- **Phase 5**: End-to-End Testing & Verification.
