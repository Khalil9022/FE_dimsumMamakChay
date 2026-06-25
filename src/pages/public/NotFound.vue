<template>
  <PublicLayout>
    <div class="min-h-screen flex items-center justify-center px-4">
      <div class="text-center">
        <h1 class="text-6xl font-bold text-orange-600 mb-4">404</h1>
        <p class="text-2xl font-semibold text-gray-900 mb-2">Halaman Tidak Ditemukan</p>
        <p class="text-gray-600 mb-8">Maaf, halaman yang Anda cari tidak ada.</p>
        <router-link to="/" class="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition">
          Kembali ke Beranda
        </router-link>
      </div>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from '@/components/layout/PublicLayout.vue'
</script>
