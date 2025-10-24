import { PrismaClient, ProductCategory } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: 'Voltz Pure Sine Wave Inverter 1.5kVA',
      description: 'Reliable home inverter with pure sine wave output and LCD display.',
      price: 34999,
      imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112e06a409?q=80&w=1200',
      category: 'INVERTER',
    },
    {
      name: 'Voltz Hybrid Solar Inverter 3kVA',
      description: 'Hybrid inverter with MPPT charge controller and Wi-Fi monitoring.',
      price: 89999,
      imageUrl: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200',
      category: 'INVERTER',
    },
    {
      name: 'Voltz Smart Water Level Controller',
      description: 'Automatic water level controller with dry-run protection.',
      price: 14999,
      imageUrl: 'https://images.unsplash.com/photo-1570824104453-e8bdf9b2b88d?q=80&w=1200',
      category: 'WATER_CONTROLLER',
    },
    {
      name: 'Voltz Industrial Water Level Controller',
      description: 'Robust controller for tanks and sump applications, industrial grade.',
      price: 25999,
      imageUrl: 'https://images.unsplash.com/photo-1523246191896-69c7a5e38e61?q=80&w=1200',
      category: 'WATER_CONTROLLER',
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { name: p.name },
      update: {},
      create: {
        name: p.name,
        description: p.description,
        price: p.price,
        imageUrl: p.imageUrl,
        category: p.category,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('Seeded products');
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
