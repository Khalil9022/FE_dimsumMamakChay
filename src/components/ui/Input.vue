<template>
  <div class="w-full">
    <label v-if="label" class="block text-sm font-semibold text-gray-700 mb-2">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <div class="relative">
      <input
        :class="[
          'w-full px-3 py-2.5 border rounded-lg text-base transition-all',
          'focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent',
          error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-white',
          disabled && 'bg-gray-100 cursor-not-allowed opacity-60',
        ]"
        :disabled="disabled"
        v-bind="$attrs"
      />
      <i v-if="icon" :class="['pi', `pi-${icon}`, 'absolute right-3 top-3 text-gray-400']"></i>
    </div>

    <div v-if="error" class="mt-1 text-sm text-red-500 flex items-center gap-1">
      <i class="pi pi-exclamation-circle"></i>
      {{ error }}
    </div>

    <div v-if="help" class="mt-1 text-sm text-gray-500">
      {{ help }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  error?: string
  help?: string
  icon?: string
  disabled?: boolean
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false,
})
</script>
