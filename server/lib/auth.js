import jwt from 'jsonwebtoken';

const JWT_COOKIE_NAME = 'voltz_jwt';
const JWT_EXPIRY_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function signJwt(payload) {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  return jwt.sign(payload, secret, { expiresIn: JWT_EXPIRY_SECONDS });
}

export function verifyJwt(token) {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  return jwt.verify(token, secret);
}

export function setAuthCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie(JWT_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: JWT_EXPIRY_SECONDS * 1000,
    path: '/',
  });
}

export function clearAuthCookie(res) {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(JWT_COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
  });
}

export function requireAuth(req, res, next) {
  try {
    const token = req.cookies[JWT_COOKIE_NAME];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const payload = verifyJwt(token);
    req.user = payload;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized' });
  }
}
