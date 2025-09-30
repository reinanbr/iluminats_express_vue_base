<template>
  <div class="card hover:shadow-lg transition-all duration-200 group">
    <!-- Thumbnail -->
    <div class="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
      <img
        :src="thumbnailUrl"
        :alt="article.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        @error="onImageError"
      />
    </div>

    <!-- Content -->
    <div class="space-y-3">
      <!-- Category Badge -->
      <div class="flex items-center justify-between">
        <span
          class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
          :class="categoryClasses"
        >
          {{ categoryLabel }}
        </span>
        <span class="text-sm text-gray-500">{{ formattedDate }}</span>
      </div>

      <!-- Title -->
      <RouterLink
        :to="{ name: 'ArticleDetail', params: { slug: article.slug } }"
        class="block"
      >
        <h3 class="text-lg font-serif font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
          {{ article.title }}
        </h3>
      </RouterLink>

      <!-- Excerpt -->
      <p class="text-gray-600 text-sm line-clamp-3">
        {{ article.excerpt }}
      </p>

      <!-- Meta Info -->
      <div class="flex items-center justify-between text-sm text-gray-500">
        <div class="flex items-center space-x-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{{ article.author }}</span>
        </div>
        
        <div class="flex items-center space-x-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{{ article.readTime }} min</span>
        </div>
      </div>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in article.tags.slice(0, 3)"
          :key="tag"
          class="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-gray-200 transition-colors cursor-pointer"
          @click="$emit('tagClick', tag)"
        >
          #{{ tag }}
        </span>
        <span
          v-if="article.tags.length > 3"
          class="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
        >
          +{{ article.tags.length - 3 }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import type { Article } from '@/types'

interface Props {
  article: Article
}

const props = defineProps<Props>()

defineEmits<{
  tagClick: [tag: string]
}>()

const imageError = ref(false)

const thumbnailUrl = computed(() => {
  if (imageError.value) {
    return `https://via.placeholder.com/640x360/e5e7eb/6b7280?text=${encodeURIComponent(props.article.title.slice(0, 20))}`
  }
  return `/images/thumbs/${props.article.thumbnail}`
})

const categoryLabel = computed(() => {
  return props.article.category === 'filosofia' ? 'Filosofia' : 'Neurociência'
})

const categoryClasses = computed(() => {
  return props.article.category === 'filosofia'
    ? 'bg-purple-100 text-purple-800'
    : 'bg-blue-100 text-blue-800'
})

const formattedDate = computed(() => {
  return new Date(props.article.publishedAt).toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
})

const onImageError = () => {
  imageError.value = true
}
</script>

<style scoped>
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
</style>
