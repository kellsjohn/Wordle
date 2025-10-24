import { createRouter, createWebHistory } from 'vue-router';

const SignIn = () => import('../views/SignIn.vue');
const Products = () => import('../views/Products.vue');
const Cart = () => import('../views/Cart.vue');
const Checkout = () => import('../views/Checkout.vue');
const Success = () => import('../views/Success.vue');

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/products' },
    { path: '/signin', name: 'signin', component: SignIn, meta: { guestOnly: true } },
    { path: '/products', name: 'products', component: Products, meta: { requiresAuth: true } },
    { path: '/cart', name: 'cart', component: Cart, meta: { requiresAuth: true } },
    { path: '/checkout', name: 'checkout', component: Checkout, meta: { requiresAuth: true } },
    { path: '/success', name: 'success', component: Success, meta: { requiresAuth: true } },
    { path: '/:pathMatch(.*)*', redirect: '/products' },
  ],
});

// Auth guard leveraging Pinia store
router.beforeEach(async (to, _from, next) => {
  const { useAuthStore } = await import('../stores/auth');
  const auth = useAuthStore();

  if (to.meta?.requiresAuth && !auth.isAuthenticated) {
    next({ path: '/signin', query: { redirect: to.fullPath } });
    return;
  }
  if (to.meta?.guestOnly && auth.isAuthenticated) {
    next('/products');
    return;
  }
  next();
});

export default router;
