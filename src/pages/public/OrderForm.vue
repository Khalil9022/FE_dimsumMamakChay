<template>
  <PublicLayout>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Pesan Dimsum</h1>
        <p class="text-gray-600">Isi form di bawah dan kami akan segera memproses pesanan Anda</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Form -->
        <div class="lg:col-span-2">
          <form @submit.prevent="submitOrder" class="space-y-6">
            <!-- Customer Info -->
            <Card>
              <template #header>
                <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <i class="pi pi-user"></i> Informasi Pelanggan
                </h3>
              </template>

              <div class="space-y-4">
                <Input
                  v-model="form.name"
                  label="Nama Lengkap"
                  :error="errors.name"
                  required
                />
                <Input
                  v-model="form.phone"
                  label="Nomor Telepon"
                  placeholder="08xx-xxxx-xxxx"
                  :error="errors.phone"
                  required
                />
                <Input
                  v-model="form.email"
                  type="email"
                  label="Email"
                  :error="errors.email"
                />
              </div>
            </Card>

            <!-- Delivery Info -->
            <Card>
              <template #header>
                <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <i class="pi pi-map-marker"></i> Informasi Pengiriman
                </h3>
              </template>

              <div class="space-y-4">
                <Select
                  v-model="form.deliveryMethod"
                  label="Metode Pengiriman"
                  :options="deliveryMethods"
                  required
                />

                <Input
                  v-model="form.address"
                  type="textarea"
                  label="Alamat Lengkap"
                  placeholder="Jl. ... No. ..., Kota ..."
                  :error="errors.address"
                  required
                />

                <div class="grid grid-cols-2 gap-4">
                  <Input
                    v-model="form.city"
                    label="Kota"
                    required
                  />
                  <Input
                    v-model="form.postalCode"
                    label="Kode Pos"
                  />
                </div>
              </div>
            </Card>

            <!-- Items -->
            <Card>
              <template #header>
                <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <i class="pi pi-shopping-cart"></i> Pesanan Anda ({{ orderCart.items.length }})
                </h3>
              </template>

              <div v-if="orderCart.items.length > 0" class="space-y-4">
                <div
                  v-for="item in orderCart.items"
                  :key="item.product_id"
                  class="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div>
                    <p class="font-medium text-gray-900">{{ item.product?.name }}</p>
                    <p class="text-sm text-gray-600">{{ item.qty }} x {{ formatCurrency(item.unit_price) }}</p>
                  </div>
                  <div class="flex items-center gap-3">
                    <p class="font-semibold text-gray-900">{{ formatCurrency(item.subtotal) }}</p>
                    <button
                      @click="removeFromCart(item.product_id)"
                      class="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <i class="pi pi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div v-else class="text-center py-8 text-gray-600">
                <i class="pi pi-inbox text-4xl text-gray-300 block mb-2"></i>
                <p>Tidak ada item dalam pesanan</p>
              </div>
            </Card>

            <!-- Notes -->
            <Card>
              <template #header>
                <h3 class="text-lg font-semibold text-gray-900">Catatan Khusus</h3>
              </template>

              <Input
                v-model="form.notes"
                type="textarea"
                placeholder="Contoh: kurangi cabai, lebih pedas, dll"
                label="Catatan untuk pesanan (opsional)"
              />
            </Card>

            <!-- Submit -->
            <Button
              type="submit"
              class="w-full"
              :isLoading="isSubmitting"
              size="lg"
            >
              <i class="pi pi-check mr-2"></i> {{ isSubmitting ? 'Processing...' : 'Konfirmasi Pesanan' }}
            </Button>
          </form>
        </div>

        <!-- Summary -->
        <div>
          <Card variant="highlighted">
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900">Ringkasan Pesanan</h3>
            </template>

            <div class="space-y-4">
              <!-- Items Summary -->
              <div v-if="orderCart.items.length > 0" class="space-y-2 pb-4 border-b border-gray-200">
                <div
                  v-for="item in orderCart.items"
                  :key="item.product_id"
                  class="flex justify-between text-sm"
                >
                  <span class="text-gray-700">{{ item.qty }}x {{ item.product?.name }}</span>
                  <span class="font-medium">{{ formatCurrency(item.subtotal) }}</span>
                </div>
              </div>

              <!-- Totals -->
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-gray-700">Subtotal</span>
                  <span class="font-medium">{{ formatCurrency(subtotal) }}</span>
                </div>

                <div v-if="deliveryFee > 0" class="flex justify-between">
                  <span class="text-gray-700">Ongkir</span>
                  <span class="font-medium">{{ formatCurrency(deliveryFee) }}</span>
                </div>

                <div class="border-t border-gray-200 pt-2 flex justify-between">
                  <span class="font-semibold text-gray-900">Total</span>
                  <span class="font-bold text-xl text-orange-600">{{ formatCurrency(total) }}</span>
                </div>
              </div>

              <!-- WhatsApp CTA -->
              <a
                href="https://wa.me/6285717912884"
                target="_blank"
                class="block text-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                <i class="pi pi-whatsapp mr-2"></i> Chat WhatsApp
              </a>
            </div>
          </Card>

          <!-- Info -->
          <Card class="mt-6">
            <h4 class="font-semibold text-gray-900 mb-3">Informasi Pengiriman</h4>
            <div class="space-y-2 text-sm text-gray-600">
              <p><strong>⏱️ Waktu:</strong> 1-2 jam</p>
              <p><strong>🚚 Area:</strong> Jakarta & sekitarnya</p>
              <p><strong>📞 Info:</strong> 0857-1791-2884</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Select from '@/components/ui/Select.vue'
