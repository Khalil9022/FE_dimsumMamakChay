<template>
  <div class="overflow-x-auto rounded-lg border border-gray-200">
    <table class="w-full">
      <thead>
        <tr class="bg-gray-900 text-white">
          <th
            v-for="col in columns"
            :key="col.key"
            :class="['px-6 py-3 text-left text-sm font-semibold', col.className]"
          >
            {{ col.label }}
          </th>
          <th v-if="hasActions" class="px-6 py-3 text-right text-sm font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, idx) in rows"
          :key="idx"
          :class="[
            'border-t border-gray-200 hover:bg-gray-50 transition-colors',
            idx % 2 === 0 ? 'bg-white' : 'bg-gray-50',
          ]"
        >
          <td v-for="col in columns" :key="col.key" class="px-6 py-4 text-sm text-gray-900">
            <slot :name="col.key" :row="row">
              {{ row[col.key] }}
            </slot>
          </td>
          <td v-if="hasActions" class="px-6 py-4 text-right">
            <slot name="actions" :row="row" />
          </td>
        </tr>

        <tr v-if="rows.length === 0">
          <td :colspan="columns.length + (hasActions ? 1 : 0)" class="px-6 py-8 text-center text-gray-500">
            <slot name="empty">
              <p>No data available</p>
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
  className?: string
}

interface Props {
  columns: Column[]
  rows: any[]
  hasActions?: boolean
}

withDefaults(defineProps<Props>(), {
  hasActions: false,
})
</script>
