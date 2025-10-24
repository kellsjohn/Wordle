import { Router } from 'express';
import { getPrisma } from '../lib/prisma.js';
import { requireAuth } from '../lib/auth.js';

const router = Router();
const prisma = getPrisma();

router.post('/', requireAuth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email, phone, productType, issueDescription, preferredDate } = req.body;
    if (!name || !email || !productType) return res.status(400).json({ error: 'Missing required fields' });
    const booking = await prisma.serviceBooking.create({
      data: {
        userId,
        name,
        email,
        phone: phone || null,
        productType,
        issueDescription: issueDescription || null,
        preferredDate: preferredDate ? new Date(preferredDate) : null,
        status: 'NEW',
      },
    });
    res.json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Booking failed' });
  }
});

export default router;
