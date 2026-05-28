/**
 * Migration 002 — Set hashed admin password in DB
 * Run: node migrations/002_set_admin_password.js [newPassword]
 * Default password: SRM@Admin2025
 */
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: './backend/.env' });

const password = process.argv[2] || 'SRM@Admin2025';

async function run() {
    const conn = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

    try {
        const hash = await bcrypt.hash(password, 12);
        // Update all admin users to use this hash
        const [result] = await conn.execute(
            "UPDATE users SET password_hash = ? WHERE role = 'admin'",
            [hash]
        );

        if (result.affectedRows === 0) {
            // Insert a default admin if none exists
            await conn.execute(
                "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
                ['Admin', 'admin@srmist.edu.in', hash, 'admin']
            );
            console.log('Created admin user: admin@srmist.edu.in');
        } else {
            console.log(`Updated ${result.affectedRows} admin user(s).`);
        }

        console.log(`Password set to: ${password}`);
        console.log('Done. Update ADMIN_USERNAME in backend/.env if needed.');
    } finally {
        await conn.end();
    }
}

run().catch(console.error);
