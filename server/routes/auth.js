import { Router } from 'express';
import bcrypt from 'bcryptjs';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { getPrisma } from '../lib/prisma.js';
import { signJwt, setAuthCookie, clearAuthCookie } from '../lib/auth.js';

const router = Router();
const prisma = getPrisma();

// --- Local email/password ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already registered' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { name: name || email.split('@')[0], email, passwordHash, provider: 'LOCAL' } });
    const token = signJwt({ id: user.id, email: user.email, name: user.name });
    setAuthCookie(res, token);
    res.json({ id: user.id, email: user.email, name: user.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.passwordHash) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = signJwt({ id: user.id, email: user.email, name: user.name });
    setAuthCookie(res, token);
    res.json({ id: user.id, email: user.email, name: user.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
});

router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get('/me', async (req, res) => {
  try {
    const token = req.cookies['voltz_jwt'];
    if (!token) return res.json(null);
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString('utf8'));
    const user = await prisma.user.findUnique({ where: { id: payload.id }, select: { id: true, email: true, name: true, image: true } });
    res.json(user);
  } catch (e) {
    res.json(null);
  }
});

// --- Google OAuth (optional if env missing) ---
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const googleCallback = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:4000/api/auth/google/callback';

if (googleClientId && googleClientSecret) {
  passport.use(new GoogleStrategy({
    clientID: googleClientId,
    clientSecret: googleClientSecret,
    callbackURL: googleCallback,
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value;
      const name = profile.displayName || email;
      const image = profile.photos?.[0]?.value;
      let user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        user = await prisma.user.create({ data: { email, name, image, provider: 'GOOGLE' } });
      }
      return done(null, { id: user.id, email: user.email, name: user.name });
    } catch (err) {
      return done(err);
    }
  }));

  router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));
  router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/?auth=failed', session: false }), (req, res) => {
    const user = req.user;
    const token = signJwt({ id: user.id, email: user.email, name: user.name });
    setAuthCookie(res, token);
    res.redirect(process.env.POST_AUTH_REDIRECT || 'http://localhost:5173/');
  });
} else {
  router.get('/google', (_req, res) => res.status(501).json({ error: 'Google OAuth not configured' }));
  router.get('/google/callback', (_req, res) => res.status(501).json({ error: 'Google OAuth not configured' }));
}

export default router;
