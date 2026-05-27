<script setup lang="ts">
import type { Evento } from '~/types/evento'
import type { Inscripcion } from '~/types/inscripcion'
import type { TableColumn } from '@nuxt/ui'

const { data: eventos, pending, error, refresh } =
  await useFetch<Evento[]>('/api/eventos')

// definir columnas para la tabla
const columns: TableColumn<Evento>[] = [
  {
    accessorKey: 'id',
    header: 'ID'
  },
  {
    accessorKey: 'titulo',
    header: 'Título'
  },
  {
    accessorKey: 'fecha',
    header: 'Fecha'
  },
  {
    accessorKey: 'lugar',
    header: 'Lugar'
  },
  {
    accessorKey: 'valor',
    header: 'Valor'
  },
  {
    id: 'acciones',
    header: 'Acciones'
  }
]

const mostrarFormulario = ref(false)

const guardandoEvento = ref(false)

const errorFormulario = ref('')

const eventoSeleccionado = ref()

const inscripciones = ref<Inscripcion[]>([])

const formEvento = reactive({
  titulo: '',
  fecha: '',
  lugar: '',
  imagen: '',
  valor: 0
})

function limpiarFormulario() {

  formEvento.titulo = ''
  formEvento.fecha = ''
  formEvento.lugar = ''
  formEvento.imagen = ''
  formEvento.valor = 0

  errorFormulario.value = ''
}

function cerrarFormulario() {

  mostrarFormulario.value = false

  limpiarFormulario()
}

async function guardarEvento() {

  errorFormulario.value = ''

  guardandoEvento.value = true

  try {

    await $fetch('/api/eventos', {
      method: 'POST',
      body: {
        titulo: formEvento.titulo,
        fecha: formEvento.fecha,
        lugar: formEvento.lugar,
        imagen: formEvento.imagen,
        valor: formEvento.valor
      }
    })

    cerrarFormulario()

    await refresh()

  } catch (err: any) {

    errorFormulario.value =
      'No se pudo guardar el evento'

  } finally {

    guardandoEvento.value = false
  }
}

async function verInscripciones(evento: Evento) {

  eventoSeleccionado.value = evento

  try {

    const data = await $fetch<Inscripcion[]>(
      `/api/eventos/${evento.id}/inscripciones`
    )

    inscripciones.value = data


  } catch (err) {

    console.log(err)

  }
}

async function eliminarInscripcion(id: number) {

  const confirmar = confirm(
    '¿Deseas eliminar esta inscripción?'
  )

  if (!confirmar) return

  try {

    await $fetch(`/api/inscripciones/${id}`, {
      method: 'DELETE'
    })

    inscripciones.value =
      inscripciones.value.filter(
        i => i.id !== id
      )

  } catch (err) {

    console.log(err)

  }
}

</script>

