import axios from 'axios'
import { supabase } from './supabase'

/**
 * Axios client untuk memanggil backend Express.
 *
 * Pola A: login terjadi langsung ke Supabase di frontend.
 * Interceptor di bawah mengambil access_token dari session Supabase
 * lalu melampirkannya sebagai header Authorization: Bearer <token>
 * pada setiap request ke backend. Backend lalu memvalidasi token tsb
 * (lihat middleware requireAuth) sebelum mengizinkan akses.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
})

// Lampirkan JWT Supabase ke setiap request
api.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Tangani 401 secara global (token invalid/expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Session invalid atau expired. Silakan login ulang.')
    }
    return Promise.reject(error)
  }
)
