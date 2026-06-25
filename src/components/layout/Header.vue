<template>
  <header class="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header Main -->
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex-shrink-0 hover:opacity-80 transition-opacity">
          <img
            src="@/assets/images/logo.png"
            alt="Dimsum Mamak Chay Logo"
            class="h-12 w-auto"
          />
        </RouterLink>

        <!-- Desktop Navigation (Hidden on Mobile) -->
        <nav v-if="!isAdmin" class="hidden md:flex items-center gap-8 flex-1 justify-center px-8">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="text-gray-600 hover:text-orange-600 font-medium transition-colors whitespace-nowrap"
            active-class="text-orange-600 border-b-2 border-orange-600"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <!-- Right Side: Desktop User Menu + Mobile Burger -->
        <div class="flex items-center gap-4 ml-auto">
          <!-- Mobile Burger Button (Visible only on mobile) -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden flex items-center justify-center w-10 h-10 rounded bg-orange-600 text-white border-none cursor-pointer text-lg font-bold hover:bg-orange-700 transition-colors shadow-md"
            title="Menu"
          >
            {{ isMobileMenuOpen ? '✕' : '☰' }}
          </button>

          <!-- Desktop User Menu (Hidden on Mobile) -->
          <div class="hidden md:flex items-center gap-4">
            <!-- Admin Notifications -->
            <button
              v-if="isAdmin"
              class="relative p-2 text-gray-600 hover:text-orange-600 transition-colors"
            >
              <i class="pi pi-bell text-xl"></i>
              <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <!-- User Dropdown -->
            <div class="relative">
              <button
                @click="toggleUserMenu"
                class="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div class="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xs">
                  {{ userInitial }}
                </div>
                <i :class="['pi', isUserMenuOpen ? 'pi-chevron-up' : 'pi-chevron-down']"></i>
              </button>

              <!-- User Menu Dropdown -->
              <div
                v-if="isUserMenuOpen"
                class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200"
              >
                <RouterLink
                  to="/profile"
                  class="block px-4 py-2 hover:bg-gray-50 text-gray-700 rounded-t-lg text-sm"
                >
                  <i class="pi pi-user mr-2"></i> Profile
                </RouterLink>
                <button
                  @click="logout"
                  class="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600 rounded-b-lg text-sm"
                >
                  <i class="pi pi-sign-out mr-2"></i> Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Menu Dropdown (Hidden on Desktop) -->
      <transition
        enter-active-class="transition-all duration-200"
        leave-active-class="transition-all duration-200"
        enter-from-class="max-h-0 opacity-0"
        enter-to-class="max-h-64 opacity-100"
        leave-from-class="max-h-64 opacity-100"
        leave-to-class="max-h-0 opacity-0"
      >
        <nav v-if="isMobileMenuOpen && !isAdmin" class="md:hidden bg-orange-50 border-t border-gray-200 overflow-hidden">
          <div class="px-4 py-3 space-y-1">
            <RouterLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              class="block px-4 py-3 text-gray-700 hover:text-orange-600 hover:bg-orange-100 font-medium transition-colors rounded-lg text-sm"
              @click="isMobileMenuOpen = false"
            >
              {{ link.label }}
            </RouterLink>
          </div>
        </nav>
      </transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { user, logout: authLogout } = useAuth()

const isMobileMenuOpen = ref(false)
const isUserMenuOpen = ref(false)

const isAdmin = computed(() => user.value?.role === 'admin' || user.value?.role === 'owner')

const userInitial = computed(() => {
  return user.value?.full_name?.[0]?.toUpperCase() || 'U'
})

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/produk', label: 'Produk' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/tentang', label: 'Tentang' },
  { path: '/kontak', label: 'Kontak' },
]

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function toggleUserMenu() {
  isUserMenuOpen.value = !isUserMenuOpen.value
}

async function logout() {
  await authLogout()
  router.push('/login')
}
</script>
