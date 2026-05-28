-- Migration 001: Performance indexes + conversation memory table
-- Run once: mysql -u root -p university_admission_db < migrations/001_add_indexes_and_memory.sql

USE university_admission_db;

-- ─────────────────────────────────────────────
-- 1. Indexes on existing tables
-- ─────────────────────────────────────────────

-- users: speed up role-based queries and register-number lookups
CREATE INDEX IF NOT EXISTS idx_users_role            ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_register_number ON users(register_number);

-- activity_history: fast per-user retrieval ordered by time
CREATE INDEX IF NOT EXISTS idx_activity_user_id   ON activity_history(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_timestamp  ON activity_history(timestamp);
CREATE INDEX IF NOT EXISTS idx_activity_user_time  ON activity_history(user_id, timestamp);
CREATE INDEX IF NOT EXISTS idx_activity_type       ON activity_history(action_type);

-- login_logs: fast per-user login history
CREATE INDEX IF NOT EXISTS idx_login_user_id  ON login_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_login_time     ON login_logs(login_time);

-- hostel_allocations: fast lookup of a user's allocation
CREATE INDEX IF NOT EXISTS idx_hostel_alloc_user ON hostel_allocations(user_id);

-- courses: join optimisation
CREATE INDEX IF NOT EXISTS idx_courses_dept ON courses(department_id);

-- allowed_students: lookup by register_number
CREATE INDEX IF NOT EXISTS idx_allowed_reg_no ON allowed_students(register_number);

-- ─────────────────────────────────────────────
-- 2. Conversation memory table
--    Stores every user+assistant turn so the AI
--    can recall what a user has asked before.
-- ─────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS conversation_memory (
    id             INT           PRIMARY KEY AUTO_INCREMENT,
    user_id        INT           NOT NULL,
    session_id     VARCHAR(64)   DEFAULT NULL,
    role           ENUM('user', 'assistant') NOT NULL,
    content        TEXT          NOT NULL,
    topic_keywords JSON          DEFAULT NULL,
    created_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    -- retrieve last N turns for a user efficiently
    INDEX idx_mem_user_time    (user_id, created_at),
    -- retrieve by session
    INDEX idx_mem_user_session (user_id, session_id),
    -- full-text search across all messages for semantic recall
    FULLTEXT INDEX ft_mem_content (content)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- 3. Optional: auto-purge old guest memory
--    Keeps the table lean; guest turns older than
--    7 days are not useful.
-- ─────────────────────────────────────────────

CREATE EVENT IF NOT EXISTS purge_guest_memory
ON SCHEDULE EVERY 1 DAY
DO
  DELETE cm FROM conversation_memory cm
  JOIN users u ON u.id = cm.user_id
  WHERE u.role = 'general'
    AND cm.created_at < NOW() - INTERVAL 7 DAY;
