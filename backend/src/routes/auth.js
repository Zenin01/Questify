const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { signup, login, me, googleAuthStart, googleAuthCallback, startOAuth } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', authMiddleware, me);

// Google OAuth endpoints
router.get('/google', googleAuthStart);
router.get('/google/callback', googleAuthCallback);

// Generic placeholders for other providers (Apple, Facebook, X)
router.get('/:provider', startOAuth);

module.exports = router;
