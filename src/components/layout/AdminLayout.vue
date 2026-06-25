<template>
  <div class="flex h-screen bg-orange-50/40">
    <!-- Sidebar -->
    <Sidebar :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <header class="bg-white border-b border-orange-100 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between flex-shrink-0">
        <!-- Mobile burger -->
        <button
          @click="isSidebarOpen = true"
          class="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-orange-50"
        >
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <!-- Greeting -->
        <div class="hidden md:block">
          <p class="text-sm text-gray-400">Selamat datang kembali 👋</p>
        </div>

        <!-- Right side: date -->
        <div class="flex items-center gap-3">
          <div class="text-right">
            <p class="text-sm font-semibold text-gray-700">{{ today }}</p>
            <p class="text-xs text-gray-400">Dimsum Mamak Chay</p>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <slot />
        </div>
      </main>
    </div>

    <!-- Mobile Menu Overlay -->
    <div
      v-if="isSidebarOpen"
      @click="isSidebarOpen = false"
      class="fixed inset-0 bg-black/40 md:hidden z-20"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Sidebar from './Sidebar.vue'

const isSidebarOpen = ref(false)

const today = computed(() => {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})
</script>
