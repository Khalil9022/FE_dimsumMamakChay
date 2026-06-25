<template>
  <div id="app" :class="`layout-${layoutClass}`">
    <router-view v-slot="{ Component }">
      <template v-if="Component">
        <Transition name="fade" mode="out-in">
          <component :is="Component" :key="$route.path" />
        </Transition>
      </template>
    </router-view>

    <!-- Floating WhatsApp Button (Home only) -->
    <a
      v-if="route.name === 'home'"
      href="https://wa.me/62895320280097"
      target="_blank"
      rel="noopener noreferrer"
      class="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 overflow-hidden"
      title="Chat dengan kami di WhatsApp"
    >
      <img
        src="@/assets/images/logo_whatsapp.png"
        alt="WhatsApp"
        class="w-full h-full object-cover"
      />
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const layoutClass = computed(() => {
  return route.meta.layout || 'default'
})
</script>

<style scoped>
#app {
  min-height: 100vh;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
