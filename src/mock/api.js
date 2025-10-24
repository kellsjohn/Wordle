// Simple mock API with delay to simulate network

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function signIn(email, _password) {
  await delay(500);
  // Accept any credentials for mock
  return {
    user: { name: email.split('@')[0] || 'User', email },
    token: 'mock-token-' + Math.random().toString(36).slice(2, 10),
  };
}

export async function fetchProducts() {
  await delay(400);
  return [
    {
      id: 'inverter-1',
      name: 'Voltz Smart Inverter 2.5kVA',
      category: 'Inverter',
      price: 399.0,
      rating: 4.7,
      shortDescription: 'Efficient power backup with smart monitoring.',
      description:
        'The Voltz Smart Inverter provides reliable backup power with intelligent load management, pure sine wave output, and app-based monitoring for home and office.',
    },
    {
      id: 'wlc-1',
      name: 'Voltz Water Level Controller Pro',
      category: 'Water Level Controller',
      price: 129.0,
      rating: 4.5,
      shortDescription: 'Automated tank water level monitoring and control.',
      description:
        'Automate your water tank management with dry-run protection, overflow alerts, and multi-tank support. Easy installation with robust sensors included.',
    },
  ];
}

export async function placeOrder(order) {
  await delay(700);
  // Return a mock order id
  const id = 'VOLTZ-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  return { orderId: id, receivedAt: new Date().toISOString(), echo: order };
}
