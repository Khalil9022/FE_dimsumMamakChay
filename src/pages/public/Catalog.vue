<template>
  <PublicLayout>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Menu Lengkap</h1>
        <p class="text-gray-600">Pilih dimsum favorit Anda</p>
      </div>

      <!-- Filters -->
      <Card class="mb-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            v-model="searchQuery"
            placeholder="Cari dimsum..."
            icon="pi-search"
          />
          <Select
            v-model="selectedCategory"
            :options="categoryOptions"
            placeholder="Semua Kategori"
            @change="applyFilters"
          />
          <Button @click="applyFilters" class="w-full">
            <i class="pi pi-filter mr-2"></i> Filter
          </Button>
        </div>
      </Card>

      <!-- Loading State -->
      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Skeleton type="card" v-for="i in 6" :key="i" />
      </div>

      <!-- Products Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          v-for="product in filteredProducts"
          :key="product.id"
          class="hover:shadow-lg transition-shadow"
        >
          <img
            :src="product.photo_url || 'https://via.placeholder.com/300'"
            :alt="product.name"
            class="w-full h-48 object-cover rounded-lg mb-4"
          />

          <div class="flex items-start justify-between mb-2">
            <div>
              <h3 class="font-semibold text-gray-900">{{ product.name }}</h3>
              <p class="text-sm text-gray-600">{{ product.category }}</p>
            </div>
            <Badge v-if="product.is_bestseller" variant="warning" icon="pi-star-fill">
              Best Seller
            </Badge>
          </div>

          <p class="text-sm text-gray-600 mb-3">{{ product.description }}</p>

          <div class="flex items-center justify-between mb-4">
            <p class="text-2xl font-bold text-orange-600">
              {{ formatCurrency(product.price_sell) }}
            </p>
            <div class="flex items-center gap-1">
              <i class="pi pi-star-fill text-yellow-400"></i>
              <span class="font-medium text-sm text-gray-900">{{ product.rating }}</span>
            </div>
          </div>

          <Button
            @click="addToCart(product)"
            class="w-full"
            variant="primary"
          >
            <i class="pi pi-shopping-cart mr-2"></i> Pesan
          </Button>
        </Card>
      </div>

      <!-- Empty State -->
      <div v-if="!isLoading && filteredProducts.length === 0" class="text-center py-12">
        <i class="pi pi-inbox text-6xl text-gray-300 block mb-4"></i>
        <p class="text-gray-600">Tidak ada produk yang sesuai</p>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-8">
        <Button
          v-for="page in totalPages"
          :key="page"
          :variant="currentPage === page ? 'primary' : 'secondary'"
          @click="currentPage = page"
          size="sm"
        >
          {{ page }}
        </Button>
      </div>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useProductsStore } from '@/stores/products'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Select from '@/components/ui/Select.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import { formatCurrency } from '@/utils/formatters'

const router = useRouter()
const ordersStore = useOrdersStore()
const productsStore = useProductsStore()

const searchQuery = ref('')
const selectedCategory = ref('')
const isLoading = ref(false)
const currentPage = ref(1)
const itemsPerPage = 9

const categoryOptions = [
  { label: 'Ayam', value: 'ayam' },
  { label: 'Udang', value: 'udang' },
  { label: 'Mix', value: 'mix' },
  { label: 'Vegetarian', value: 'vegetarian' },
]

const allProducts = ref<any[]>([
  {
    id: 1,
    name: 'Dimsum Ayam',
    slug: 'dimsum-ayam',
    price_sell: 25000,
    category: 'Ayam',
    photo_url: 'https://via.placeholder.com/300',
    rating: 4.8,
    is_bestseller: true,
    description: 'Dimsum isi ayam premium tanpa pengawet',
  },
  {
    id: 2,
    name: 'Dimsum Udang',
    slug: 'dimsum-udang',
    price_sell: 30000,
    category: 'Udang',
    photo_url: 'https://via.placeholder.com/300',
    rating: 4.9,
    is_bestseller: true,
    description: 'Dimsum isi udang segar tidak amis',
  },
  // Add more products as needed
])

const filteredProducts = computed(() => {
  return allProducts.value.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                       p.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchCategory = !selectedCategory.value || p.category === selectedCategory.value
    return matchSearch && matchCategory
  })
})

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage)
})

function applyFilters() {
  currentPage.value = 1
}

async function addToCart(product: any) {
  ordersStore.addToCart(product.id, product, 1, product.price_sell)
  console.log(`Added ${product.name} to cart`)
  router.push('/pesan')
}

onMounted(async () => {
  isLoading.value = true
  try {
    await productsStore.fetchProducts()
  } finally {
    isLoading.value = false
  }
})
</script>
