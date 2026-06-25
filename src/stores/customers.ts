import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/services/supabase'

export const useCustomersStore = defineStore('customers', () => {
  const customers = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchCustomers() {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false })

      if (err) throw err
      customers.value = data || []
    } catch (err: any) {
      error.value = err.message
      console.error('Fetch customers error:', err)
    } finally {
      loading.value = false
    }
  }

  async function getCustomerById(id: string) {
    try {
      const { data, error: err } = await supabase
        .from('customers')
        .select('*, orders(*)')
        .eq('id', id)
        .single()

      if (err) throw err
      return data
    } catch (err: any) {
      console.error('Get customer error:', err)
      return null
    }
  }

  async function createCustomer(customerData: any) {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('customers')
        .insert(customerData)
        .select()
        .single()

      if (err) throw err
      customers.value.push(data)
      return data
    } catch (err: any) {
      error.value = err.message
      console.error('Create customer error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  async function updateCustomer(id: string, customerData: any) {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('customers')
        .update(customerData)
        .eq('id', id)
        .select()
        .single()

      if (err) throw err
      const index = customers.value.findIndex(c => c.id === id)
      if (index >= 0) customers.value[index] = data
      return data
    } catch (err: any) {
      error.value = err.message
      console.error('Update customer error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    customers,
    loading,
    error,
    fetchCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer
  }
})