import Button from '@/components/ui/Button.vue'
import { formatCurrency } from '@/utils/formatters'

const ordersStore = useOrdersStore()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  deliveryMethod: 'delivery',
  address: '',
  city: '',
  postalCode: '',
  notes: '',
})

const errors = reactive({
  name: '',
  phone: '',
  email: '',
  address: '',
})

const isSubmitting = ref(false)

const deliveryMethods = [
  { label: 'Pengiriman (Rp 20.000)', value: 'delivery' },
  { label: 'Pickup (Gratis)', value: 'pickup' },
]

const deliveryFee = computed(() => {
  return form.deliveryMethod === 'delivery' ? 20000 : 0
})

const subtotal = computed(() => {
  return ordersStore.orderCart.items.reduce((sum, item) => sum + item.subtotal, 0)
})

const total = computed(() => {
  return subtotal.value + deliveryFee.value
})

const orderCart = computed(() => ordersStore.orderCart)

function validateForm() {
  let isValid = true

  if (!form.name.trim()) {
    errors.name = 'Nama harus diisi'
    isValid = false
  } else {
    errors.name = ''
  }

  if (!form.phone.trim()) {
    errors.phone = 'Nomor telepon harus diisi'
    isValid = false
  } else {
    errors.phone = ''
  }

  if (!form.address.trim()) {
    errors.address = 'Alamat harus diisi'
    isValid = false
  } else {
    errors.address = ''
  }

  return isValid
}

async function submitOrder() {
  if (!validateForm()) {
    return
  }

  if (orderCart.value.items.length === 0) {
    alert('Pilih minimal 1 produk')
    return
  }

  isSubmitting.value = true

  try {
    // Prepare order data
    const orderData = {
      customer_id: null, // New customer
      order_date: new Date().toISOString().split('T')[0],
      items: orderCart.value.items.map(item => ({
        product_id: item.product_id,
        qty: item.qty,
      })),
      delivery_address: form.address,
      notes: form.notes,
    }

    // Create order
    const order = await ordersStore.createOrder(orderData)

    // Show success message
    alert(`Pesanan berhasil dibuat! Order #${order.order_number}\n\nSilakan hubungi kami melalui WhatsApp untuk konfirmasi.`)

    // Clear cart
    ordersStore.clearCart()

    // Reset form
    Object.keys(form).forEach(key => {
      form[key as keyof typeof form] = ''
    })
  } catch (error) {
    alert('Gagal membuat pesanan. Silakan coba lagi.')
  } finally {
    isSubmitting.value = false
  }
}

function removeFromCart(productId: string) {
  ordersStore.removeFromCart(productId)
}
</script>
