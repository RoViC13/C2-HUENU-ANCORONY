<template>
  <div class="bg-gray-100 min-h-screen flex flex-col">

    <!-- header -->
    <header class="bg-linear-to-br from-blue-950 via-blue-900 to-blue-800 text-white">

      <div class="max-w-7xl mx-auto px-4 py-24 text-center">

        <h1 class="text-4xl md:text-6xl font-bold mb-6">
          Bienvenido a USM Events
        </h1>

        <p class="text-lg text-blue-100 max-w-2xl mx-auto mb-10">
          Plataforma de eventos de la Universidad Técnica Federico Santa María.
        </p>

        <!-- botones -->
        <div class="flex flex-col sm:flex-row justify-center gap-4">

          <NuxtLink
            to="/eventos"
            class="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Ver Eventos
          </NuxtLink>

          <NuxtLink
            to="/panel"
            class="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-400 transition"
          >
            Panel Administrativo
          </NuxtLink>

        </div>

      </div>

    </header>

  </div>
</template>