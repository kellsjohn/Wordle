import { defineStore } from 'pinia';
import { api } from '../utils/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.user,
  },
  actions: {
    async loadMe() {
      this.loading = true;
      try {
        this.user = await api.me();
      } finally {
        this.loading = false;
      }
    },
    async signIn({ email, password }) {
      this.loading = true;
      this.error = null;
      try {
        this.user = await api.login(email, password);
      } catch (e) {
        this.error = e.message || 'Sign in failed';
        throw e;
      } finally {
        this.loading = false;
      }
    },
    async signUp({ name, email, password }) {
      this.loading = true;
      this.error = null;
      try {
        this.user = await api.register(name, email, password);
      } catch (e) {
        this.error = e.message || 'Sign up failed';
        throw e;
      } finally {
        this.loading = false;
      }
    },
    async signOut() {
      await api.logout();
      this.user = null;
    },
    async googleSignIn() {
      this.loading = true;
      try {
        this.user = await api.googleLogin();
      } finally {
        this.loading = false;
      }
    },
  },
});
