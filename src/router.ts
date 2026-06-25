import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/public/Home.vue'),
    meta: { requiresAuth: false, layout: 'public' }
  },
  {
    path: '/produk',
    name: 'catalog',
    component: () => import('@/pages/public/Catalog.vue'),
    meta: { requiresAuth: false, layout: 'public' }
  },
  {
    path: '/pesan',
    name: 'order-form',
    component: () => import('@/pages/public/OrderForm.vue'),
    meta: { requiresAuth: false, layout: 'public' }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/admin/Login.vue'),
    meta: { requiresAuth: false, layout: 'auth' }
  },
  {
    path: '/admin',
    redirect: '/admin/dashboard',
  },
  {
    path: '/admin/dashboard',
    name: 'dashboard',
    component: () => import('@/pages/admin/Dashboard.vue'),
    meta: { requiresAuth: true, layout: 'admin' },
  },
  {
    path: '/admin/products',
    name: 'products',
    component: () => import('@/pages/admin/Products.vue'),
    meta: { requiresAuth: true, layout: 'admin' },
  },
  {
    path: '/admin/orders',
    name: 'orders',
    component: () => import('@/pages/admin/Orders.vue'),
    meta: { requiresAuth: true, layout: 'admin' },
  },
  {
    path: '/admin/customers',
    name: 'customers',
    component: () => import('@/pages/admin/Customers.vue'),
    meta: { requiresAuth: true, layout: 'admin' },
  },
  {
    path: '/admin/inventory',
    name: 'inventory',
    component: () => import('@/pages/admin/Inventory.vue'),
    meta: { requiresAuth: true, layout: 'admin' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/public/NotFound.vue'),
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (!authStore.user && authStore.isAuthenticated === false) {
    try {
      await authStore.getCurrentUser()
    } catch (e) {
      authStore.user = null
    }
  }

  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.path } })
  }

  if (to.name === 'login' && isAuthenticated) {
    return next({ name: 'dashboard' })
  }

  next()
})

export default router
