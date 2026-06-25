<template>
  <div class="min-h-screen bg-gradient-to-br from-orange-500 via-orange-400 to-red-500 flex items-center justify-center px-4 py-8 relative overflow-hidden">
    <!-- Decorative Elements -->
    <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
    <div class="absolute bottom-20 right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
    <div class="absolute top-1/2 right-10 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>

    <!-- Main Container -->
    <div class="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
      <!-- Left Side - Branding & Illustration -->
      <div class="hidden md:flex flex-col items-center justify-center text-white space-y-6">
        <!-- Dimsum Illustration -->
        <div class="relative w-64 h-64 mb-4">
          <div class="absolute inset-0 flex items-center justify-center">
            <!-- SVG Dimsum Basket Illustration -->
            <svg viewBox="0 0 200 200" class="w-full h-full drop-shadow-2xl">
              <!-- Basket -->
              <ellipse cx="100" cy="140" rx="60" ry="15" fill="#D4A574" opacity="0.9"/>
              <path d="M 50 140 Q 50 100 100 80 Q 150 100 150 140" fill="#C9955F" stroke="#8B7355" stroke-width="2"/>

              <!-- Dimsum 1 -->
              <circle cx="70" cy="90" r="18" fill="#F4E4C1" stroke="#D4A574" stroke-width="2"/>
              <circle cx="70" cy="85" r="8" fill="#FDBF5C" opacity="0.7"/>
              <path d="M 62 88 Q 65 84 68 88" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>

              <!-- Dimsum 2 -->
              <circle cx="100" cy="75" r="18" fill="#F4E4C1" stroke="#D4A574" stroke-width="2"/>
              <circle cx="100" cy="70" r="8" fill="#FDBF5C" opacity="0.7"/>
              <path d="M 92 73 Q 95 69 98 73" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>

              <!-- Dimsum 3 -->
              <circle cx="130" cy="90" r="18" fill="#F4E4C1" stroke="#D4A574" stroke-width="2"/>
              <circle cx="130" cy="85" r="8" fill="#FDBF5C" opacity="0.7"/>
              <path d="M 122 88 Q 125 84 128 88" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>

              <!-- Decorative steam -->
              <path d="M 70 70 Q 68 50 70 35" fill="none" stroke="white" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
              <path d="M 100 55 Q 98 35 100 15" fill="none" stroke="white" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
              <path d="M 130 70 Q 132 50 130 35" fill="none" stroke="white" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- Branding Text -->
        <div class="text-center max-w-sm mx-auto">
          <h1 class="text-5xl font-black text-white mb-3 drop-shadow-lg">Dimsum Mamak Chay</h1>
          <p class="text-xl text-orange-100 font-light mb-4">Admin Management Panel</p>
          <p class="text-base text-orange-50 leading-relaxed">Kelola dimsum premium Anda dengan mudah dan efisien</p>
        </div>

        <!-- Features -->
        <div class="space-y-4 pt-8">
          <div class="flex items-center gap-4 text-white bg-white/10 p-4 rounded-lg backdrop-blur-sm hover:bg-white/15 transition-all">
            <div class="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-200 flex items-center justify-center flex-shrink-0 text-2xl font-bold shadow-lg">
              📦
            </div>
            <span class="text-sm font-medium">Kelola produk dengan mudah</span>
          </div>
          <div class="flex items-center gap-4 text-white bg-white/10 p-4 rounded-lg backdrop-blur-sm hover:bg-white/15 transition-all">
            <div class="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-300 to-blue-300 flex items-center justify-center flex-shrink-0 text-2xl font-bold shadow-lg">
              🔔
            </div>
            <span class="text-sm font-medium">Monitor pesanan real-time</span>
          </div>
          <div class="flex items-center gap-4 text-white bg-white/10 p-4 rounded-lg backdrop-blur-sm hover:bg-white/15 transition-all">
            <div class="w-14 h-14 rounded-full bg-gradient-to-br from-green-300 to-emerald-300 flex items-center justify-center flex-shrink-0 text-2xl font-bold shadow-lg">
              📊
            </div>
            <span class="text-sm font-medium">Analytics & laporan penjualan</span>
          </div>
        </div>
      </div>

      <!-- Right Side - Login Form -->
      <div class="w-full max-w-md mx-auto">
        <!-- Form Card -->
        <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <!-- Card Header -->
          <div class="bg-gradient-to-r from-orange-500 to-red-500 px-8 py-8 text-white text-center">
            <h2 class="text-2xl font-bold mb-1">Masuk Admin</h2>
            <p class="text-orange-100 text-sm">Akses dashboard management Anda</p>
          </div>

          <!-- Card Body -->
          <div class="px-8 py-8 space-y-6">
            <!-- Error Message -->
            <div v-if="error" class="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-start gap-3 animate-pulse">
              <i class="pi pi-exclamation-circle text-red-600 text-xl mt-0.5"></i>
              <div>
                <p class="font-medium text-red-800 text-sm">{{ error }}</p>
              </div>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleLogin" class="space-y-5">
              <!-- Email Input -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="admin@dimsummamakchay.com"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm"
                  @blur="validateField('email')"
                />
                <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
              </div>

              <!-- Password Input -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <input
                  v-model="form.password"
                  type="password"
                  placeholder="••••••••"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-sm"
                  @blur="validateField('password')"
                />
                <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
              </div>

              <!-- Remember Me -->
              <div class="flex items-center gap-2">
                <input
                  id="remember"
                  v-model="rememberMe"
                  type="checkbox"
                  class="w-4 h-4 rounded border-gray-300 text-orange-500 cursor-pointer"
                />
                <label for="remember" class="text-sm text-gray-600 cursor-pointer font-medium">
                  Ingat saya
                </label>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                :disabled="isLoading"
                class="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <i v-if="isLoading" class="pi pi-spin pi-spinner"></i>
                {{ isLoading ? 'Sedang Login...' : 'Masuk Sekarang' }}
              </button>
            </form>
          </div>

          <!-- Demo Credentials Footer -->
          <div class="bg-orange-50 px-8 py-6 border-t border-orange-100">
            <p class="text-xs font-bold text-orange-900 mb-2">📝 DEMO CREDENTIALS:</p>
            <div class="bg-white rounded p-3 text-xs space-y-1 border border-orange-200">
              <p class="text-gray-700"><span class="font-semibold">Email:</span> admin@dimsummamakchay.com</p>
              <p class="text-gray-700"><span class="font-semibold">Password:</span> demo123456</p>
            </div>
          </div>
        </div>

        <!-- Mobile Branding -->
        <div class="md:hidden text-center text-white mt-8">
          <h2 class="text-2xl font-bold mb-2">Dimsum Mamak Chay</h2>
          <p class="text-orange-100 text-sm">Admin Management Panel</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'
