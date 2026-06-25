<template>
  <div v-if="type === 'text'" :class="['h-4 bg-gray-200 rounded-full animation-pulse', className]"></div>
  <div v-else-if="type === 'circle'" :class="['w-12 h-12 bg-gray-200 rounded-full animation-pulse', className]"></div>
  <div v-else-if="type === 'card'" class="space-y-4">
    <div class="h-40 bg-gray-200 rounded-lg animation-pulse"></div>
    <div class="space-y-2">
      <div class="h-4 bg-gray-200 rounded animation-pulse"></div>
      <div class="h-4 bg-gray-200 rounded animation-pulse w-5/6"></div>
    </div>
  </div>
  <div v-else-if="type === 'table'" class="space-y-3">
    <div v-for="i in rows" :key="i" class="flex gap-4">
      <div class="h-4 bg-gray-200 rounded animation-pulse flex-1"></div>
      <div class="h-4 bg-gray-200 rounded animation-pulse flex-1"></div>
      <div class="h-4 bg-gray-200 rounded animation-pulse flex-1"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  type?: 'text' | 'circle' | 'card' | 'table'
  className?: string
  rows?: number
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  rows: 5,
})
</script>

<style scoped>
.animation-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
