<template>
  <nav class="bg-white shadow-sm border-b sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">M&P</span>
          </div>
          <span class="text-xl font-serif font-bold text-gray-900">Mente & Pensamento</span>
        </RouterLink>

        <!-- Navigation Links - Desktop -->
        <div class="hidden md:flex items-center space-x-8">
          <RouterLink to="/" class="nav-link" :class="{ 'nav-link-active': $route.name === 'Home' }">
            Início
          </RouterLink>
          <RouterLink to="/artigos" class="nav-link" :class="{ 'nav-link-active': $route.name === 'Articles' }">
            Artigos
          </RouterLink>
          <RouterLink to="/livros" class="nav-link" :class="{ 'nav-link-active': $route.name === 'Books' }">
            Livros
          </RouterLink>
          <RouterLink to="/avaliacoes" class="nav-link" :class="{ 'nav-link-active': $route.name === 'Assessments' }">
            Neuroavaliações
          </RouterLink>
        </div>

        <!-- Search and Mobile Menu Button -->
        <div class="flex items-center space-x-4">
          <!-- Search Button -->
          <button
            @click="toggleSearch"
            class="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <!-- Mobile Menu Button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div v-if="isSearchOpen" class="pb-4">
          <div class="relative">
            <input
              v-model="searchQuery"
              @keyup.enter="performSearch"
              type="text"
              placeholder="Buscar artigos, livros..."
              class="input w-full pl-10"
              ref="searchInput"
            />
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Mobile Navigation -->
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div v-if="isMobileMenuOpen" class="md:hidden pb-4">
          <div class="flex flex-col space-y-2">
            <RouterLink
              to="/"
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.name === 'Home' }"
              @click="closeMobileMenu"
            >
              Início
            </RouterLink>
            <RouterLink
              to="/artigos"
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.name === 'Articles' }"
              @click="closeMobileMenu"
            >
              Artigos
            </RouterLink>
            <RouterLink
              to="/livros"
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.name === 'Books' }"
              @click="closeMobileMenu"
            >
              Livros
            </RouterLink>
            <RouterLink
              to="/avaliacoes"
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.name === 'Assessments' }"
              @click="closeMobileMenu"
            >
              Neuroavaliações
            </RouterLink>
          </div>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, nextTick, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

// State
const isMobileMenuOpen = ref(false)
const isSearchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref<HTMLInputElement>()

// Methods
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  if (isMobileMenuOpen.value && isSearchOpen.value) {
    isSearchOpen.value = false
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const toggleSearch = async () => {
  isSearchOpen.value = !isSearchOpen.value
  if (isSearchOpen.value) {
    if (isMobileMenuOpen.value) {
      isMobileMenuOpen.value = false
    }
    await nextTick()
    searchInput.value?.focus()
  }
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({
      name: 'Search',
      query: { q: searchQuery.value.trim() }
    })
    isSearchOpen.value = false
    searchQuery.value = ''
  }
}

// Close mobile menu when route changes
watch(() => router.currentRoute.value, () => {
  isMobileMenuOpen.value = false
  isSearchOpen.value = false
})
</script>

<style scoped>
.nav-link {
  @apply text-gray-600 hover:text-gray-900 transition-colors font-medium;
}

.nav-link-active {
  @apply text-primary-600;
}

.mobile-nav-link {
  @apply block px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors font-medium;
}

.mobile-nav-link-active {
  @apply text-primary-600 bg-primary-50;
}
</style>
