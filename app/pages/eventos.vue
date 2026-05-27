<script setup lang="ts">
import type { Evento } from '~/types/evento'

// se obtiene eventos desde api
const { data: eventos, pending, error, refresh } = await useFetch<Evento[]>('/api/eventos')

const mostrarFormulario = ref(false)
// guardar evento seleccionado para inscripcion <tipo de dato 
const eventoSeleccionado = ref<Evento | null>(null)

const guardando = ref(false)

const errorFormulario = ref('')

//datos de el formulario de inscripcion
const formInscripcion = reactive({
  nombre: '',
  apellido: '',
  email: ''
})

function abrirFormulario(evento: Evento) {
  eventoSeleccionado.value = evento
  mostrarFormulario.value = true
}

function limpiarFormulario() {
  formInscripcion.nombre = ''
  formInscripcion.apellido = ''
  formInscripcion.email = ''
  errorFormulario.value = ''
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  limpiarFormulario()
}

async function guardarInscripcion() {
  errorFormulario.value = ''
  guardando.value = true

  try {
    await $fetch('/api/inscripciones', {
      method: 'POST',
      body: {
        nombre: formInscripcion.nombre,
        apellido: formInscripcion.apellido,
        email: formInscripcion.email,
        eventoId: eventoSeleccionado.value?.id
      }
    })

    cerrarFormulario()

  } catch (err: any) {
    errorFormulario.value = 'No se pudo realizar la inscripción'
  } finally {
    guardando.value = false
  }
}
</script>

<template>
  <div class="bg-gray-100 min-h-screen flex flex-col">

    <!-- hero -->
    <header class="bg-blue-700 text-white py-12">
      <div class="max-w-7xl mx-auto px-4">

        <div class="flex items-center justify-between flex-wrap gap-4">

          <div>
            <h1 class="text-3xl md:text-5xl font-bold mb-2">
              Todos los Eventos
            </h1>

            <p class="text-blue-100">
              Descubre todas las actividades culturales y estudiantiles
            </p>
          </div>

          <!-- boton actualizar -->
          <UButton
            icon="i-heroicons-arrow-path"
            color="primary"
            variant="soft"
            :loading="pending"
            @click="refresh()"
          >
            Actualizar
          </UButton>

        </div>

      </div>
    </header>

    <!-- eventos -->
    <section class="py-12 bg-gray-100 flex-1">
      <div class="max-w-7xl mx-auto px-4">

        <!-- loading -->
        <div
          v-if="pending"
          class="bg-white rounded-xl shadow p-10 text-center"
        >
          <p class="text-gray-500">
            Cargando eventos...
          </p>
        </div>

        <!-- error -->
        <UAlert
          v-if="error"
          color="error"
          variant="soft"
          title="Error al cargar eventos"
          icon="i-heroicons-exclamation-triangle"
          class="mb-6"
        />

        <!-- grid de eventos -->
        <div
          v-if="eventos && eventos.length > 0"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >

          <!-- cards -->
          <div
            v-for="evento in eventos"
            :key="evento.id"
            class="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow"
          >

            <!-- imagen -->
            <img
              :src="evento.imagen"
              alt="Evento"
              class="w-full h-48 object-cover rounded-lg mb-4"
            >

            <!-- titulo -->
            <h3 class="text-black font-semibold mt-4 text-lg">
              {{ evento.titulo }}
            </h3>

            <!-- fecha -->
            <p class="text-sm text-gray-500 mt-3">
              📅
              {{evento.fecha}}
            </p>

            <!-- lugar / ubicacion de evento -->
            <p class="text-sm text-gray-500">
              📍 {{ evento.lugar }}
            </p>
            <!-- inscritos en evento -->
              <p class="text-sm text-gray-500 mt-2">
              👥 {{ evento._count?.inscripciones || 0 }} inscritos
              </p>

            <!-- valor de evento -->
            <p class="text-sm text-green-600 mt-3 font-medium">
              
              <span v-if="evento.valor > 0">
                ${{ evento.valor }}
              </span>

              <span v-else>
                Gratis
              </span>
            </p>

            <!-- boton inscribirse  -->
            <UButton
              color="primary"
              class="mt-5 w-full"
              @click="abrirFormulario(evento)"
            >
              Inscribirse
            </UButton>

          </div>

        </div>

        <!-- cuando no hay eventos -->
        <div
          v-if="!pending && eventos?.length === 0"
          class="bg-white rounded-xl shadow p-10 text-center"
        >
          <p class="text-gray-500">
            No hay eventos disponibles
          </p>
        </div>

      </div>
    </section>



    <!-- ventana de inscripción -->
    <baseFormModal v-model:open="mostrarFormulario"
    title="Inscripcion">

        <div class="bg-white p-6 space-y-5">

          <!-- titulo -->
          <div>
            <h2 class="text-2xl font-bold text-black">
              Inscripción
            </h2>
          </div>

          <!-- nombre -->
          <UFormField label="Nombre">
            <UInput
              v-model="formInscripcion.nombre"
              class="w-full"
              placeholder="Ingrese su nombre"
            />
          </UFormField>

          <!-- apellido -->
          <UFormField label="Apellido">
            <UInput
              v-model="formInscripcion.apellido"
              class="w-full"
              placeholder="Ingrese su apellido"
            />
          </UFormField>

          <!-- email -->
          <UFormField label="Correo">
            <UInput
              v-model="formInscripcion.email"
              class="w-full"
              placeholder="correo@usm.cl"
            />
          </UFormField>

          <!-- error -->
          <UAlert
            v-if="errorFormulario"
            color="error"
            variant="soft"
            icon="i-heroicons-exclamation-circle"
            :title="errorFormulario"
          />

          <!-- botones -->
          <div class="flex justify-end gap-3 pt-2">

            <UButton
              color="neutral"
              variant="soft"
              @click="cerrarFormulario"
            >
              Cancelar
            </UButton>

            <UButton
              color="primary"
              :loading="guardando"
              @click="guardarInscripcion"
            >
              Guardar Inscripción
            </UButton>

          </div>

        </div>
    </baseFormModal>

  </div>
</template>