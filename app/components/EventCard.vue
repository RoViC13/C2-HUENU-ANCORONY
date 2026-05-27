<script setup lang="ts">
import type { Evento } from '~/types/evento'

defineProps<{
  evento: Evento
}>()

const emit = defineEmits<{
  inscribirse: [evento: Evento]
}>()
</script>

<template>

  <div
    class="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow"
  >

    <!-- imagen -->
    <img
      :src="evento.imagen"
      alt="Evento"
      class="w-full h-48 object-cover rounded-lg mb-4"
    >

    <!-- tipo -->
    <span
      class="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded"
    >
      EVENTO
    </span>

    <!-- titulo -->
    <h3 class="text-black font-semibold mt-4 text-lg">
      {{ evento.titulo }}
    </h3>

    <!-- fecha -->
    <p class="text-sm text-gray-500 mt-3">
      📅
      {{
        new Date(evento.fecha)
          .toLocaleDateString('es-CL')
      }}
    </p>

    <!-- lugar -->
    <p class="text-sm text-gray-500">
      📍 {{ evento.lugar }}
    </p>

    <!-- inscritos -->
    <p class="text-sm text-gray-500 mt-2">
      👥 {{ evento._count?.inscripciones || 0 }} inscritos
    </p>

    <!-- valor -->
    <p class="text-sm text-green-600 mt-3 font-medium">

      <span v-if="evento.valor > 0">
        ${{ evento.valor }}
      </span>

      <span v-else>
        Gratis
      </span>

    </p>

    <!-- botón -->
    <UButton
      color="primary"
      class="mt-5 w-full"
      @click="emit('inscribirse', evento)"
    >
      Inscribirse
    </UButton>

  </div>

</template>