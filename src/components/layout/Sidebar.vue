<template>
  <aside :class="[
    'fixed md:relative left-0 top-0 h-screen bg-white transition-transform duration-300 z-30',
    isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
    'w-64 flex flex-col border-r border-orange-100 shadow-sm'
  ]">
    <!-- Close Button (Mobile) -->
    <button
      @click="$emit('close')"
      class="md:hidden absolute top-4 right-4 p-2 hover:bg-orange-50 rounded-lg text-gray-500"
    >
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <!-- Logo -->
    <div class="p-6 border-b border-orange-100">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-black text-lg shadow-md">
          D
        </div>
        <div>
          <h1 class="font-black text-gray-800 leading-tight">Dimsum Mamak</h1>
          <p class="text-xs text-orange-500 font-semibold tracking-wide">ADMIN PANEL</p>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto p-4 space-y-1">
      <p class="px-3 pb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Menu</p>
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all',
          isActive(item.path)
            ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-md shadow-orange-200'
            : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
        ]"
        @click="$emit('close')"
      >
        <span class="w-5 h-5 flex-shrink-0" v-html="item.icon"></span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- User Info -->
    <div class="p-4 border-t border-orange-100">
      <div class="flex items-center gap-3 p-2 rounded-xl bg-orange-50">
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center font-bold text-white shadow-sm">
          {{ userInitial }}
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-gray-800 truncate">{{ userName }}</p>
          <p class="text-xs text-orange-500 font-medium capitalize">{{ userRole }}</p>
        </div>
      </div>
      <button
        @click="handleLogout"
        class="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Keluar
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { user, logout } = useAuth()

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const userName = computed(() => user.value?.user_metadata?.full_name || user.value?.email?.split('@')[0] || 'Admin')
const userRole = computed(() => user.value?.app_metadata?.role || 'owner')
const userInitial = computed(() => userName.value[0]?.toUpperCase() || 'A')

// Inline SVG icons (primeicons tidak ter-load, jadi pakai SVG agar pasti tampil)
const menuItems = [
  {
    label: 'Dashboard',
    path: '/admin/dashboard',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',
  },
  {
    label: 'Produk',
    path: '/admin/products',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',
  },
  {
    label: 'Inventory',
    path: '/admin/inventory',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>',
  },
  {
    label: 'Pesanan',
    path: '/admin/orders',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
  },
  {
    label: 'Pelanggan',
    path: '/admin/customers',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-2.13a4 4 0 10-4-4 4 4 0 004 4zm6 0a4 4 0 00-3-3.87"/></svg>',
  },
]

function isActive(path: string) {
  return route.path === path || route.path.startsWith(path + '/')
}

async function handleLogout() {
  emit('close')
  await logout()
  router.push('/login')
}
</script>
