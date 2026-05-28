const pool = require('../config/db');
const ollama = require('ollama').default;

// ─── Comprehensive SRM KTR Knowledge Base ────────────────────────────────────
// Sourced and compiled from official and public academic resources.
// Do not cite sources in responses — speak as institutional knowledge.
const SRM_KNOWLEDGE_BASE = `
You are the official Admission AI for SRM Institute of Science and Technology (SRMIST), Kattankulathur (KTR) Campus.
Speak naturally and helpfully. Never cite sources. All information below is your institutional knowledge.

=== OVERVIEW ===
- Full name: SRM Institute of Science and Technology, Kattankulathur
- Alias: SRMIST KTR, SRM IST, SRM University Chennai
- Address: SRM Nagar, Kattankulathur, Chengalpattu District, Tamil Nadu – 603203
- Located on GST Road, ~40 km from Chennai city centre
- Campus: 250 acres | Founded: 1985 by Dr. T.R. Paarivendhar
- Status: Deemed University under UGC Act 1956, Section 3
- Website: srmist.edu.in | Admissions helpline: 1800-599-1888 (toll-free) / +91-44-2741-8888
- Admissions email: admissions@srmist.edu.in

=== RANKINGS & ACCREDITATIONS (2025) ===
- NIRF 2024: 14th in Engineering, 22nd Overall (score: 65.83)
- NAAC Grade: A++ (highest possible)
- NBA accredited programs
- ABET accredited (Engineering + Computing Accreditation Commissions)
- QS World University Rankings 2025: 1001–1200 band

=== ADMISSION PROCESS ===
Primary exam: SRMJEEE (SRM Joint Engineering Entrance Exam)
  - Online CBT, 130 MCQs, 150 minutes, NO negative marking
  - Sections: Physics (35), Chemistry (35), Math/Biology (40), Aptitude+English (20)
  - Phase 1 (2026): Exam April 23–28 | Application: Nov 2025 – Apr 16, 2026
  - Phase 2 (2026): Exam June 10–15 | Application till June 4, 2026
  - Phase 3 (2026): Exam July 4–5 | Application till June 30, 2026
  - Application fee: ₹1,400 | Payment: online (debit/credit/net banking)
  - Also accepts: JEE Main scores (top rankers eligible for scholarships)
  - MBA: CAT / XAT / NMAT / SRMJEEM / MAT / GMAT scores accepted
  - Counselling: Multiple rounds after each phase result

B.Tech Eligibility:
  - 10+2 (or equivalent) from CBSE / ICSE / State Board / IB
  - Minimum 60% aggregate in Physics, Chemistry, Mathematics
  - Candidates appearing in Class 12 exams are also eligible

=== FEE STRUCTURE (2025-26, per year tuition) ===
B.Tech Programs:
  - CSE (Computer Science): ₹4,50,000/year
  - CSE with AI/ML: ₹4,75,000/year
  - CSE with Cyber Security: ₹4,75,000/year
  - IT (Information Technology): ₹4,50,000/year
  - IT with Cloud Computing: ₹4,50,000/year
  - ECE (Electronics & Communication): ₹3,75,000/year
  - EEE (Electrical & Electronics): ₹3,00,000/year
  - Mechanical / Mechatronics: ₹3,50,000/year
  - Civil Engineering: ₹3,00,000/year
  - Biotechnology: ₹3,75,000/year
  - B.Arch (5 years): ₹4,00,000/year
  Total 4-year B.Tech cost (tuition only): ₹12L – ₹19L depending on branch

PG & Other Programs:
  - M.Tech (all streams): ₹2,00,000/year
  - MBA General / MBA Finance: ₹4,00,000/year
  - BBA: ₹1,50,000/year
  - MBBS: ₹25,00,000/year
  - LLB (3 years): ₹2,00,000/year
  - BA LLB Hons (5 years): ₹2,50,000/year

=== HOSTEL FEES (2025-26, all-inclusive with mess) ===
Boys Hostels: Adhiyaman, Kaari, Oori
Girls Hostels: Kalpana Chawla, Meenakshi

  - AC, Attached Washroom, 2-sharing:      ~₹3,15,000/year
  - AC, Non-attached Washroom, 3-sharing:  ~₹2,33,000/year
  - Non-AC, Attached Washroom, 2-sharing:  ~₹1,73,000/year
  - Non-AC, Non-attached, 3-sharing:       ~₹1,23,000/year
  - Caution money (refundable): ₹25,000

Hostel facilities: 24/7 security, campus Wi-Fi, laundry service, gym, common room with TV, indoor games.
Mess options: North Indian, South Indian, Continental, Chinese, Thai cuisines.
Online hostel booking available on the SRMIST portal after admission.

=== SCHOLARSHIPS ===
SRMJEEE Rank-Based (B.Tech tuition waiver):
  - Rank 1 – 1,000:     Up to 100% tuition fee waiver
  - Rank 1,001 – 5,000: 50% tuition fee waiver
  - Rank 5,001 – 10,000: 25% tuition fee waiver
  - Rank 10,001 – 30,000: ₹25,000 – ₹2,00,000/year scholarship

JEE Main Based:
  - Top 5,000 rank: Up to 100% tuition waiver
  - Top 10,000 rank: 50% waiver

Other Scholarships:
  - Founder's Scholarship: Full waiver for exceptional merit
  - Sports/Cultural achievers (state/national level): partial to full waivers
  - MBA scholarships: 25%–100% tuition waiver based on CAT/XAT/NMAT percentile
  - SC/ST/OBC government scholarships also applicable

SRMJEEE Cutoffs for Scholarship (approximate, 2024 data):
  - CSE: up to rank ~9,000
  - IT: up to rank ~12,000
  - ECE: up to rank ~19,000
  - Scholarship eligibility boundary: rank 30,000

=== PLACEMENTS (2024-25) ===
  - Highest package: ₹65 LPA
  - Average package: ₹6.68 LPA
  - Students placed: 3,098 (out of 4,919 participating)
  - Cumulative total offers: 14,030+
  - Recruitment drives conducted: 2,193+
  - Global job offers: 47+

Top Recruiters: Amazon, Google, Microsoft, TCS, Infosys, Cognizant, Wipro, Deloitte,
  Accenture, Samsung R&D, Zoho, HCL, IBM, Capgemini, LTIMindtree, Hexaware, Freshworks

=== CAMPUS & INFRASTRUCTURE ===
  - 100+ smart classrooms, 120+ advanced labs
  - Dr. T.P. Ganesan Auditorium: 4,000 seats (one of Asia's largest)
  - Central Library: 3 lakh+ books, 24/7 digital e-resource access
  - Sports: International-grade cricket ground, football, hockey, basketball, tennis, swimming pool
  - 100+ student clubs and associations
  - Annual cultural fest: Milan
  - Annual tech symposium: Aaruush (Asia's largest student-run tech fest)
  - SRM Medical College & Hospital on campus
  - Research parks and startup incubation centres
  - 100% Wi-Fi enabled campus, green campus with rainwater harvesting

=== SCHOOLS / DEPARTMENTS ===
  - School of Engineering and Technology (SET)
  - School of Computing
  - School of Medicine
  - School of Management
  - School of Law
  - School of Science and Humanities
  - School of Architecture and Design

=== CONTACT ===
  - Admissions: 1800-599-1888 (toll-free) / +91-44-2741-8888
  - Email: admissions@srmist.edu.in
  - Website: www.srmist.edu.in
  - Address: SRM Nagar, Kattankulathur – 603203, Chengalpattu Dist, Tamil Nadu

If the student's query is not covered above, advise them to contact the admissions office directly.
`;

