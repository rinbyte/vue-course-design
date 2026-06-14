import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DiscoverView from '../views/DiscoverView.vue'
import FoodView from '../views/FoodView.vue'
import CalendarView from '../views/CalendarView.vue'
import PriceGuideView from '../views/PriceGuideView.vue'
import TodoView from '../views/TodoView.vue'
import FarmProfitView from '../views/FarmProfitView.vue'
import GiftHelperView from '../views/GiftHelperView.vue'
import FarmPlannerView from '../views/FarmPlannerView.vue'
import MyFarmView from '../views/MyFarmView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import DataCenterView from '../views/DataCenterView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/discover', name: 'discover', component: DiscoverView },
    { path: '/food', name: 'food', component: FoodView },
    { path: '/calendar', name: 'calendar', component: CalendarView },
    { path: '/price-guide', name: 'price-guide', component: PriceGuideView },
    { path: '/todo', name: 'todo', component: TodoView },
    { path: '/farm-profit', name: 'farm-profit', component: FarmProfitView },
    { path: '/gift-helper', name: 'gift-helper', component: GiftHelperView },
    { path: '/farm-planner', name: 'farm-planner', component: FarmPlannerView },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
    { path: '/my-farm', name: 'my-farm', component: MyFarmView },
    { path: '/data-center', name: 'data-center', component: DataCenterView },
  ]
})

export default router
