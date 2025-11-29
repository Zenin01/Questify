const crypto = require('crypto');

// Very simple double-submit CSRF protection.
// Enabled only when process.env.CSRF_ENABLED === 'true'.
// For real production use, you should tighten this further and integrate with your frontend fetch layer.

module.exports = function csrf(req, res, next) {
  if (process.env.CSRF_ENABLED !== 'true') return next();

  const safeMethods = ['GET', 'HEAD', 'OPTIONS'];
  if (safeMethods.includes(req.method)) {
    // For safe methods, ensure a CSRF cookie exists
    if (!req.cookies || !req.cookies.csrf_token) {
      const token = crypto.randomBytes(24).toString('hex');
      const isProd = process.env.NODE_ENV === 'production';
      res.cookie('csrf_token', token, {
        httpOnly: false,
        secure: isProd,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000,
      });
    }
    return next();
  }

  const headerToken = req.headers['x-csrf-token'];
  const cookieToken = req.cookies && req.cookies.csrf_token;

  if (!headerToken || !cookieToken || headerToken !== cookieToken) {
    return res.status(403).json({ error: 'CSRF token mismatch' });
  }

  return next();
};