import { loginSchema } from '@/utils/validators'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
})

const errors = reactive({
  email: '',
  password: '',
})

const isLoading = ref(false)
const error = ref('')
const rememberMe = ref(false)

function validateField(field: 'email' | 'password') {
  if (field === 'email') {
    if (!form.email) {
      errors.email = 'Email is required'
    } else if (!form.email.includes('@')) {
      errors.email = 'Invalid email format'
    } else {
      errors.email = ''
    }
  }

  if (field === 'password') {
    if (!form.password) {
      errors.password = 'Password is required'
    } else if (form.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    } else {
      errors.password = ''
    }
  }
}

async function handleLogin() {
  // Validate all fields
  validateField('email')
  validateField('password')

  if (errors.email || errors.password) {
    return
  }

  isLoading.value = true
  error.value = ''

  try {
    // Validate with schema
    const validated = loginSchema.parse(form)

    // Call login from store
    await authStore.login(validated.email, validated.password)

    // Store remember me preference
    if (rememberMe.value) {
      localStorage.setItem('rememberEmail', form.email)
    }

    // Redirect to dashboard
    router.push({ name: 'dashboard' })
  } catch (err: any) {
    error.value = err.message || 'Login failed. Please check your credentials.'
  } finally {
    isLoading.value = false
  }
}

// Load remembered email
const remembered = localStorage.getItem('rememberEmail')
if (remembered) {
  form.email = remembered
  rememberMe.value = true
}
</script>
