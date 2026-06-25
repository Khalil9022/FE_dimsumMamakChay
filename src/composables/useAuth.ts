import { useAuthStore } from '@/stores/auth'
import { computed } from 'vue'

export function useAuth() {
  const authStore = useAuthStore()

  return {
    user: computed(() => authStore.user),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    userRole: computed(() => authStore.userRole),
    loading: computed(() => authStore.loading),
    error: computed(() => authStore.error),
    login: authStore.login,
    register: authStore.register,
    logout: authStore.logout,
    restoreSession: authStore.restoreSession
  }
}
