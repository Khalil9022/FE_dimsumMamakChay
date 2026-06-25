export interface Product {
  id: string
  name: string
  slug: string
  category: string
  description: string
  photo_url?: string
  price_cost: number
  price_sell: number
  stock_quantity: number
  reorder_point: number
  rating?: number
  is_bestseller?: boolean
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  customer_id?: string
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  total_amount: number
  delivery_method: 'pickup' | 'delivery'
  delivery_address?: string
  notes?: string
  payment_status: 'unpaid' | 'paid' | 'refunded'
  created_at: string
  updated_at: string
  customer?: Customer
  order_items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  qty: number
  unit_price: number
  product?: Product
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  role: 'admin' | 'customer'
}
