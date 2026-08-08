-- ============================================================
-- SQL DATABASE CREATION SCRIPT FOR AI PERSONAL PRODUCTIVITY ASSISTANT
-- Compatible with PostgreSQL, MySQL, and SQLite databases
-- ============================================================

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(100) DEFAULT 'User',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. User Preferences & Daily Fixed Routine Table
CREATE TABLE IF NOT EXISTS user_preferences (
    user_id VARCHAR(64) PRIMARY KEY FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    wake_up_time VARCHAR(10) DEFAULT '06:30',
    college_hours VARCHAR(50) DEFAULT '09:00 - 16:00',
    lunch_time VARCHAR(50) DEFAULT '13:00 - 14:00',
    play_time VARCHAR(50) DEFAULT '17:30 - 19:00',
    bed_time VARCHAR(10) DEFAULT '23:00',
    notification_sensitivity VARCHAR(20) DEFAULT 'MEDIUM',
    focus_mode_opt_in BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tasks Table
CREATE TABLE IF NOT EXISTS tasks (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) DEFAULT 'Study',
    date DATE NOT NULL,
    start_time VARCHAR(10) NOT NULL,
    duration_mins INT NOT NULL DEFAULT 60,
    completed BOOLEAN DEFAULT FALSE,
    priority VARCHAR(20) DEFAULT 'Medium', -- Assigned by AI Priority Engine
    priority_score FLOAT DEFAULT 50.0,
    deadline VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Task Dependencies Table
CREATE TABLE IF NOT EXISTS task_dependencies (
    id VARCHAR(64) PRIMARY KEY,
    task_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES tasks(id) ON DELETE CASCADE,
    depends_on_task_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES tasks(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Fixed Events Table
CREATE TABLE IF NOT EXISTS events (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    event_start TIMESTAMP NOT NULL,
    event_end TIMESTAMP NOT NULL,
    location VARCHAR(255),
    is_hard_constraint BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Reminders Table
CREATE TABLE IF NOT EXISTS reminders (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    task_id VARCHAR(64) FOREIGN KEY REFERENCES tasks(id) ON DELETE SET NULL,
    reminder_text TEXT NOT NULL,
    remind_at TIMESTAMP NOT NULL,
    is_triggered BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Availability Windows Table
CREATE TABLE IF NOT EXISTS availability (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    day_of_week VARCHAR(20) NOT NULL,
    available_start TIME NOT NULL,
    available_end TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. User Locations & Context Triggers
CREATE TABLE IF NOT EXISTS locations (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    location_name VARCHAR(100) NOT NULL,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Activity Context Table
CREATE TABLE IF NOT EXISTS activity_context (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    current_activity VARCHAR(100) DEFAULT 'Idle',
    current_location VARCHAR(100) DEFAULT 'Home',
    fatigue_level VARCHAR(30) DEFAULT 'Optimal',
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Focus Sessions (Focus Guardian)
CREATE TABLE IF NOT EXISTS focus_sessions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    task_id VARCHAR(64) FOREIGN KEY REFERENCES tasks(id) ON DELETE SET NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    focus_score INT DEFAULT 100,
    distraction_mins INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. Schedule Items Table
CREATE TABLE IF NOT EXISTS schedule_items (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    task_id VARCHAR(64) FOREIGN KEY REFERENCES tasks(id) ON DELETE CASCADE,
    scheduled_start TIME NOT NULL,
    scheduled_end TIME NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 12. Schedule Versions Table
CREATE TABLE IF NOT EXISTS schedule_versions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    version_number INT NOT NULL,
    reason_for_replan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 13. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    type VARCHAR(50) DEFAULT 'ALERT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 14. AI Interactions / Chat History Table
CREATE TABLE IF NOT EXISTS ai_interactions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    user_prompt TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 15. AI Recommendations ("What Now?") Table
CREATE TABLE IF NOT EXISTS ai_recommendations (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    recommended_task_id VARCHAR(64) FOREIGN KEY REFERENCES tasks(id) ON DELETE SET NULL,
    recommendation_text TEXT NOT NULL,
    why_reason TEXT NOT NULL,
    priority_level VARCHAR(20) NOT NULL,
    deadline_risk VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 16. AI Risk Assessments Table
CREATE TABLE IF NOT EXISTS ai_risk_assessments (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    task_id VARCHAR(64) FOREIGN KEY REFERENCES tasks(id) ON DELETE CASCADE,
    risk_level VARCHAR(20) NOT NULL, -- LOW, MEDIUM, HIGH, CRITICAL
    required_work_mins INT NOT NULL,
    available_time_mins INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 17. Productivity Metrics Table
CREATE TABLE IF NOT EXISTS productivity_metrics (
    user_id VARCHAR(64) PRIMARY KEY FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    best_focus_time VARCHAR(50) DEFAULT '09:00 AM - 11:30 AM',
    avg_focus_duration VARCHAR(50) DEFAULT '50 Minutes',
    completion_rate VARCHAR(20) DEFAULT '84.5%',
    most_productive_day VARCHAR(30) DEFAULT 'Wednesday',
    most_productive_category VARCHAR(50) DEFAULT 'Study / Technical',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 18. Automation Rules Table
CREATE TABLE IF NOT EXISTS automation_rules (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    event_trigger VARCHAR(100) NOT NULL, -- TASK_CREATED, EVENT_CREATED, TASK_DELAYED, DEADLINE_APPROACHING
    action_type VARCHAR(100) NOT NULL,
    is_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 19. Automation Events Table
CREATE TABLE IF NOT EXISTS automation_events (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    event_type VARCHAR(100) NOT NULL,
    payload TEXT,
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 20. Tool Execution Logs Table
CREATE TABLE IF NOT EXISTS tool_execution_logs (
    id VARCHAR(64) PRIMARY KEY,
    tool_name VARCHAR(100) NOT NULL,
    arguments TEXT,
    result TEXT,
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 21. Consent Settings Table
CREATE TABLE IF NOT EXISTS consent_settings (
    user_id VARCHAR(64) PRIMARY KEY FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
    location_tracking_consent BOOLEAN DEFAULT TRUE,
    focus_guardian_consent BOOLEAN DEFAULT TRUE,
    ai_analytics_consent BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_tasks_user_date ON tasks(user_id, date);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(user_id, priority);
CREATE INDEX IF NOT EXISTS idx_events_user_time ON events(user_id, event_start, event_end);
CREATE INDEX IF NOT EXISTS idx_reminders_trigger ON reminders(user_id, remind_at, is_triggered);
