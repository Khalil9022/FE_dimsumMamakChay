<template>
  <Teleport to="body">
    <div v-if="isVisible" class="fixed bottom-4 right-4 z-50 max-w-md">
      <div
        :class="[
          'flex items-start gap-3 px-4 py-3 rounded-lg text-white shadow-lg animation-slide-in',
          `bg-${typeColor}-500`,
        ]"
      >
        <i :class="['pi', `pi-${typeIcon}`, 'mt-0.5 text-lg']"></i>

        <div class="flex-1">
          <h3 class="font-semibold">{{ title }}</h3>
          <p v-if="message" class="text-sm opacity-90">{{ message }}</p>
        </div>

        <button
          @click="close"
          class="text-white hover:opacity-75 transition-opacity"
        >
          <i class="pi pi-times"></i>
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface Props {
  type?: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  autoClose?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  duration: 4000,
  autoClose: true,
})

const isVisible = ref(true)

const typeColor = computed(() => {
  switch (props.type) {
    case 'success':
      return 'green'
    case 'error':
      return 'red'
    case 'warning':
      return 'orange'
    default:
      return 'blue'
  }
})

const typeIcon = computed(() => {
  switch (props.type) {
    case 'success':
      return 'check-circle'
    case 'error':
      return 'exclamation-circle'
    case 'warning':
      return 'info-circle'
    default:
      return 'bell'
  }
})

function close() {
  isVisible.value = false
}

onMounted(() => {
  if (props.autoClose) {
    setTimeout(close, props.duration)
  }
})
</script>

<style scoped>
.animation-slide-in {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
