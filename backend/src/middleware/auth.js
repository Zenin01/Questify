const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Prefer Authorization header, but fall back to httpOnly cookie "auth_token"
  const auth = req.header('Authorization');
  let token;

  if (auth && /^Bearer\s+/i.test(auth)) {
    token = auth.replace(/^Bearer\s+/i, '');
  } else if (req.cookies && req.cookies.auth_token) {
    token = req.cookies.auth_token;
  }

  if (!token) return res.status(401).json({ error: 'Missing token' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = payload;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};
