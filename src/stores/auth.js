import { defineStore } from 'pinia';

const AUTH_KEY = 'voltz_auth_v1';

function loadAuthFromStorage() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return { user: null, token: null };
    const parsed = JSON.parse(raw);
    return { user: parsed.user ?? null, token: parsed.token ?? null };
  } catch {
    return { user: null, token: null };
  }
}

function persistAuthToStorage(state) {
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ user: state.user, token: state.token }));
  } catch {}
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    ...loadAuthFromStorage(),
    loading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    userName: (state) => state.user?.name ?? 'Guest',
  },
  actions: {
    async signIn(email, password) {
      this.loading = true;
      this.error = null;
      try {
        const { signIn } = await import('../mock/api');
        const result = await signIn(email, password);
        this.user = result.user;
        this.token = result.token;
        persistAuthToStorage(this.$state);
        return true;
      } catch (err) {
        this.error = err?.message ?? 'Sign in failed';
        return false;
      } finally {
        this.loading = false;
      }
    },
    signOut() {
      this.user = null;
      this.token = null;
      persistAuthToStorage(this.$state);
    },
  },
});
