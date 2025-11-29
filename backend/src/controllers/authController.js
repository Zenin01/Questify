const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '30d' }
  );
}

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ name, email, passwordHash: hash });
    await user.save();
    const token = signToken(user);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json({ id: user._id, name: user.name, email: user.email });
  } catch (e) {
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
    const token = signToken(user);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Google OAuth 2.0 start: redirect user to Google's consent screen
exports.googleAuthStart = async (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = `${process.env.BASE_URL || 'http://localhost:4001'}/api/auth/google/callback`;

  if (!clientId) {
    return res.status(500).json({ error: 'Google OAuth not configured (missing GOOGLE_CLIENT_ID)' });
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'consent',
  });

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  return res.redirect(authUrl);
};

// Google OAuth 2.0 callback: exchange code for tokens, fetch profile, issue JWT, redirect to frontend
exports.googleAuthCallback = async (req, res) => {
  try {
    const { code } = req.query;
    if (!code) return res.status(400).json({ error: 'Missing authorization code' });

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const backendBase = process.env.BASE_URL || 'http://localhost:4001';
    const redirectUri = `${backendBase}/api/auth/google/callback`;
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    if (!clientId || !clientSecret) {
      return res.status(500).json({ error: 'Google OAuth not configured (missing client id/secret)' });
    }

    // 1) Exchange code for tokens
    const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        code: code.toString(),
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenResp.ok) {
      const errData = await tokenResp.json().catch(() => ({}));
      console.error('Google token error', errData);
      return res.status(500).json({ error: 'Failed to exchange code for tokens' });
    }

    const tokenData = await tokenResp.json();
    const accessToken = tokenData.access_token;

    // 2) Fetch user info
    const userInfoResp = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!userInfoResp.ok) {
      const errData = await userInfoResp.json().catch(() => ({}));
      console.error('Google userinfo error', errData);
      return res.status(500).json({ error: 'Failed to fetch Google profile' });
    }

    const profile = await userInfoResp.json(); // { email, name, given_name, picture, sub, ... }

    if (!profile.email) {
      return res.status(400).json({ error: 'Google did not return an email address' });
    }

    // 3) Find or create user
    let user = await User.findOne({ email: profile.email });
    if (!user) {
      user = new User({
        name: profile.name || profile.given_name || 'Google User',
        email: profile.email,
        passwordHash: await bcrypt.hash(jwt.sign({ sub: profile.sub }, 'google-oauth'), 5),
      });
      await user.save();
    }

    // 4) Issue our JWT and redirect to frontend with token
    const appToken = signToken(user);
    const redirectTo = `${frontendUrl}/oauth-success?provider=google&token=${encodeURIComponent(appToken)}`;
    return res.redirect(redirectTo);
  } catch (e) {
    console.error('googleAuthCallback error', e);
    return res.status(500).json({ error: 'Google OAuth callback failed' });
  }
};

// Generic placeholder for other providers (Apple, Facebook, X)
exports.startOAuth = async (req, res) => {
  const { provider } = req.params;
  return res
    .status(501)
    .json({ error: `OAuth login for provider '${provider}' is not implemented yet on the backend.` });
};
