const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const passport = require('passport');
const cookieSession = require('cookie-session');
const { authLimiter, guestLimiter, chatLimiter } = require('./middleware/rateLimiter');
const { sanitizeMiddleware } = require('./middleware/sanitize');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));

app.use(cookieSession({
    name: 'session',
    keys: [process.env.SESSION_SECRET || 'secret'],
    maxAge: 24 * 60 * 60 * 1000
}));

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
    res.send('UNIVERSITY ADMISSION QUERY.AI API is running');
});

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const studentRoutes = require('./routes/studentRoutes');
const generalRoutes = require('./routes/generalRoutes');
const chatRoutes = require('./routes/chatRoutes');

// Rate-limited auth routes
app.use('/api/auth', authLimiter, authRoutes);

// Extra strict limit on the guest-access endpoint
app.use('/api/auth/general-access', guestLimiter);

// Chat with input sanitization + rate limiting
app.use('/api/chat', chatLimiter, sanitizeMiddleware, chatRoutes);

app.use('/api/admin', adminRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/general', generalRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
