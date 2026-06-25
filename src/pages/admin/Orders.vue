<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-900">Pesanan</h1>
      </div>

      <!-- Filters -->
      <Card>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            v-model="filters.status"
            :options="statusOptions"
            placeholder="Semua Status"
          />
          <Select
            v-model="filters.paymentStatus"
            :options="paymentStatusOptions"
            placeholder="Semua Pembayaran"
          />
          <Input
            v-model="dateFrom"
            type="date"
            label="Dari Tanggal"
          />
          <Input
            v-model="dateTo"
            type="date"
            label="Sampai Tanggal"
          />
        </div>
      </Card>

      <!-- Orders Table -->
      <Card>
        <Skeleton v-if="isLoading" type="table" :rows="5" />
        <Table v-else :columns="tableColumns" :rows="orders" has-actions>
          <template #orderNumber="{ row }">
            <p class="font-mono font-medium text-gray-900">{{ row.order_number }}</p>
          </template>

          <template #customer="{ row }">
            <div>
              <p class="font-medium text-gray-900">{{ row.customer_name }}</p>
              <p class="text-sm text-gray-600">{{ row.customer_phone }}</p>
            </div>
          </template>

          <template #date="{ row }">
            {{ formatDate(row.order_date) }}
          </template>

          <template #amount="{ row }">
            <p class="font-medium text-gray-900">{{ formatCurrency(row.total_amount) }}</p>
          </template>

          <template #status="{ row }">
            <Badge :variant="getStatusBadgeVariant(row.status)">
              {{ getStatusLabel(row.status) }}
            </Badge>
          </template>

          <template #paymentStatus="{ row }">
            <Badge :variant="getPaymentBadgeVariant(row.payment_status)">
              {{ getPaymentLabel(row.payment_status) }}
            </Badge>
          </template>

          <template #actions="{ row }">
            <div class="flex gap-2">
              <button
                @click="openOrderDetail(row.id)"
                class="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Detail"
              >
                <i class="pi pi-eye"></i>
              </button>
              <button
                v-if="row.status !== 'delivered'"
                @click="openStatusModal(row)"
                class="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                title="Update Status"
              >
                <i class="pi pi-arrow-right"></i>
              </button>
            </div>
          </template>
        </Table>
      </Card>

      <!-- Update Status Modal -->
      <Modal :isOpen="isStatusModalOpen" title="Update Status Pesanan" @close="isStatusModalOpen = false">
        <div v-if="selectedOrder" class="space-y-4">
          <p><strong>Order:</strong> {{ selectedOrder.order_number }}</p>
          <Select
            v-model="newStatus"
            :options="statusOptions"
            label="Status Baru"
          />
          <Input
            v-model="statusNotes"
            type="textarea"
            placeholder="Catatan status..."
            label="Catatan"
          />
        </div>
        <template #footer>
          <Button variant="secondary" @click="isStatusModalOpen = false">Batal</Button>
          <Button @click="updateOrderStatus">Update</Button>
        </template>
      </Modal>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { formatDate, formatCurrency } from '@/utils/formatters'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Select from '@/components/ui/Select.vue'
import Badge from '@/components/ui/Badge.vue'
import Table from '@/components/ui/Table.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import Modal from '@/components/ui/Modal.vue'

const isLoading = ref(false)
const isStatusModalOpen = ref(false)
const selectedOrder = ref<any>(null)
const newStatus = ref('')
const statusNotes = ref('')

const filters = reactive({
  status: '',
  paymentStatus: '',
})

const dateFrom = ref('')
const dateTo = ref('')

const statusOptions = [
  { label: 'Pending', value: 'pending' },
  { label: 'Preparing', value: 'preparing' },
  { label: 'Ready', value: 'ready' },
  { label: 'On Delivery', value: 'on_delivery' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
]

const paymentStatusOptions = [
  { label: 'Pending', value: 'pending' },
  { label: 'Paid', value: 'paid' },
  { label: 'Failed', value: 'failed' },
  { label: 'Refunded', value: 'refunded' },
]

const tableColumns = [
  { key: 'orderNumber', label: 'Order #' },
  { key: 'customer', label: 'Pelanggan' },
  { key: 'date', label: 'Tanggal' },
  { key: 'amount', label: 'Total' },
  { key: 'status', label: 'Status' },
  { key: 'paymentStatus', label: 'Pembayaran' },
]

const orders = ref<any[]>([
  {
    id: '1',
    order_number: 'ORD-20260625-001',
    customer_name: 'John Doe',
    customer_phone: '0812-3456-7890',
    order_date: '2026-06-25',
    total_amount: 125000,
    status: 'pending',
    payment_status: 'pending',
  },
  {
    id: '2',
    order_number: 'ORD-20260625-002',
    customer_name: 'Jane Smith',
    customer_phone: '0898-7654-3210',
    order_date: '2026-06-25',
    total_amount: 225000,
    status: 'ready',
    payment_status: 'paid',
  },
])

function getStatusLabel(status: string) {
  const map: Record<string, string> = {
    pending: 'Pending',
    preparing: 'Sedang Disiapkan',
    ready: 'Siap Diambil',
    on_delivery: 'Dalam Pengiriman',
    delivered: 'Terkirim',
    cancelled: 'Dibatalkan',
  }
  return map[status] || status
}

function getPaymentLabel(status: string) {
  const map: Record<string, string> = {
    pending: 'Pending',
    paid: 'Lunas',
    failed: 'Gagal',
    refunded: 'Refund',
  }
  return map[status] || status
}

function getStatusBadgeVariant(status: string) {
  const map: Record<string, any> = {
    pending: 'warning',
    preparing: 'info',
    ready: 'success',
    on_delivery: 'info',
    delivered: 'success',
    cancelled: 'error',
  }
  return map[status] || 'default'
}

function getPaymentBadgeVariant(status: string) {
  const map: Record<string, any> = {
    pending: 'warning',
    paid: 'success',
    failed: 'error',
    refunded: 'info',
  }
  return map[status] || 'default'
}

function openStatusModal(order: any) {
  selectedOrder.value = order
  newStatus.value = ''
  statusNotes.value = ''
  isStatusModalOpen.value = true
}

async function updateOrderStatus() {
  // API call to update status
  console.log('Updating order status:', selectedOrder.value.id, newStatus.value)
  isStatusModalOpen.value = false
}

function openOrderDetail(id: string) {
  // Navigate to order detail
  console.log('Opening order detail:', id)
}
</script>
