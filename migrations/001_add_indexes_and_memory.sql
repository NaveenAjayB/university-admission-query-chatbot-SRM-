-- Migration 001: Performance indexes + conversation memory table
-- Compatible with MySQL 5.7+ and 8.x
-- Run: Get-Content migrations\001_add_indexes_and_memory.sql | mysql -u root -p<pass> university_admission_db

USE university_admission_db;

-- ─────────────────────────────────────────────
-- 1. Helper procedure to add indexes safely
-- ─────────────────────────────────────────────
DROP PROCEDURE IF EXISTS add_index_safe;

DELIMITER $$
CREATE PROCEDURE add_index_safe(
    IN p_table  VARCHAR(64),
    IN p_index  VARCHAR(64),
    IN p_cols   VARCHAR(255)
)
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.STATISTICS
        WHERE table_schema = DATABASE()
          AND table_name   = p_table
          AND index_name   = p_index
    ) THEN
        SET @sql = CONCAT('CREATE INDEX `', p_index, '` ON `', p_table, '` (', p_cols, ')');
        PREPARE stmt FROM @sql;
        EXECUTE stmt;
        DEALLOCATE PREPARE stmt;
    END IF;
END $$
DELIMITER ;

-- ─────────────────────────────────────────────
-- 2. Add indexes on existing tables
-- ─────────────────────────────────────────────

CALL add_index_safe('users',              'idx_users_role',            'role');
CALL add_index_safe('users',              'idx_users_register_number', 'register_number');
CALL add_index_safe('activity_history',   'idx_activity_user_id',      'user_id');
CALL add_index_safe('activity_history',   'idx_activity_timestamp',    'timestamp');
CALL add_index_safe('activity_history',   'idx_activity_user_time',    'user_id, timestamp');
CALL add_index_safe('activity_history',   'idx_activity_type',         'action_type(50)');
CALL add_index_safe('login_logs',         'idx_login_user_id',         'user_id');
CALL add_index_safe('login_logs',         'idx_login_time',            'login_time');
CALL add_index_safe('hostel_allocations', 'idx_hostel_alloc_user',     'user_id');
CALL add_index_safe('courses',            'idx_courses_dept',          'department_id');
CALL add_index_safe('allowed_students',   'idx_allowed_reg_no',        'register_number');

-- ─────────────────────────────────────────────
-- 3. Conversation memory table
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
    INDEX idx_mem_user_time    (user_id, created_at),
    INDEX idx_mem_user_session (user_id, session_id),
    FULLTEXT INDEX ft_mem_content (content)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- 4. Auto-purge event for guest memory (7 days)
-- ─────────────────────────────────────────────
DROP EVENT IF EXISTS purge_guest_memory;
CREATE EVENT purge_guest_memory
ON SCHEDULE EVERY 1 DAY
DO
  DELETE cm FROM conversation_memory cm
  JOIN users u ON u.id = cm.user_id
  WHERE u.role = 'general'
    AND cm.created_at < NOW() - INTERVAL 7 DAY;

-- Cleanup helper procedure
DROP PROCEDURE IF EXISTS add_index_safe;

SELECT 'Migration 001 complete.' AS status;
