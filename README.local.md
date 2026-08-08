# ⚡ TaskPulse AI — Personal AI Productivity Orchestrator

> **Hackathon Master Architecture Specification & Documentation**  
> An AI-powered, context-aware, routine-driven daily productivity and decision-support system designed to solve decision overload.

---

## 📌 Problem Statement & Solution

**The Problem**: Users suffer from severe decision overload when trying to decide *"What should I do right now?"*, how to reorder schedules when disruptions occur, and how to balance study, work, breaks, and personal routines.

**The Solution**: An **AI Personal Productivity Orchestrator** that captures cumulative goals, understands daily routines (college hours, meals, play time), calculates priority using deterministic scoring, builds conflict-free schedules, monitors deadlines, and handles dynamic replanning.

---

## 🏛️ System Architecture Overview

```mermaid
graph TD
    Client[React 18 + Tailwind CSS Frontend] <-->|REST API / JSON| FastAPI[Python FastAPI Backend Layer]
    FastAPI <-->|SQLAlchemy ORM| DB[(SQL Database - MySQL / PostgreSQL / SQLite)]
    FastAPI <--> AIEngine[10 AI Intelligence Modules]

    subgraph AIEngine [10 Core AI Intelligence Modules]
        M1[1. Natural Language Understanding]
        M2[2. Unified Context Engine]
        M3[3. Smart Priority Engine]
        M4[4. Deadline Risk Engine]
        M5[5. Recommendation Engine]
        M6[6. Smart Scheduler]
        M7[7. Dynamic Replanner]
        M8[8. Focus Guardian]
        M9[9. Personalization & Analytics]
        M10[10. AI Agent Orchestrator]
    end
```

---

## 🗄️ SQL Database Schema (Full SQL Query)

The complete SQL query script is located at [`database/schema.sql`](file:///C:/Users/Sunda/.gemini/antigravity/scratch/task-ai-app/database/schema.sql).

```sql
-- Main Entities Setup
CREATE TABLE users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(100) DEFAULT 'User',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_preferences (
    user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    wake_up_time VARCHAR(10) DEFAULT '06:30',
    college_hours VARCHAR(50) DEFAULT '09:00 - 16:00',
    lunch_time VARCHAR(50) DEFAULT '13:00 - 14:00',
    play_time VARCHAR(50) DEFAULT '17:30 - 19:00',
    bed_time VARCHAR(10) DEFAULT '23:00'
);

CREATE TABLE tasks (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) DEFAULT 'Study',
    date DATE NOT NULL,
    start_time VARCHAR(10) NOT NULL,
    duration_mins INT NOT NULL DEFAULT 60,
    completed BOOLEAN DEFAULT FALSE,
    priority VARCHAR(20) DEFAULT 'Medium',
    priority_score FLOAT DEFAULT 50.0,
    deadline VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🤖 10 AI Intelligence Modules Specification

1. **Natural Language Understanding (`ai/intelligence/intent_engine.py`)**: Extracts tasks, intents, and categories from cumulative text prompts.
2. **Unified Context Engine (`ai/intelligence/context_engine.py`)**: Consolidates live system time, active schedule, user routine, and fatigue level.
3. **Smart Priority Engine (`ai/intelligence/priority_engine.py`)**: Evaluates priority using deterministic weighted scoring:
   $$\text{Score} = 0.30 \cdot \text{Urgency} + 0.20 \cdot \text{Importance} + 0.15 \cdot \text{Dependency} + 0.15 \cdot \text{Risk} + 0.10 \cdot \text{Context} + 0.10 \cdot \text{Preference}$$
4. **Deadline Risk Engine**: Computes required work vs available time blocks.
5. **Recommendation Engine (`ai/intelligence/recommendation_engine.py`)**: Answers *"What should I do now?"* with active slot match and "WHY" context breakdown.
6. **Smart Scheduler (`ai/intelligence/scheduler.py`)**: Generates constraint-based daily schedules referencing user's profile routine.
7. **Dynamic Replanner**: Auto-reorganizes task blocks upon unexpected disruptions or user reschedule requests.
8. **Focus Guardian**: Tracks fatigue levels and recommends creative/rest breaks.
9. **Personalization & Productivity Analytics**: Tracks completion rate, peak focus slots, and dominant categories.
10. **AI Agent Orchestrator**: Executes validated tool actions safely via JSON payloads.

---

## 🚀 How to Run the Complete Stack

### 1. Run Frontend (React + Vite + Tailwind CSS)
```bash
# Navigate to project folder
cd "C:\Users\Sunda\.gemini\antigravity\scratch\task-ai-app"

# Start Vite dev server
npm run dev
```
👉 Open browser: `http://localhost:3000`

---

### 2. Run Backend (Python FastAPI & AI Engine)
```bash
# Install backend requirements
pip install -r requirements.txt

# Launch FastAPI Backend Server
python -m uvicorn backend.app.main:app --reload --port 8000
```
👉 Backend API Docs: `http://localhost:8000/docs`
