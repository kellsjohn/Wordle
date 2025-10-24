import { defineStore } from 'pinia';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [], // { product, quantity }
  }),
  getters: {
    count: (state) => state.items.reduce((sum, i) => sum + i.quantity, 0),
    totalCents: (state) => state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  },
  actions: {
    add(product, quantity = 1) {
      const existing = this.items.find((i) => i.product.id === product.id);
      if (existing) existing.quantity += quantity;
      else this.items.push({ product, quantity });
    },
    remove(productId) {
      this.items = this.items.filter((i) => i.product.id !== productId);
    },
    setQuantity(productId, quantity) {
      const found = this.items.find((i) => i.product.id === productId);
      if (found) found.quantity = quantity;
    },
    clear() {
      this.items = [];
    },
  },
});
