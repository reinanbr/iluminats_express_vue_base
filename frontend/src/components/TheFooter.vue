<template>
  <footer class="bg-gray-900 text-white pt-12 pb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Logo e Descrição -->
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-8 h-8 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">M&P</span>
            </div>
            <span class="text-xl font-serif font-bold">Mente & Pensamento</span>
          </div>
          <p class="text-gray-300 mb-4 max-w-md">
            Explorando os mistérios da mente humana através da filosofia e neurociência.
            Conteúdo educativo e ferramentas de autoconhecimento baseadas em evidências científicas.
          </p>
          <div class="flex space-x-4">
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.175 1.219-5.175s-.312-.624-.312-1.548c0-1.45.84-2.533 1.887-2.533.89 0 1.319.668 1.319 1.466 0 .893-.568 2.229-.861 3.467-.245 1.04.522 1.887 1.549 1.887 1.857 0 3.285-1.958 3.285-4.789 0-2.503-1.799-4.253-4.371-4.253-2.977 0-4.727 2.234-4.727 4.546 0 .9.347 1.863.781 2.388.085.104.098.195.072.301-.079.328-.254 1.054-.289 1.203-.045.191-.147.232-.339.14-1.282-.596-2.084-2.467-2.084-3.973 0-3.297 2.396-6.325 6.919-6.325 3.634 0 6.456 2.588 6.456 6.041 0 3.604-2.275 6.505-5.431 6.505-1.061 0-2.059-.552-2.401-1.281l-.652 2.478c-.235.929-.872 2.092-1.297 2.797C9.695 23.746 10.831 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Links Rápidos -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Navegação</h3>
          <ul class="space-y-2">
            <li>
              <RouterLink to="/" class="text-gray-300 hover:text-white transition-colors">
                Início
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/artigos" class="text-gray-300 hover:text-white transition-colors">
                Artigos
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/livros" class="text-gray-300 hover:text-white transition-colors">
                Livros
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/avaliacoes" class="text-gray-300 hover:text-white transition-colors">
                Neuroavaliações
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Categorias -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Categorias</h3>
          <ul class="space-y-2">
            <li>
              <RouterLink 
                to="/artigos?category=filosofia" 
                class="text-gray-300 hover:text-white transition-colors"
              >
                Filosofia
              </RouterLink>
            </li>
            <li>
              <RouterLink 
                to="/artigos?category=neurociencia" 
                class="text-gray-300 hover:text-white transition-colors"
              >
                Neurociência
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/sobre" class="text-gray-300 hover:text-white transition-colors">
                Sobre
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Linha divisória -->
      <hr class="border-gray-700 my-8">

      <!-- Copyright e disclaimers -->
      <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div class="text-gray-400 text-sm">
          © {{ currentYear }} Mente & Pensamento. Todos os direitos reservados.
        </div>
        <div class="text-gray-400 text-sm text-center">
          <p class="mb-1">
            ⚠️ As ferramentas de avaliação são educacionais e não substituem diagnóstico médico.
          </p>
          <p>
            Desenvolvido com 🧠 para divulgação científica.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const currentYear = computed(() => new Date().getFullYear())
</script>
