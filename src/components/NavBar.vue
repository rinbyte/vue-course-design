<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const menuOpen = ref(false)

const links = [
  { name: 'favorites', path: '/favorites', zh: '我的收藏' },
  { name: 'home', path: '/', zh: '首页' },
  { name: 'discover', path: '/discover', zh: '村民' },
  { name: 'food', path: '/food', zh: '食谱' },
  { name: 'price-guide', path: '/price-guide', zh: '价格指南' },
  { name: 'farm-profit', path: '/farm-profit', zh: '收益分析' },
  { name: 'gift-helper', path: '/gift-helper', zh: '送礼助手' },
  { name: 'farm-planner', path: '/farm-planner', zh: '农场规划' },
  { name: 'my-farm', path: '/my-farm', zh: '我的农场' },
  { name: 'data-center', path: '/data-center', zh: '数据中心' },
  { name: 'calendar', path: '/calendar', zh: '日历' },
  { name: 'todo', path: '/todo', zh: '待办' },
]

function toggleMenu() { menuOpen.value = !menuOpen.value }
function isActive(path) { return route.path === path }
</script>

<template>
  <nav class="navbar">
    <div class="nav-inner">
      <RouterLink to="/" class="logo">
        <span class="logo-icon">🐣</span>
        <span class="logo-text-group">
          <span class="logo-text">Stardew Valley</span>
        </span>
      </RouterLink>

      <button class="menu-toggle" @click="toggleMenu" aria-label="菜单">
        {{ menuOpen ? '✕' : '☰' }}
      </button>

      <ul class="nav-list" :class="{ open: menuOpen }">
        <li v-for="link in links" :key="link.name">
          <RouterLink
            :to="link.path"
            class="nav-link"
            :class="{ active: isActive(link.path) }"
            @click="menuOpen = false"
          >
            <span>{{ link.zh }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  background: linear-gradient(#4a7c2e 0%, #3d6b24 100%);
  border-bottom: 4px solid #8b4513;
  height: 64px;
  box-shadow: 0 2px 10px rgba(139,69,19,0.3);
}

.nav-inner {
  max-width: 960px;
  margin: 0 auto;
  height: 100%;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.logo-icon {
  font-size: 1.6rem;
  filter: drop-shadow(1px 1px 2px rgba(0,0,0,0.5));
}

.logo-text-group {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.logo-text {
  font-family: var(--pixel-font);
  color: #ffd700;
  text-shadow: 2px 2px #00000080;
  letter-spacing: 2px;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
}

.logo-sub {
  color: #fff;
  font-size: 0.6rem;
  opacity: 0.8;
  letter-spacing: 1px;
}

.menu-toggle {
  display: none;
  background: none;
  color: #fff;
  font-size: 1.5rem;
  padding: 5px;
  cursor: pointer;
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 0;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #fff;
  padding: 8px 14px;
  font-size: 0.88rem;
  font-weight: 500;
  letter-spacing: 1px;
  text-shadow: 1px 1px #00000040;
  border-bottom: 3px solid transparent;
  transition: all 0.3s;
  text-decoration: none;
}

.nav-link:hover,
.nav-link.active {
  color: #ffd700;
  text-shadow: 0 0 8px rgba(255,215,0,0.5);
  background: rgba(255,255,255,0.1);
  border-bottom-color: #ffd700;
}

@media (max-width: 768px) {
  .menu-toggle { display: block; }

  .nav-list {
    display: none;
    position: absolute;
    top: 64px; left: 0; right: 0;
    background: #4a7c2e;
    border-bottom: 4px solid #8b4513;
    flex-direction: column;
    padding: 10px 0;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  }

  .nav-list.open { display: flex; }

  .nav-link {
    padding: 14px 25px;
    font-size: 1rem;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
}
</style>
