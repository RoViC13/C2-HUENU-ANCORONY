<script setup lang="ts">
const route = useRoute()

const isActive = (to: string) => route.path === to

const navigationItems = [
  { label: 'Inicio', to: '/' },
  { label: 'Eventos', to: '/eventos' },
  { label: 'Panel Administrativo', to: '/panel' }
]
</script>

<template>
  <div class="bg-gray-100 min-h-screen flex flex-col">

    <!-- Navbar -->
    <nav class="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">

          <!-- Nombre Página -->
          <div>
            <h1 class="text-xl font-semibold text-black">
              USM Events
            </h1>
          </div>

          <!-- Navegación Desktop -->
          <div class="hidden md:flex items-center gap-4 text-sm font-medium">

            <NuxtLink
              v-for="item in navigationItems"
              :key="item.to"
              :to="item.to"
              class="px-4 py-2 rounded-lg transition-colors"
              :class="
                isActive(item.to)
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
              "
            >
              {{ item.label }}
            </NuxtLink>

          </div>

        </div>
      </div>
    </nav>

    <!-- Navbar móvil -->
    <div class="flex md:hidden flex-col bg-white border-b p-4 gap-3">

      <NuxtLink
        v-for="item in navigationItems"
        :key="item.to"
        :to="item.to"
        class="rounded-lg px-3 py-2 transition-colors"
        :class="
          isActive(item.to)
            ? 'bg-blue-100 text-blue-700'
            : 'text-gray-700 hover:bg-gray-100'
        "
      >
        {{ item.label }}
      </NuxtLink>

    </div>

    <main class="flex-1 p-4 sm:px-6 lg:px-6">
            <slot />
    </main>

    
    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 py-4">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <p class="text-sm">
          Rony Vicente Huenuñanco Gomez - Ingeniería Informática
        </p>
      </div>
    </footer>

  </div>
</template>