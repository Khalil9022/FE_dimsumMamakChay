<template>
  <div
    :class="[
      'rounded-lg transition-all',
      variantClasses,
      clickable && 'cursor-pointer hover:shadow-lg',
    ]"
    v-bind="$attrs"
  >
    <div v-if="$slots.header" class="px-6 py-4 border-b border-gray-200">
      <slot name="header" />
    </div>

    <div class="p-6">
      <slot />
    </div>

    <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200 bg-gray-50">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'default' | 'elevated' | 'ghost' | 'highlighted'
  clickable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  clickable: false,
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'elevated':
      return 'bg-white shadow-lg border border-gray-100'
    case 'ghost':
      return 'bg-transparent border border-gray-300'
    case 'highlighted':
      return 'bg-cream border border-orange-200'
    default:
      return 'bg-white border border-gray-200 shadow-md'
  }
})
</script>
