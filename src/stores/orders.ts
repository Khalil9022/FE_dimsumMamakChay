import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/services/supabase'

export interface CartItem {
  product_id: string
  product: any
  qty: number
  unit_price: number
}

export const useOrdersStore = defineStore('orders', () => {
  const cart = ref<CartItem[]>([])
  const orders = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const cartTotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + (item.unit_price * item.qty), 0)
  })

  const cartItemCount = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.qty, 0)
  })

  function addToCart(productId: string, product: any, qty: number, unitPrice: number) {
    const existing = cart.value.find(item => item.product_id === productId)
    if (existing) {
      existing.qty += qty
    } else {
      cart.value.push({ product_id: productId, product, qty, unit_price: unitPrice })
    }
  }

  function removeFromCart(productId: string) {
    cart.value = cart.value.filter(item => item.product_id !== productId)
  }

  function updateCartQty(productId: string, qty: number) {
    const item = cart.value.find(i => i.product_id === productId)
    if (item) item.qty = qty
  }

  function clearCart() {
    cart.value = []
  }

  async function createOrder(orderData: any) {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single()

      if (err) throw err

      // Create order items
      const orderItems = cart.value.map(item => ({
        order_id: data.id,
        product_id: item.product_id,
        qty: item.qty,
        unit_price: item.unit_price
      }))

      const { error: itemsErr } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsErr) throw itemsErr

      clearCart()
      return data
    } catch (err: any) {
      error.value = err.message
      console.error('Create order error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  async function fetchOrders() {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('orders')
        .select('*, order_items(*, products(*))')
        .order('created_at', { ascending: false })

      if (err) throw err
      orders.value = data || []
    } catch (err: any) {
      error.value = err.message
      console.error('Fetch orders error:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    cart,
    orders,
    loading,
    error,
    cartTotal,
    cartItemCount,
    addToCart,
    removeFromCart,
    updateCartQty,
    clearCart,
    createOrder,
    fetchOrders
  }
})
