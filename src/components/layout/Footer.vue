<template>
  <footer class="bg-gray-900 text-gray-100 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <!-- Company Info -->
        <div>
          <h3 class="font-bold text-lg mb-4 text-orange-500">Dimsum Mamak Chay</h3>
          <p class="text-sm text-gray-400">
            Dimsum premium homemade yang dibuat setiap hari tanpa pengawet.
          </p>
          <div class="mt-4 space-y-2">
            <p class="text-sm"><i class="pi pi-phone mr-2"></i> {{ phone }}</p>
            <p class="text-sm"><i class="pi pi-envelope mr-2"></i> {{ email }}</p>
          </div>
        </div>

        <!-- Produk -->
        <div>
          <h4 class="font-semibold mb-4">Produk</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="#" class="hover:text-orange-500">Dimsum Ayam</a></li>
            <li><a href="#" class="hover:text-orange-500">Dimsum Udang</a></li>
            <li><a href="#" class="hover:text-orange-500">Dimsum Mix</a></li>
            <li><a href="#" class="hover:text-orange-500">Dimsum Vegetarian</a></li>
          </ul>
        </div>

        <!-- Layanan -->
        <div>
          <h4 class="font-semibold mb-4">Layanan</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="#" class="hover:text-orange-500">Pesan Online</a></li>
            <li><a href="#" class="hover:text-orange-500">Pengiriman</a></li>
            <li><a href="#" class="hover:text-orange-500">Blog</a></li>
            <li><a href="#" class="hover:text-orange-500">FAQ</a></li>
          </ul>
        </div>

        <!-- Social Media -->
        <div>
          <h4 class="font-semibold mb-4">Follow Kami</h4>
          <div class="flex gap-4">
            <a
              v-for="social in socials"
              :key="social.icon"
              :href="social.url"
              target="_blank"
              class="w-10 h-10 flex items-center justify-center bg-orange-500 rounded-full hover:bg-orange-600 transition-colors"
            >
              <i :class="['pi', social.icon]"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
        <p class="text-sm text-gray-400">
          © 2026 Dimsum Mamak Chay. All rights reserved.
        </p>
        <div class="flex gap-6 mt-4 md:mt-0 text-sm text-gray-400">
          <a href="#" class="hover:text-orange-500">Privacy Policy</a>
          <a href="#" class="hover:text-orange-500">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const phone = '0857-1791-2884'
const email = 'order@dimsummamakchay.com'

const socials = [
  { icon: 'pi-instagram', url: '#' },
  { icon: 'pi-facebook', url: '#' },
  { icon: 'pi-twitter', url: '#' },
]
</script>
