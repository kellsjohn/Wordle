import { defineStore } from 'pinia';

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null,
  }),
  getters: {
    byId: (state) => (id) => state.products.find((p) => p.id === id),
  },
  actions: {
    async fetchProducts() {
      if (this.products.length) return;
      this.loading = true;
      this.error = null;
      try {
        const { fetchProducts } = await import('../mock/api');
        this.products = await fetchProducts();
      } catch (err) {
        this.error = err?.message ?? 'Failed to load products';
      } finally {
        this.loading = false;
      }
    },
  },
});
