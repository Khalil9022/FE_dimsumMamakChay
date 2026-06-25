<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-900">Pelanggan</h1>
      </div>

      <!-- Filters -->
      <Card>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            v-model="searchQuery"
            placeholder="Cari pelanggan..."
            icon="pi-search"
          />
          <Select
            v-model="filterType"
            :options="[
              { label: 'Semua', value: '' },
              { label: 'Pelanggan Setia', value: 'repeat' },
              { label: 'Pelanggan Baru', value: 'new' },
            ]"
            placeholder="Filter"
          />
          <Button @click="applyFilters">Filter</Button>
        </div>
      </Card>

      <!-- Customers Table -->
      <Card>
        <Skeleton v-if="isLoading" type="table" :rows="5" />
        <Table v-else :columns="tableColumns" :rows="customers" has-actions>
          <template #name="{ row }">
            <div>
              <p class="font-medium text-gray-900">{{ row.name }}</p>
              <p class="text-sm text-gray-600">{{ row.phone }}</p>
            </div>
          </template>

          <template #totalOrders="{ row }">
            <div>
              <p class="font-medium text-gray-900">{{ row.total_orders }}</p>
              <p class="text-sm text-gray-600">orders</p>
            </div>
          </template>

          <template #totalSpent="{ row }">
            <p class="font-semibold text-gray-900">{{ formatCurrency(row.total_spent) }}</p>
          </template>

          <template #type="{ row }">
            <Badge :variant="row.repeat_count > 0 ? 'success' : 'info'">
              {{ row.repeat_count > 0 ? 'Setia' : 'Baru' }}
            </Badge>
          </template>

          <template #actions="{ row }">
            <div class="flex gap-2">
              <button
                @click="viewCustomerDetail(row.id)"
                class="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Detail"
              >
                <i class="pi pi-eye"></i>
              </button>
            </div>
          </template>
        </Table>
      </Card>

      <!-- Customer Detail Modal -->
      <Modal :isOpen="isDetailModalOpen" title="Detail Pelanggan" @close="isDetailModalOpen = false">
        <div v-if="selectedCustomer" class="space-y-4">
          <div>
            <p class="text-sm text-gray-600">Nama</p>
            <p class="font-semibold text-gray-900">{{ selectedCustomer.name }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Telepon</p>
            <p class="font-semibold text-gray-900">{{ selectedCustomer.phone }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Total Pembelian</p>
            <p class="font-semibold text-gray-900">{{ formatCurrency(selectedCustomer.total_spent) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Total Orders</p>
            <p class="font-semibold text-gray-900">{{ selectedCustomer.total_orders }}</p>
          </div>

          <!-- Recent Orders -->
          <div class="mt-6 pt-6 border-t">
            <p class="text-sm font-semibold text-gray-900 mb-3">Pesanan Terakhir</p>
            <div class="space-y-2">
              <div
                v-for="order in selectedCustomer.recentOrders"
                :key="order.id"
                class="flex justify-between text-sm"
              >
                <span class="text-gray-700">{{ order.order_number }}</span>
                <span class="font-medium">{{ formatCurrency(order.total_amount) }}</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Select from '@/components/ui/Select.vue'
import Table from '@/components/ui/Table.vue'
import Badge from '@/components/ui/Badge.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import Modal from '@/components/ui/Modal.vue'
import { formatCurrency } from '@/utils/formatters'

const isLoading = ref(false)
const searchQuery = ref('')
const filterType = ref('')
const isDetailModalOpen = ref(false)
const selectedCustomer = ref<any>(null)

const tableColumns = [
  { key: 'name', label: 'Nama Pelanggan' },
  { key: 'totalOrders', label: 'Total Orders' },
  { key: 'totalSpent', label: 'Total Belanja' },
  { key: 'type', label: 'Tipe Pelanggan' },
]

const customers = ref<any[]>([
  {
    id: '1',
    name: 'John Doe',
    phone: '0812-3456-7890',
    email: 'john@example.com',
    total_orders: 5,
    total_spent: 500000,
    repeat_count: 4,
    recentOrders: [
      { id: '1', order_number: 'ORD-20260625-001', total_amount: 125000 },
      { id: '2', order_number: 'ORD-20260624-005', total_amount: 155000 },
    ],
  },
  {
    id: '2',
    name: 'Jane Smith',
    phone: '0898-7654-3210',
    email: 'jane@example.com',
    total_orders: 1,
    total_spent: 225000,
    repeat_count: 0,
    recentOrders: [
      { id: '3', order_number: 'ORD-20260625-002', total_amount: 225000 },
    ],
  },
])

const filteredCustomers = computed(() => {
  return customers.value.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                       c.phone.includes(searchQuery.value)
    const matchType = !filterType.value ||
                     (filterType.value === 'repeat' && c.repeat_count > 0) ||
                     (filterType.value === 'new' && c.repeat_count === 0)
    return matchSearch && matchType
  })
})

function applyFilters() {
  // API call would happen here
  console.log('Applying filters', { searchQuery: searchQuery.value, filterType: filterType.value })
}

function viewCustomerDetail(customerId: string) {
  selectedCustomer.value = customers.value.find(c => c.id === customerId)
  isDetailModalOpen.value = true
}
</script>
