const MAX_MESSAGE_LENGTH = 2000;

// Strip HTML tags and limit length — applied to all chat input before DB storage or LLM
function sanitizeMessage(text) {
    if (typeof text !== 'string') return '';
    return text
        .replace(/<[^>]*>/g, '')          // strip HTML tags
        .replace(/&[a-z]+;/gi, ' ')       // decode common HTML entities to space
        .replace(/[^\x20-\x7E -￿]/g, '') // remove non-printable ASCII
        .trim()
        .substring(0, MAX_MESSAGE_LENGTH);
}

// Express middleware — sanitizes req.body.message in place
function sanitizeMiddleware(req, res, next) {
    if (req.body && typeof req.body.message === 'string') {
        req.body.message = sanitizeMessage(req.body.message);
        if (!req.body.message) {
            return res.status(400).json({ message: 'Message cannot be empty.' });
        }
    }
    next();
}

module.exports = { sanitizeMessage, sanitizeMiddleware };
