const rateLimit = require('express-rate-limit');

// Auth routes: strict — 10 attempts per 15 minutes per IP
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many attempts from this IP. Please wait 15 minutes and try again.' },
    skipSuccessfulRequests: true, // don't count successful logins against the limit
});

// Guest access: very strict — 5 per 15 min (prevents ephemeral user spam)
const guestLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many guest sessions created from this IP. Please try again in 15 minutes.' },
});

// Chat: 30 requests per minute per IP
const chatLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Chat rate limit exceeded. Please slow down.' },
});

module.exports = { authLimiter, guestLimiter, chatLimiter };
