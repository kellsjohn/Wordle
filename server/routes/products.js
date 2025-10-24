import { Router } from 'express';
import { getPrisma } from '../lib/prisma.js';

const router = Router();
const prisma = getPrisma();

router.get('/', async (_req, res) => {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'asc' } });
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

export default router;
