import { Router } from 'express';
import { getPrisma } from '../lib/prisma.js';
import { requireAuth } from '../lib/auth.js';

const router = Router();
const prisma = getPrisma();

router.post('/', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { items, shipping, contactEmail } = req.body;
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'Items required' });
  try {
    const productIds = items.map(i => i.productId);
    const products = await prisma.product.findMany({ where: { id: { in: productIds } } });
    const productMap = new Map(products.map(p => [p.id, p]));
    const orderItemsData = items.map(i => ({
      productId: i.productId,
      quantity: i.quantity || 1,
      unitPrice: productMap.get(i.productId)?.price || 0,
    }));
    const order = await prisma.order.create({
      data: {
        userId,
        contactEmail: contactEmail || (await prisma.user.findUnique({ where: { id: userId } })).email,
        shippingAddress: shipping?.address || null,
        status: 'PENDING',
        items: { create: orderItemsData },
      },
      include: { items: true },
    });
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Order creation failed' });
  }
});

export default router;
