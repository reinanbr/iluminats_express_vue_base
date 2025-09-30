<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="text-center">
      <h1 class="text-4xl font-serif font-bold text-gray-900 mb-4">
        Página não encontrada
      </h1>
      <p class="text-xl text-gray-600 mb-8">
        A página que você está procurando não existe ou foi movida.
      </p>
      <RouterLink to="/" class="btn btn-primary">
        Voltar ao Início
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
