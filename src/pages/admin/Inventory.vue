<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-900">Inventory</h1>
      </div>

      <!-- Low Stock Alert -->
      <Card v-if="lowStockItems.length > 0" variant="highlighted" class="border-orange-300">
        <div class="flex items-start gap-4">
          <i class="pi pi-exclamation-circle text-orange-500 text-2xl mt-1"></i>
          <div>
            <h3 class="font-semibold text-gray-900 mb-2">Stok Rendah!</h3>
            <p class="text-sm text-gray-700 mb-3">Produk berikut memiliki stok kurang dari level minimum:</p>
            <div class="flex flex-wrap gap-2">
              <Badge v-for="item in lowStockItems" :key="item.id" variant="warning">
                {{ item.name }} ({{ item.stock }} box)
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <!-- Inventory Summary -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Total Produk</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">{{ totalProducts }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
              <i class="pi pi-box text-2xl"></i>
            </div>
          </div>
        </Card>

        <Card>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Total Stok</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">{{ totalStock }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
              <i class="pi pi-check-circle text-2xl"></i>
            </div>
          </div>
        </Card>

        <Card>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Stok Rendah</p>
              <p class="text-3xl font-bold text-orange-600 mt-1">{{ lowStockCount }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
              <i class="pi pi-exclamation-circle text-2xl"></i>
            </div>
          </div>
        </Card>
      </div>

      <!-- Inventory Table -->
      <Card>
        <template #header>
          <h3 class="text-lg font-semibold text-gray-900">Stok Produk</h3>
        </template>

        <Skeleton v-if="isLoading" type="table" :rows="5" />
        <Table v-else :columns="tableColumns" :rows="inventory" has-actions>
          <template #product="{ row }">
            <p class="font-medium text-gray-900">{{ row.name }}</p>
          </template>

          <template #stock="{ row }">
            <div class="flex items-center gap-2">
              <span class="font-semibold text-gray-900">{{ row.stock }}</span>
              <Badge :variant="getStockBadgeVariant(row)">
                {{ getStockStatus(row) }}
              </Badge>
            </div>
          </template>

          <template #minMax="{ row }">
            <p class="text-sm text-gray-600">Min: {{ row.min_level }} / Max: {{ row.max_level }}</p>
          </template>

          <template #actions="{ row }">
            <div class="flex gap-2">
              <button
                @click="openAdjustModal(row)"
                class="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                title="Adjust Stock"
              >
                <i class="pi pi-plus-circle"></i>
              </button>
              <button
                @click="openHistoryModal(row.id)"
                class="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="History"
              >
                <i class="pi pi-history"></i>
              </button>
            </div>
          </template>
        </Table>
      </Card>

      <!-- Adjust Stock Modal -->
      <Modal :isOpen="isAdjustModalOpen" title="Adjust Stock" @close="isAdjustModalOpen = false">
        <div v-if="selectedItem" class="space-y-4">
          <div>
            <p class="text-sm text-gray-600">Produk</p>
            <p class="font-semibold text-gray-900">{{ selectedItem.name }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 mb-1">Stok Saat Ini</p>
            <p class="text-2xl font-bold text-gray-900">{{ selectedItem.stock }} box</p>
          </div>
          <Input
            v-model.number="adjustmentQty"
            type="number"
            label="Jumlah Adjustment"
            placeholder="Positif untuk tambah, negatif untuk kurang"
          />
          <Input
            v-model="adjustmentNotes"
            type="textarea"
            label="Alasan"
            placeholder="Contoh: Restock dari supplier, Retur, dll"
          />
        </div>
        <template #footer>
          <Button variant="secondary" @click="isAdjustModalOpen = false">Cancel</Button>
          <Button @click="submitAdjustment">Adjust</Button>
        </template>
      </Modal>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Table from '@/components/ui/Table.vue'
import Badge from '@/components/ui/Badge.vue'
import Input from '@/components/ui/Input.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import Modal from '@/components/ui/Modal.vue'

const isLoading = ref(false)
const isAdjustModalOpen = ref(false)
const selectedItem = ref<any>(null)
const adjustmentQty = ref(0)
const adjustmentNotes = ref('')

const tableColumns = [
  { key: 'product', label: 'Produk' },
  { key: 'stock', label: 'Stok' },
  { key: 'minMax', label: 'Min/Max Level' },
]

const inventory = ref<any[]>([
  {
    id: '1',
    name: 'Dimsum Ayam',
    stock: 45,
    min_level: 20,
    max_level: 100,
  },
  {
    id: '2',
    name: 'Dimsum Udang',
    stock: 8,
    min_level: 20,
    max_level: 100,
  },
  {
    id: '3',
    name: 'Dimsum Mix',
    stock: 50,
    min_level: 20,
    max_level: 100,
  },
  {
    id: '4',
    name: 'Dimsum Vegetarian',
    stock: 35,
    min_level: 15,
    max_level: 80,
  },
])

const totalProducts = computed(() => inventory.value.length)
const totalStock = computed(() => inventory.value.reduce((sum, i) => sum + i.stock, 0))
const lowStockCount = computed(() => inventory.value.filter(i => i.stock < i.min_level).length)

const lowStockItems = computed(() => {
  return inventory.value.filter(i => i.stock < i.min_level)
})

function getStockStatus(item: any) {
  if (item.stock < item.min_level) return 'Rendah'
  if (item.stock > item.max_level) return 'Berlebih'
  return 'Normal'
}

function getStockBadgeVariant(item: any) {
  if (item.stock < item.min_level) return 'error'
  if (item.stock > item.max_level) return 'warning'
  return 'success'
}

function openAdjustModal(item: any) {
  selectedItem.value = item
  adjustmentQty.value = 0
  adjustmentNotes.value = ''
  isAdjustModalOpen.value = true
}

function submitAdjustment() {
  console.log('Adjusting stock for', selectedItem.value.id, 'by', adjustmentQty.value)
  isAdjustModalOpen.value = false
}

function openHistoryModal(itemId: string) {
  console.log('Opening history for', itemId)
}
</script>
