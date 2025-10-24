import { defineStore } from 'pinia';
import { api } from '../utils/api';

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
  }),
  actions: {
    async fetchAll() {
      this.loading = true;
      try {
        this.products = await api.listProducts();
      } finally {
        this.loading = false;
      }
    },
    async fetchOne(id) {
      if (!this.products.length) await this.fetchAll();
      return this.products.find((p) => p.id === Number(id));
    },
  },
});
