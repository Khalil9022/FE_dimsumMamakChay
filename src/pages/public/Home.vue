<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Background with gradient -->
      <div class="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-400 to-red-500"></div>

      <!-- Decorative shapes -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full -ml-40 -mb-40 blur-3xl"></div>

      <div class="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <!-- Content -->
          <div class="text-white space-y-4 md:space-y-6">
            <div>
              <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 md:mb-4 leading-tight drop-shadow-lg">
                Dimsum <br />Premium <br class="hidden md:block" />Homemade
              </h1>
              <div class="h-1 w-16 md:w-20 bg-white rounded-full mb-4 md:mb-6"></div>
            </div>

            <div class="space-y-2 md:space-y-3">
              <div class="flex items-start md:items-center gap-3">
                <span class="text-xl md:text-2xl flex-shrink-0">✨</span>
                <p class="text-sm md:text-lg font-medium">Fresh dibuat setiap hari, tanpa pengawet</p>
              </div>
              <div class="flex items-start md:items-center gap-3">
                <span class="text-xl md:text-2xl flex-shrink-0">🚚</span>
                <p class="text-sm md:text-lg font-medium">Pengiriman cepat ke seluruh Jakarta</p>
              </div>
              <div class="flex items-start md:items-center gap-3">
                <span class="text-xl md:text-2xl flex-shrink-0">🎯</span>
                <p class="text-sm md:text-lg font-medium">Harga terjangkau dengan kualitas premium</p>
              </div>
            </div>

            <div class="flex flex-col gap-3 md:gap-4 pt-4 md:pt-6">
              <RouterLink
                to="/pesan"
                class="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white font-bold rounded-lg md:rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
                style="color: #FB923C;"
              >
                <i class="pi pi-shopping-cart mr-2 text-lg md:text-xl"></i> Pesan Sekarang
              </RouterLink>
              <a
                href="#produk"
                class="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-white bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg md:rounded-xl hover:bg-white/20 transition-all text-sm md:text-base"
              >
                <i class="pi pi-arrow-down mr-2"></i> Lihat Menu
              </a>
            </div>
          </div>

          <!-- Image/Logo -->
          <div class="hidden md:flex justify-center items-center">
            <div class="relative">
              <div class="absolute inset-0 bg-white/10 rounded-3xl blur-2xl"></div>
              <img
                src="@/assets/images/logo.png"
                alt="Dimsum Mamak Chay Logo"
                class="w-96 h-auto drop-shadow-2xl relative"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section id="produk" class="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div class="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-black text-gray-900 mb-3">Menu Pilihan Kami</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">Dimsum premium dengan bahan berkualitas tinggi, dibuat fresh setiap hari tanpa pengawet berbahaya</p>
          <div class="h-1 w-16 bg-orange-500 rounded-full mx-auto mt-6"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="product in featuredProducts"
            :key="product.id"
            class="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            <!-- Product Image Container -->
            <div class="relative h-48 overflow-hidden bg-gradient-to-br from-orange-100 to-yellow-50">
              <img
                :src="product.photo"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div v-if="product.rating >= 4.8" class="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                ⭐ Best Seller
              </div>
            </div>

            <!-- Product Info -->
            <div class="p-5">
              <h3 class="font-bold text-gray-900 text-lg mb-1">{{ product.name }}</h3>
              <p class="text-sm text-gray-600 mb-4 line-clamp-2">{{ product.description }}</p>

              <!-- Rating -->
              <div class="flex items-center gap-1 mb-4">
                <span class="text-yellow-400">⭐</span>
                <span class="font-semibold text-gray-800">{{ product.rating }}</span>
                <span class="text-gray-500 text-sm">({{ Math.floor(Math.random() * 100) + 50 }} reviews)</span>
              </div>

              <!-- Price -->
              <div class="flex items-center justify-between mb-4">
                <p class="text-3xl font-black text-orange-600">{{ formatCurrency(product.price) }}</p>
              </div>

              <!-- Add to Cart Button -->
              <button
                @click="addToCart(product)"
                class="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg transition-all group/btn"
              >
                <span class="group-hover/btn:hidden">🛒 Pesan</span>
                <span class="hidden group-hover/btn:inline">Tambah ke Keranjang</span>
              </button>
            </div>
          </div>
        </div>

        <!-- CTA Button -->
        <div class="mt-16 text-center">
          <RouterLink
            to="/produk"
            class="inline-flex items-center justify-center px-10 py-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            style="background: linear-gradient(135deg, #FB923C 0%, #F97316 100%);"
          >
            <i class="pi pi-arrow-right mr-2 text-lg"></i> Lihat Semua Menu
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Why Us -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Kenapa Memilih Kami?</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card v-for="reason in reasons" :key="reason.id" class="text-center">
            <div class="text-4xl text-orange-500 mb-3">{{ reason.icon }}</div>
            <h3 class="font-semibold text-gray-900 mb-2">{{ reason.title }}</h3>
            <p class="text-sm text-gray-600">{{ reason.description }}</p>
          </Card>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Testimoni Pelanggan</h2>
          <p class="text-gray-600">Kepuasan pelanggan adalah prioritas kami</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card v-for="testimonial in testimonials" :key="testimonial.id" variant="highlighted">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
                {{ testimonial.name[0] }}
              </div>
              <div>
                <p class="font-medium text-gray-900">{{ testimonial.name }}</p>
                <div class="flex gap-1">
                  <i v-for="n in 5" :key="n" class="pi pi-star-fill text-yellow-400 text-xs"></i>
                </div>
              </div>
            </div>
            <p class="text-gray-700">{{ testimonial.review }}</p>
          </Card>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-br from-orange-500 via-orange-400 to-red-500 relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full -ml-30 -mb-30 blur-3xl"></div>

      <div class="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center relative z-10">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg">
          Siap Pesan Dimsum Favorit Anda?
        </h2>
        <p class="text-xl text-orange-100 mb-10">
          Pesan sekarang dan nikmati dimsum premium langsung diantar ke rumah Anda
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/6285717912884"
            target="_blank"
            class="inline-flex items-center justify-center px-10 py-4 bg-white font-bold rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            style="color: #FB923C;"
          >
            <i class="pi pi-whatsapp mr-2 text-xl"></i> Chat WhatsApp
          </a>
          <RouterLink
            to="/pesan"
            class="inline-flex items-center justify-center px-10 py-4 border-2 border-white bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/20 transition-all"
          >
            <i class="pi pi-shopping-cart mr-2"></i> Pesan Online
          </RouterLink>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import Card from '@/components/ui/Card.vue'
import Badge from '@/components/ui/Badge.vue'
import { formatCurrency } from '@/utils/formatters'

const featuredProducts = [
  {
    id: 1,
    name: 'Dimsum Ayam',
    description: 'Isi ayam premium tanpa pengawet',
    price: 25000,
    photo: 'https://via.placeholder.com/200',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Dimsum Udang',
    description: 'Udang segar tidak amis',
    price: 30000,
    photo: 'https://via.placeholder.com/200',
    rating: 4.9,
  },
  {
    id: 3,
    name: 'Dimsum Mix',
    description: 'Kombinasi ayam dan udang',
    price: 28000,
    photo: 'https://via.placeholder.com/200',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Dimsum Vegetarian',
    description: 'Sayuran organik pilihan',
    price: 20000,
    photo: 'https://via.placeholder.com/200',
    rating: 4.6,
  },
]

const reasons = [
  {
    id: 1,
    icon: '✨',
    title: 'Fresh Setiap Hari',
    description: 'Dibuat segar setiap hari langsung dari dapur kami',
  },
  {
    id: 2,
    icon: '🌿',
    title: 'Tanpa Pengawet',
    description: 'Bahan alami berkualitas tinggi tanpa bahan kimia berbahaya',
  },
  {
    id: 3,
    icon: '✅',
    title: 'Halal',
    description: 'Tersertifikasi halal oleh MUI',
  },
  {
    id: 4,
    icon: '⭐',
    title: 'Bahan Premium',
    description: 'Menggunakan bahan terbaik untuk rasa yang maksimal',
  },
  {
    id: 5,
    icon: '🎯',
    title: 'Terpercaya',
    description: 'Sudah dipercaya oleh ribuan pelanggan di Jakarta',
  },
]

const testimonials = [
  {
    id: 1,
    name: 'Siti Nurhaliza',
    review: 'Dimsumnya luar biasa lezat! Bahan berkualitas dan fresh banget. Pasti saya pesan lagi!',
  },
  {
    id: 2,
    name: 'Ahmad Wijaya',
    review: 'Pelayanannya cepat dan dimsum dikemas dengan rapi. Recommended untuk keluarga besar.',
  },
  {
    id: 3,
    name: 'Linda Kusuma',
    review: 'Kombinasi ayam dan udangnya sempurna. Harga terjangkau untuk kualitas ini.',
  },
]
</script>