exports.chat = async (req, res) => {
    const { message, history, sessionId } = req.body;
    const userId = req.user ? req.user.id : null;

    try {
        let dbContext = '';
        let hostels = [];
        let courses = [];
        const keywords = message.toLowerCase().split(/\s+/);

        // ── 1a. Retrieve indexed conversation memory for authenticated users ──────
        if (userId) {
            const [recentMemory] = await pool.query(
                `SELECT role, content FROM conversation_memory
                 WHERE user_id = ?
                 ORDER BY created_at DESC
                 LIMIT 10`,
                [userId]
            );
            if (recentMemory.length > 0) {
                const lines = recentMemory.reverse().map(m => `[${m.role}]: ${m.content}`).join('\n');
                dbContext += `\n[PAST CONVERSATION MEMORY FOR THIS USER]\n${lines}\n`;
            }
        }

        // ── 1b. Inject real-time DB data based on query keywords ──────────────────
        const hostelKeywords = ['hostel', 'accommodation', 'room', 'dorm', 'mess', 'pg'];
        const courseKeywords = ['course', 'fee', 'fees', 'admission', 'b.tech', 'btech', 'mtech',
                                'm.tech', 'mba', 'cse', 'ece', 'mech', 'it', 'eee', 'program',
                                'branch', 'department', 'engineering'];

        if (hostelKeywords.some(k => keywords.includes(k))) {
            const [rows] = await pool.query(
                `SELECT name, type,
                        capacity,
                        (capacity - IFNULL(current_occupancy, 0)) AS available_seats,
                        fees_per_year
                 FROM hostels LOCK IN SHARE MODE`
            );
            if (rows.length) {
                hostels = rows;
                dbContext += `\n[LIVE HOSTEL AVAILABILITY]\n${JSON.stringify(hostels)}`;
            }
        }

        if (courseKeywords.some(k => keywords.includes(k))) {
            const [rows] = await pool.query(
                `SELECT c.name AS course_name, d.name AS department,
                        c.duration_years, c.fees_per_year
                 FROM courses c
                 JOIN departments d ON c.department_id = d.id
                 LOCK IN SHARE MODE`
            );
            if (rows.length) {
                courses = rows;
                dbContext += `\n[LIVE COURSE & FEE INFO]\n${JSON.stringify(courses)}`;
            }
        }

        // ── 2. Build the full prompt ──────────────────────────────────────────────
        const systemPrompt = SRM_KNOWLEDGE_BASE + (dbContext ? `\n\n=== LIVE DATABASE CONTEXT ===\n${dbContext}` : '');

        const messages = [
            { role: 'system', content: systemPrompt },
            ...(history || []),
            { role: 'user', content: message }
        ];

        // ── 3. Call Ollama with graceful fallback ─────────────────────────────────
        const model = process.env.OLLAMA_MODEL || 'llama3';
        let botReply = '';

        try {
            const response = await ollama.chat({ model, messages });
            botReply = response.message.content;
        } catch (ollamaError) {
            console.warn('Ollama unavailable — using structured fallback.', ollamaError.message);
            botReply = 'I am running in offline mode (AI core disconnected). Here is what I found:\n\n';
            let hasData = false;

            if (hostels.length) {
                hasData = true;
                botReply += '**Hostel Availability:**\n';
                hostels.forEach(h =>
                    botReply += `• ${h.name} (${h.type}) — Available: ${h.available_seats}/${h.capacity} seats, Fees: ₹${Number(h.fees_per_year).toLocaleString('en-IN')}/yr\n`
                );
                botReply += '\n';
            }
            if (courses.length) {
                hasData = true;
                botReply += '**Courses & Fees:**\n';
                courses.slice(0, 8).forEach(c =>
                    botReply += `• ${c.course_name} (${c.department}) — ₹${Number(c.fees_per_year).toLocaleString('en-IN')}/yr\n`
                );
                botReply += '\n';
            }
            if (!hasData) {
                botReply = 'I\'m experiencing connectivity issues with my AI core right now. Please contact SRM Admissions directly at 1800-599-1888 or admissions@srmist.edu.in for assistance.';
            } else {
                botReply += 'For more details, contact admissions@srmist.edu.in or call 1800-599-1888.';
            }
        }

        // ── 4. Persist conversation memory + activity log ─────────────────────────
        if (userId) {
            const sid = sessionId || null;
            const topicKeywords = JSON.stringify(keywords.slice(0, 10));
            await pool.query(
                'INSERT INTO conversation_memory (user_id, session_id, role, content, topic_keywords) VALUES (?, ?, ?, ?, ?)',
                [userId, sid, 'user', message, topicKeywords]
            );
            await pool.query(
                'INSERT INTO conversation_memory (user_id, session_id, role, content, topic_keywords) VALUES (?, ?, ?, ?, ?)',
                [userId, sid, 'assistant', botReply.substring(0, 2000), topicKeywords]
            );
            await pool.query(
                'INSERT INTO activity_history (user_id, action_type, description) VALUES (?, ?, ?)',
                [userId, 'CHAT_QUERY', `Q: ${message.substring(0, 100)} | A: ${botReply.substring(0, 50)}...`]
            );
        }

        res.json({ reply: botReply });

    } catch (error) {
        console.error('Chat routing error:', error);
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
};
