import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },
    {
      path: '/artigos',
      name: 'Articles',
      component: () => import('../views/ArticlesView.vue'),
    },
    {
      path: '/artigos/:slug',
      name: 'ArticleDetail',
      component: () => import('../views/ArticleDetailView.vue'),
      props: true,
    },
    {
      path: '/livros',
      name: 'Books',
      component: () => import('../views/BooksView.vue'),
    },
    {
      path: '/avaliacoes',
      name: 'Assessments',
      component: () => import('../views/AssessmentsView.vue'),
    },
    {
      path: '/avaliacoes/:type',
      name: 'AssessmentDetail',
      component: () => import('../views/AssessmentDetailView.vue'),
      props: true,
    },
    {
      path: '/buscar',
      name: 'Search',
      component: () => import('../views/SearchView.vue'),
    },
    {
      path: '/sobre',
      name: 'About',
      component: () => import('../views/AboutView.vue'),
    },
    // 404 Page
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

export default router
