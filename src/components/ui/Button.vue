<template>
  <button
    :class="[
      'inline-flex items-center justify-center font-medium transition-all duration-200',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      sizeClasses,
      variantClasses,
    ]"
    :style="buttonStyle"
    :disabled="disabled || isLoading"
    v-bind="$attrs"
  >
    <i v-if="isLoading" class="pi pi-spin pi-spinner mr-2"></i>
    <i v-else-if="icon" :class="['pi', `pi-${icon}`, { 'mr-2': $slots.default }]"></i>

    <span v-if="$slots.default">
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  isLoading?: boolean
  icon?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  isLoading: false,
})

const variantClasses = computed(() => {
  const base = 'rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2'

  switch (props.variant) {
    case 'primary':
      return `${base} hover:brightness-110`
    case 'secondary':
      return `${base} hover:brightness-95`
    case 'danger':
      return `${base} hover:brightness-110`
    case 'ghost':
      return `${base} border`
    default:
      return base
  }
})

const buttonStyle = computed(() => {
  switch (props.variant) {
    case 'primary':
      return { backgroundColor: '#FB923C', color: 'white' }
    case 'secondary':
      return { backgroundColor: '#E5E7EB', color: '#1F2937' }
    case 'danger':
      return { backgroundColor: '#EF4444', color: 'white' }
    case 'ghost':
      return { color: '#FB923C', borderColor: '#FB923C' }
    default:
      return {}
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-2 text-sm'
    case 'md':
      return 'px-4 py-2.5 text-base'
    case 'lg':
      return 'px-6 py-3 text-lg'
    default:
      return 'px-4 py-2.5 text-base'
  }
})
</script>
