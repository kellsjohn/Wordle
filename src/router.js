import { createRouter, createWebHistory } from 'vue-router';

const Home = () => import('./views/Home.vue');
const Products = () => import('./views/Products.vue');
const ProductDetail = () => import('./views/ProductDetail.vue');
const SignIn = () => import('./views/SignIn.vue');
const SignUp = () => import('./views/SignUp.vue');
const Cart = () => import('./views/Cart.vue');
const Checkout = () => import('./views/Checkout.vue');
const Service = () => import('./views/Service.vue');

import { useAuthStore } from './stores/auth';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home, meta: { title: 'Voltz' } },
    { path: '/products', name: 'products', component: Products },
    { path: '/products/:id', name: 'product', component: ProductDetail },
    { path: '/signin', name: 'signin', component: SignIn },
    { path: '/signup', name: 'signup', component: SignUp },
    { path: '/cart', name: 'cart', component: Cart },
    { path: '/checkout', name: 'checkout', component: Checkout, meta: { requiresAuth: true } },
    { path: '/service', name: 'service', component: Service, meta: { requiresAuth: true } },
  ],
});

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title;
});

router.beforeEach(async (to, _from, next) => {
  const auth = useAuthStore();
  if (auth.user === null && !auth.loading) {
    await auth.loadMe();
  }
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'signin', query: { redirect: to.fullPath } });
  }
  next();
});
