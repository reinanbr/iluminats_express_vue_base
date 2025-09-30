<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            <span class="text-gradient">Mente</span> &
            <span class="text-gradient">Pensamento</span>
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Explorando os mistérios da mente humana através da filosofia e neurociência.
            Descubra insights profundos sobre consciência, comportamento e cognição.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink
              to="/artigos"
              class="btn btn-primary text-lg px-8 py-3"
            >
              Explorar Artigos
            </RouterLink>
            <RouterLink
              to="/avaliacoes"
              class="btn btn-secondary text-lg px-8 py-3"
            >
              Ferramentas de Avaliação
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Articles -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">
            Artigos em Destaque
          </h2>
          <p class="text-lg text-gray-600">
            Descubra nossos conteúdos mais populares sobre filosofia e neurociência
          </p>
        </div>

        <div v-if="articlesStore.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="i in 3" :key="i" class="animate-pulse">
            <div class="bg-gray-200 aspect-video rounded-lg mb-4"></div>
            <div class="space-y-3">
              <div class="h-4 bg-gray-200 rounded w-1/4"></div>
              <div class="h-6 bg-gray-200 rounded"></div>
              <div class="space-y-2">
                <div class="h-4 bg-gray-200 rounded"></div>
                <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="articlesStore.hasError" class="text-center py-12">
          <p class="text-red-600">{{ articlesStore.error }}</p>
          <button
            @click="loadFeaturedArticles"
            class="btn btn-primary mt-4"
          >
            Tentar Novamente
          </button>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ArticleCard
            v-for="article in articlesStore.featuredArticles"
            :key="article.id"
            :article="article"
            @tag-click="handleTagClick"
          />
        </div>

        <div class="text-center mt-12">
          <RouterLink
            to="/artigos"
            class="btn btn-primary"
          >
            Ver Todos os Artigos
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="bg-gray-50 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">
            Explore por Categoria
          </h2>
          <p class="text-lg text-gray-600">
            Mergulhe nas diferentes áreas do conhecimento
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Filosofia -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 class="text-xl font-serif font-semibold text-gray-900 mb-2">Filosofia</h3>
              <p class="text-gray-600 mb-4">
                Estoicismo, existencialismo e outras correntes de pensamento que moldam nossa compreensão da vida.
              </p>
              <RouterLink
                to="/artigos?category=filosofia"
                class="btn btn-primary"
              >
                Explorar Filosofia
              </RouterLink>
            </div>
          </div>

          <!-- Neurociência -->
          <div class="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 class="text-xl font-serif font-semibold text-gray-900 mb-2">Neurociência</h3>
              <p class="text-gray-600 mb-4">
                Descobertas sobre o cérebro, neuroplasticidade, transtornos neurológicos e desenvolvimento cognitivo.
              </p>
              <RouterLink
                to="/artigos?category=neurociencia"
                class="btn btn-primary"
              >
                Explorar Neurociência
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Assessment Tools Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">
            Ferramentas de Neuroavaliação
          </h2>
          <p class="text-lg text-gray-600">
            Questionários científicos para autoconhecimento (não diagnósticos)
          </p>
        </div>

        <div class="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
          <div class="text-center">
            <h3 class="text-2xl font-serif font-bold mb-4">
              Descubra Mais Sobre Sua Mente
            </h3>
            <p class="text-lg mb-6 text-primary-100">
              Acesse questionários baseados em evidências científicas para identificar traços de autismo,
              superdotação e TDAH. Lembre-se: são ferramentas educacionais, não diagnósticos médicos.
            </p>
            <RouterLink
              to="/avaliacoes"
              class="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Iniciar Avaliação
              <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="bg-gray-900 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl font-serif font-bold text-white mb-4">
            Mantenha-se Atualizado
          </h2>
          <p class="text-xl text-gray-300 mb-8">
            Receba nossos artigos mais recentes diretamente em seu e-mail
          </p>
          <div class="max-w-md mx-auto">
            <div class="flex">
              <input
                type="email"
                placeholder="Seu e-mail"
                class="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-primary-500"
              />
              <button class="px-6 py-3 bg-primary-600 text-white font-semibold rounded-r-lg hover:bg-primary-700 transition-colors">
                Inscrever
              </button>
            </div>
            <p class="text-sm text-gray-400 mt-2">
              Sem spam. Apenas conteúdo de qualidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useArticlesStore } from '@/stores/articles'
import ArticleCard from '@/components/ArticleCard.vue'

const router = useRouter()
const articlesStore = useArticlesStore()

const loadFeaturedArticles = async () => {
  await articlesStore.fetchArticles({ limit: 6 })
}

const handleTagClick = (tag: string) => {
  router.push({
    name: 'Articles',
    query: { tags: tag }
  })
}

onMounted(() => {
  loadFeaturedArticles()
})
</script>
