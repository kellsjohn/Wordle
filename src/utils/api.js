function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let mockUser = null;

const mockProducts = [
  {
    id: 1,
    name: 'Voltz Pure Sine Wave Inverter 1.5kVA',
    description: 'Reliable home inverter with pure sine wave output and LCD display.',
    price: 34999,
    imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112e06a409?q=80&w=1200',
    category: 'INVERTER',
  },
  {
    id: 2,
    name: 'Voltz Hybrid Solar Inverter 3kVA',
    description: 'Hybrid inverter with MPPT charge controller and Wi-Fi monitoring.',
    price: 89999,
    imageUrl: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200',
    category: 'INVERTER',
  },
  {
    id: 3,
    name: 'Voltz Smart Water Level Controller',
    description: 'Automatic water level controller with dry-run protection.',
    price: 14999,
    imageUrl: 'https://images.unsplash.com/photo-1570824104453-e8bdf9b2b88d?q=80&w=1200',
    category: 'WATER_CONTROLLER',
  },
  {
    id: 4,
    name: 'Voltz Industrial Water Level Controller',
    description: 'Robust controller for tanks and sump applications, industrial grade.',
    price: 25999,
    imageUrl: 'https://images.unsplash.com/photo-1523246191896-69c7a5e38e61?q=80&w=1200',
    category: 'WATER_CONTROLLER',
  },
];

export const api = {
  async me() {
    await delay(200);
    return mockUser;
  },
  async register(name, email, password) {
    await delay(400);
    if (!email || !password) throw new Error('Email & password required');
    mockUser = { id: 1, name: name || email.split('@')[0], email };
    return mockUser;
  },
  async login(email, password) {
    await delay(300);
    if (!email || !password) throw new Error('Invalid credentials');
    mockUser = { id: 1, name: 'Voltz User', email };
    return mockUser;
  },
  async googleLogin() {
    await delay(300);
    mockUser = { id: 2, name: 'Google User', email: 'googleuser@example.com' };
    return mockUser;
  },
  async logout() {
    await delay(100);
    mockUser = null;
    return { ok: true };
  },
  async listProducts() {
    await delay(300);
    return mockProducts;
  },
  async getProduct(id) {
    await delay(200);
    return mockProducts.find((p) => p.id === Number(id));
  },
  async placeOrder({ items, shipping, contactEmail }) {
    await delay(500);
    if (!mockUser) throw new Error('Not authenticated');
    return {
      id: Math.floor(Math.random() * 100000),
      status: 'PENDING',
      items,
      shipping,
      contactEmail: contactEmail || mockUser.email,
      createdAt: new Date().toISOString(),
    };
  },
  async bookService({ name, email, phone, productType, issueDescription, preferredDate }) {
    await delay(500);
    if (!mockUser) throw new Error('Not authenticated');
    return {
      id: Math.floor(Math.random() * 100000),
      status: 'NEW',
      name,
      email,
      phone,
      productType,
      issueDescription,
      preferredDate,
      createdAt: new Date().toISOString(),
    };
  },
};
