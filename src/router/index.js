import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/discover', name: 'discover', component: () => import('../views/DiscoverView.vue') },
    { path: '/food', name: 'food', component: () => import('../views/FoodView.vue') },
    { path: '/calendar', name: 'calendar', component: () => import('../views/CalendarView.vue') },
    { path: '/price-guide', name: 'price-guide', component: () => import('../views/PriceGuideView.vue') },
    { path: '/todo', name: 'todo', component: () => import('../views/TodoView.vue') },
    { path: '/farm-profit', name: 'farm-profit', component: () => import('../views/FarmProfitView.vue') },
    { path: '/gift-helper', name: 'gift-helper', component: () => import('../views/GiftHelperView.vue') },
    { path: '/farm-planner', name: 'farm-planner', component: () => import('../views/FarmPlannerView.vue') },
    { path: '/favorites', name: 'favorites', component: () => import('../views/FavoritesView.vue') },
    { path: '/crops', name: 'crops', component: () => import('../views/CropsView.vue') },
    { path: '/fish', name: 'fish', component: () => import('../views/FishView.vue') },
    { path: '/minerals', name: 'minerals', component: () => import('../views/MineralsView.vue') },
    { path: '/my-farm', name: 'my-farm', component: () => import('../views/MyFarmView.vue') },

  ]
})

export default router