<template>

  <div class="mx-auto max-w-7xl space-y-4">

    <!-- header -->
    <div class="rounded-xl border bg-white p-6 shadow">

      <div
        class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >

        <div class="space-y-2">

          <p class="text-sm font-semibold uppercase text-blue-600">
            USM Events
          </p>

          <h1 class="text-3xl font-bold text-black">
            Panel de Administración
          </h1>

        </div>

        <!-- boton para actualizar -->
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

    <!-- Panel -->
    <div class="rounded-xl border bg-white p-6 shadow">

      <!-- top -->
      <div
        class="mb-4 flex items-center justify-between border-b pb-4"
      >

        <div>
          <h2 class="text-xl font-semibold text-black">
            Eventos
          </h2>
        </div>

        <!-- boton para agregar -->
        <UButton
          icon="i-heroicons-plus"
          variant="soft"
          @click="mostrarFormulario = true"
        >
          Agregar Evento
        </UButton>

        </div>

      <!-- para mostrar cargando -->
      <div
        v-if="pending"
        class="rounded-xl border bg-gray-50 p-6"
      >

        <p class="text-gray-500">
          Cargando eventos...
        </p>

        <USkeleton class="mt-4 h-96 w-full" />

      </div>

      <!-- error al cargar eventos -->
      <UAlert
        v-if="error"
        color="error"
        variant="soft"
        title="Error al cargar eventos"
        icon="i-heroicons-exclamation-triangle"
      />

      <!-- tabla -->
        <UTable
          v-if="eventos && eventos.length > 0"
          :data="eventos"
          :columns="columns"
        >

          <!-- acciones, ver incripciones -->
          <template #acciones-cell="{ row }">

            <UButton
              size="xs"
              color="primary"
              variant="soft"
              @click="verInscripciones(row.original)"
            >
              Inscripciones
            </UButton>

          </template>

        </UTable>

      <!-- vacío -->
      <div
        v-if="!pending && eventos?.length === 0"
        class="rounded-xl border border-dashed p-10 text-center"
      >

        <p class="text-gray-500">
          No existen eventos registrados
        </p>

      </div>

    </div>

  </div>

  <!-- ventana para crear evento -->
  <BaseFormModal
    v-model:open="mostrarFormulario"
    title="Agregar Evento"
    description="Completa los datos del evento."
    class="bg-white "
  >
    <div class="bg-white rounded-xl p-6">

      <form
        class="space-y-4"
        @submit.prevent="guardarEvento"
      >

        <!-- titulo -->
        <UFormField label="Título">

          <UInput
            v-model="formEvento.titulo"
            class="w-full"
            placeholder="Nombre del evento"
          />

        </UFormField>

        <!-- fecha -->
        <UFormField label="Fecha">

          <UInput
            v-model="formEvento.fecha"
            placeholder="dd/mm/yyyy"
            class="w-full"
          />

        </UFormField>

        <!-- lugar -->
        <UFormField label="Lugar">

          <UInput
            v-model="formEvento.lugar"
            class="w-full"
            placeholder="Ej: Aula Magna"
          />

        </UFormField>

        <!-- imagen -->
        <UFormField label="Imagen">

          <UInput
            v-model="formEvento.imagen"
            class="w-full"
            placeholder="https://ejemplo.com/imagen.jpg"
          />

        </UFormField>

        <!-- valor -->
        <UFormField label="Valor">

          <UInput
            v-model="formEvento.valor"
            type="number"
            class="w-full"
            placeholder="12000"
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
            type="button"
            color="neutral"
            variant="soft"
            @click="cerrarFormulario"
          >
            Cancelar
          </UButton>

          <UButton
            type="submit"
            color="primary"
            icon="i-heroicons-check"
            :loading="guardandoEvento"
          >
            Guardar Evento
          </UButton>

        </div>

      </form>
    </div>

  </BaseFormModal>

  <!-- panel para mostrar inscripciones -->
  <div
    v-if="eventoSeleccionado"
    class="mt-6 bg-white rounded-xl shadow p-6"
  >

    <h2 class="text-2xl font-bold text-black">
      Inscripciones
    </h2>

    <p class="text-gray-500 mt-1 mb-6">
      {{ eventoSeleccionado.titulo }}
    </p>

    <!-- lista -->
    <div
      v-if="inscripciones.length > 0"
      class="space-y-3"
    >

      <div
        v-for="inscripcion in inscripciones"
        :key="inscripcion.id"
        class="border rounded-xl p-4 flex items-center justify-between"
      >

        <div>

          <p class="font-semibold text-black">
            {{ inscripcion.nombre }}
            {{ inscripcion.apellido }}
          </p>

          <p class="text-sm text-gray-500">
            {{ inscripcion.email }}
          </p>

        </div>
        
        <!-- botón para eliminar inscripción -->
        <UButton
          size="xs"
          color="error"
          variant="soft"
          @click="eliminarInscripcion(inscripcion.id)"
        >
          Eliminar
        </UButton>

      </div>

    </div>

    <!-- cuando no hay inscripciones -->
    <div
      v-else
      class="text-center py-8"
    >

      <p class="text-gray-500">
        No hay inscripciones
      </p>

    </div>

  </div>

</template>