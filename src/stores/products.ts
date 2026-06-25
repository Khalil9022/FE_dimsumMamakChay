import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/services/supabase'

export const useProductsStore = defineStore('products', () => {
  const products = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchProducts(filters?: { category?: string; search?: string }) {
    loading.value = true
    error.value = null
    try {
      let query = supabase.from('products').select('*')

      if (filters?.category) {
        query = query.eq('category', filters.category)
      }

      if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
      }

      const { data, error: err } = await query.order('name')

      if (err) throw err
      products.value = data || []
    } catch (err: any) {
      error.value = err.message
      console.error('Fetch products error:', err)
    } finally {
      loading.value = false
    }
  }

  async function getProductById(id: string) {
    try {
      const { data, error: err } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (err) throw err
      return data
    } catch (err: any) {
      console.error('Get product error:', err)
      return null
    }
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    getProductById
  }
})
