<template>
  <span :class="['inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-medium', variantClasses]">
    <i v-if="icon" :class="['pi', `pi-${icon}`]"></i>
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default'
  icon?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-green-100 text-green-800'
    case 'warning':
      return 'bg-orange-100 text-orange-800'
    case 'error':
      return 'bg-red-100 text-red-800'
    case 'info':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
})
</script>
