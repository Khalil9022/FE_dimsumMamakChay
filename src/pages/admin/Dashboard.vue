<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl md:text-3xl font-black text-gray-800">Dashboard</h1>
          <p class="text-sm text-gray-500 mt-1">Ringkasan penjualan & laporan keuangan</p>
        </div>
        <select
          v-model="selectedPeriod"
          class="px-4 py-2.5 bg-white border border-orange-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-orange-400 shadow-sm cursor-pointer"
        >
          <option value="this_month">Bulan Ini</option>
          <option value="last_month">Bulan Lalu</option>
          <option value="last_3_months">3 Bulan Terakhir</option>
        </select>
      </div>

      <!-- Sample data notice -->
      <div class="flex items-center gap-2 px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
        <span>ℹ️</span>
        <span>Menampilkan <b>data contoh</b>. Akan otomatis terisi dari database setelah ada transaksi.</span>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div
          v-for="kpi in kpiCards"
          :key="kpi.label"
          class="bg-white rounded-2xl p-5 shadow-sm border border-orange-100 hover:shadow-md transition-shadow"
        >
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-gray-500 font-medium">{{ kpi.label }}</p>
              <p class="text-2xl font-black text-gray-800 mt-1">{{ kpi.value }}</p>
            </div>
            <div :class="['w-11 h-11 rounded-xl flex items-center justify-center', kpi.bg]" v-html="kpi.icon"></div>
          </div>
          <div class="flex items-center gap-1 mt-3 text-xs font-semibold" :class="kpi.up ? 'text-green-600' : 'text-red-500'">
            <span>{{ kpi.up ? '▲' : '▼' }} {{ kpi.change }}</span>
            <span class="text-gray-400 font-normal">vs periode lalu</span>
          </div>
        </div>
      </div>

      <!-- Chart + Top Products -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Sales Chart -->
        <div class="lg:col-span-2 bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-orange-100">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="font-bold text-gray-800">Tren Penjualan</h2>
              <p class="text-xs text-gray-400">Pendapatan harian (14 hari terakhir)</p>
            </div>
          </div>
          <div ref="chartEl"></div>
        </div>

        <!-- Top Products -->
        <div class="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-orange-100">
          <h2 class="font-bold text-gray-800 mb-4">Produk Terlaris</h2>
          <div class="space-y-4">
            <div v-for="(p, i) in topProducts" :key="p.name">
              <div class="flex items-center justify-between text-sm mb-1.5">
                <span class="font-medium text-gray-700">{{ i + 1 }}. {{ p.name }}</span>
                <span class="font-bold text-gray-800">{{ p.qty }} pcs</span>
              </div>
              <div class="h-2 bg-orange-50 rounded-full overflow-hidden">
                <div
                  class="h-full bg-gradient-to-r from-orange-400 to-red-400 rounded-full"
                  :style="{ width: p.percent + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Sales (input manual oleh admin) -->
      <div class="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-orange-100">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="font-bold text-gray-800">Penjualan Terbaru</h2>
            <p class="text-xs text-gray-400">Data penjualan yang diinput admin</p>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-gray-400 border-b border-orange-100">
                <th class="pb-3 font-semibold">Tanggal</th>
                <th class="pb-3 font-semibold">Item</th>
                <th class="pb-3 font-semibold text-center">Qty</th>
                <th class="pb-3 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in recentSales" :key="s.id" class="border-b border-orange-50 last:border-0">
                <td class="py-3 font-medium text-gray-700">{{ s.date }}</td>
                <td class="py-3 text-gray-600">{{ s.items }}</td>
                <td class="py-3 text-center text-gray-600">{{ s.qty }}</td>
                <td class="py-3 text-right font-semibold text-gray-800">{{ formatCurrency(s.total) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import ApexCharts from 'apexcharts'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { formatCurrency } from '@/utils/formatters'

const selectedPeriod = ref('this_month')

// === SAMPLE DATA (akan diganti data dari Supabase/backend) ===
const kpiCards = [
  {
    label: 'Pendapatan',
    value: 'Rp 12,45 jt',
    change: '12%',
    up: true,
    bg: 'bg-green-100 text-green-600',
    icon: '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/></svg>',
  },
  {
    label: 'Total Transaksi',
    value: '156',
    change: '8%',
    up: true,
    bg: 'bg-orange-100 text-orange-600',
    icon: '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>',
  },
  {
    label: 'Dimsum Terjual',
    value: '2.340 pcs',
    change: '15%',
    up: true,
    bg: 'bg-amber-100 text-amber-600',
    icon: '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',
  },
  {
    label: 'Rata-rata / Transaksi',
    value: 'Rp 79.800',
    change: '3%',
    up: true,
    bg: 'bg-blue-100 text-blue-600',
    icon: '<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>',
  },
]

const topProducts = [
  { name: 'Dimsum Ayam', qty: 820, percent: 100 },
  { name: 'Dimsum Udang', qty: 645, percent: 79 },
  { name: 'Dimsum Mix', qty: 510, percent: 62 },
  { name: 'Dimsum Vegetarian', qty: 365, percent: 45 },
]

const recentSales = [
  { id: 1, date: '24 Jun 2026', items: 'Dimsum Ayam, Udang', qty: 8, total: 210000 },
  { id: 2, date: '24 Jun 2026', items: 'Dimsum Mix', qty: 3, total: 84000 },
  { id: 3, date: '23 Jun 2026', items: 'Dimsum Ayam, Vegetarian', qty: 6, total: 135000 },
  { id: 4, date: '23 Jun 2026', items: 'Dimsum Udang', qty: 4, total: 120000 },
  { id: 5, date: '22 Jun 2026', items: 'Dimsum Mix, Ayam', qty: 10, total: 265000 },
]

// === Sales Chart ===
const chartEl = ref<HTMLElement | null>(null)
let chart: ApexCharts | null = null

const salesData = [3.2, 4.1, 3.8, 5.0, 4.6, 6.2, 7.1, 5.4, 6.0, 6.8, 7.5, 6.3, 8.1, 9.0]

onMounted(() => {
  if (!chartEl.value) return
  chart = new ApexCharts(chartEl.value, {
    chart: { type: 'area', height: 280, toolbar: { show: false }, fontFamily: 'inherit' },
    series: [{ name: 'Pendapatan (juta Rp)', data: salesData }],
    colors: ['#FB923C'],
    fill: {
      type: 'gradient',
      gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 100] },
    },
    stroke: { curve: 'smooth', width: 3 },
    dataLabels: { enabled: false },
    grid: { borderColor: '#FED7AA', strokeDashArray: 4 },
    xaxis: {
      categories: Array.from({ length: 14 }, (_, i) => `${i + 1}`),
      labels: { style: { colors: '#9CA3AF' } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { labels: { style: { colors: '#9CA3AF' }, formatter: (v: number) => `${v} jt` } },
    tooltip: { y: { formatter: (v: number) => `Rp ${v} juta` } },
  })
  chart.render()
})

onUnmounted(() => {
  chart?.destroy()
})
</script>
