import { defineStore } from 'pinia';

const CART_KEY = 'voltz_cart_v1';

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {}
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadCart(), // [{ id, name, price, qty }]
  }),
  getters: {
    count: (state) => state.items.reduce((sum, it) => sum + it.qty, 0),
    subtotal: (state) => state.items.reduce((sum, it) => sum + it.price * it.qty, 0),
    hasItems: (state) => state.items.length > 0,
  },
  actions: {
    add(product, qty = 1) {
      const existing = this.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty += qty;
      } else {
        this.items.push({ id: product.id, name: product.name, price: product.price, qty });
      }
      saveCart(this.items);
    },
    updateQty(id, qty) {
      const item = this.items.find((i) => i.id === id);
      if (!item) return;
      item.qty = Math.max(1, qty);
      saveCart(this.items);
    },
    remove(id) {
      this.items = this.items.filter((i) => i.id !== id);
      saveCart(this.items);
    },
    clear() {
      this.items = [];
      saveCart(this.items);
    },
  },
});
