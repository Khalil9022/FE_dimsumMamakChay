<template>
  <div class="w-full">
    <label v-if="label" class="block text-sm font-semibold text-gray-700 mb-2">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <select
      :class="[
        'w-full px-3 py-2.5 border rounded-lg text-base bg-white appearance-none transition-all',
        'focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent cursor-pointer',
        error ? 'border-red-500 bg-red-50' : 'border-gray-300',
        disabled && 'bg-gray-100 cursor-not-allowed opacity-60',
      ]"
      :disabled="disabled"
      v-bind="$attrs"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>

    <i class="pi pi-chevron-down absolute right-3 top-10 text-gray-400 pointer-events-none"></i>

    <div v-if="error" class="mt-1 text-sm text-red-500">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface Option {
  label: string
  value: any
}

interface Props {
  label?: string
  error?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  options: Option[]
}

withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false,
})
</script>
