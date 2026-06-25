<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-900">Kelola Produk</h1>
        <RouterLink
          to="/admin/products/create"
          class="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium"
        >
          <i class="pi pi-plus"></i> Tambah Produk
        </RouterLink>
      </div>

      <!-- Filters -->
      <Card>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            v-model="filters.search"
            placeholder="Cari produk..."
            icon="pi-search"
          />
          <Select
            v-model="filters.category"
            :options="categoryOptions"
            placeholder="Semua Kategori"
          />
          <div class="flex gap-2">
            <Button
              variant="secondary"
              size="md"
              @click="applyFilters"
            >
              <i class="pi pi-filter mr-2"></i> Filter
            </Button>
            <Button
              variant="ghost"
              size="md"
              @click="resetFilters"
            >
              <i class="pi pi-refresh mr-2"></i> Reset
            </Button>
          </div>
        </div>
      </Card>

      <!-- Products Table -->
      <Card>
        <Skeleton v-if="isLoading" type="table" :rows="5" />
        <Table v-else :columns="tableColumns" :rows="products" has-actions>
          <template #photo="{ row }">
            <img
              v-if="row.photo_url"
              :src="row.photo_url"
              :alt="row.name"
              class="w-12 h-12 rounded object-cover"
            />
            <div v-else class="w-12 h-12 rounded bg-gray-200 flex items-center justify-center">
              <i class="pi pi-image text-gray-400"></i>
            </div>
          </template>

          <template #name="{ row }">
            <div>
              <p class="font-medium text-gray-900">{{ row.name }}</p>
              <p class="text-sm text-gray-600">{{ row.slug }}</p>
            </div>
          </template>

          <template #price="{ row }">
            <p class="font-medium text-gray-900">{{ formatCurrency(row.price_sell) }}</p>
          </template>

          <template #status="{ row }">
            <Badge :variant="row.is_active ? 'success' : 'warning'">
              {{ row.is_active ? 'Aktif' : 'Nonaktif' }}
            </Badge>
          </template>

          <template #actions="{ row }">
            <div class="flex gap-2">
              <RouterLink
                :to="`/admin/products/${row.id}/edit`"
                class="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Edit"
              >
                <i class="pi pi-pencil"></i>
              </RouterLink>
              <button
                @click="deleteProduct(row.id)"
                class="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Delete"
              >
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </template>

          <template #empty>
            <div class="text-center py-8">
              <i class="pi pi-inbox text-4xl text-gray-400 block mb-4"></i>
              <p class="text-gray-600">Tidak ada produk</p>
            </div>
          </template>
        </Table>
      </Card>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useProductsStore } from '@/stores/products'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Select from '@/components/ui/Select.vue'
import Badge from '@/components/ui/Badge.vue'
import Table from '@/components/ui/Table.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import { formatCurrency } from '@/utils/formatters'

const productsStore = useProductsStore()

const isLoading = ref(false)
const filters = reactive({
  search: '',
  category: '',
})

const tableColumns = [
  { key: 'photo', label: 'Foto' },
  { key: 'name', label: 'Nama Produk' },
  { key: 'price', label: 'Harga' },
  { key: 'status', label: 'Status' },
]

const categoryOptions = [
  { label: 'Ayam', value: 'ayam' },
  { label: 'Udang', value: 'udang' },
  { label: 'Mix', value: 'mix' },
  { label: 'Vegetarian', value: 'vegetarian' },
]

const products = ref<any[]>([
  {
    id: 1,
    name: 'Dimsum Ayam',
    slug: 'dimsum-ayam',
    price_sell: 25000,
    photo_url: 'https://via.placeholder.com/100',
    is_active: true,
  },
  {
    id: 2,
    name: 'Dimsum Udang',
    slug: 'dimsum-udang',
    price_sell: 30000,
    photo_url: 'https://via.placeholder.com/100',
    is_active: true,
  },
])

async function applyFilters() {
  isLoading.value = true
  try {
    // Call API with filters
    await productsStore.fetchProducts()
  } finally {
    isLoading.value = false
  }
}

function resetFilters() {
  filters.search = ''
  filters.category = ''
  applyFilters()
}

async function deleteProduct(id: string) {
  if (confirm('Yakin ingin menghapus produk ini?')) {
    try {
      await productsStore.deleteProduct(id)
      products.value = products.value.filter(p => p.id !== id)
    } catch (error) {
      console.error(error)
    }
  }
}

// Load products on mount
productsStore.fetchProducts()
</script>
