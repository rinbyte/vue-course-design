<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const menuOpen = ref(false)
const dropdownOpen = ref('')
const mobileDropdownOpen = ref('')
const navRef = ref(null)

const groups = [
  {
    key: 'home',
    label: '首页',
    items: [{ label: '首页', path: '/' }],
    isSimple: true
  },
  {
    key: 'guide',
    label: '图鉴',
    items: [
      { label: 'NPC', path: '/discover' },
      { label: '食谱', path: '/food' },
      { label: '作物', path: '/crops' },
      { label: '鱼类', path: '/fish' },
      { label: '矿物', path: '/minerals' },
    ]
  },
  {
    key: 'tools',
    label: '工具',
    items: [
      { label: '价格指南', path: '/price-guide' },
      { label: '收益分析', path: '/farm-profit' },
      { label: '送礼助手', path: '/gift-helper' },
      { label: '农场规划', path: '/farm-planner' },
      { label: '日历', path: '/calendar' },

    ]
  },
  {
    key: 'mine',
    label: '我的',
    items: [
      { label: '我的收藏', path: '/favorites' },
      { label: '我的农场', path: '/my-farm' },
      { label: '待办', path: '/todo' },
    ]
  }
]

const dropdownGroups = groups.filter(g => !g.isSimple)
const simpleLinks = groups.filter(g => g.isSimple)

function isActive(path) {
  return route.path === path
}

function isGroupActive(items) {
  return items.some(item => route.path === item.path)
}

function openDropdown(key) {
  dropdownOpen.value = key
}

function closeDropdown() {
  dropdownOpen.value = ''
}

function toggleMobileDropdown(key) {
  mobileDropdownOpen.value = mobileDropdownOpen.value === key ? '' : key
}

function handleClickOutside(e) {
  if (navRef.value && !navRef.value.contains(e.target)) {
    dropdownOpen.value = ''
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (!menuOpen.value) mobileDropdownOpen.value = ''
}

function navigateTo(path) {
  router.push(path)
  menuOpen.value = false
  mobileDropdownOpen.value = ''
}
</script>

<template>
  <nav class="navbar" ref="navRef">
    <div class="nav-inner">
      <RouterLink to="/" class="logo" @click="menuOpen = false">
        <span class="logo-icon">🐣</span>
        <span class="logo-text-group">
          <span class="logo-text">Stardew Valley</span>
        </span>
      </RouterLink>

      <button class="menu-toggle" @click="toggleMenu" aria-label="菜单">
        {{ menuOpen ? '✕' : '☰' }}
      </button>

      <!-- Desktop nav -->
      <ul class="nav-list">
        <!-- Simple links (首页) -->
        <li v-for="link in simpleLinks" :key="link.key">
          <RouterLink
            :to="link.items[0].path"
            class="nav-link"
            :class="{ active: isActive(link.items[0].path) }"
          >
            <span>{{ link.label }}</span>
          </RouterLink>
        </li>

        <!-- Dropdown groups -->
        <li
          v-for="group in dropdownGroups"
          :key="group.key"
          class="nav-dropdown"
          @mouseenter="openDropdown(group.key)"
          @mouseleave="closeDropdown"
        >
          <button
            class="nav-link dropdown-trigger"
            :class="{ active: isGroupActive(group.items), 'dropdown-open': dropdownOpen === group.key }"
            @click="dropdownOpen = dropdownOpen === group.key ? '' : group.key"
          >
            <span>{{ group.label }}</span>
            <span class="dropdown-arrow">▾</span>
          </button>
          <Transition name="dropdown">
            <ul
              v-if="dropdownOpen === group.key"
              class="dropdown-menu"
            >
              <li v-for="item in group.items" :key="item.path">
                <RouterLink
                  :to="item.path"
                  class="dropdown-item"
                  :class="{ active: isActive(item.path) }"
                  @click="closeDropdown"
                >
                  {{ item.label }}
                </RouterLink>
              </li>
            </ul>
          </Transition>
        </li>
      </ul>

      <!-- Mobile nav -->
      <div class="mobile-nav" :class="{ open: menuOpen }">
        <div class="mobile-nav-inner">
          <!-- Simple links (首页) -->
          <template v-for="link in simpleLinks" :key="link.key">
            <RouterLink
              :to="link.items[0].path"
              class="mobile-link"
              :class="{ active: isActive(link.items[0].path) }"
              @click="navigateTo(link.items[0].path)"
            >
              {{ link.label }}
            </RouterLink>
          </template>

          <!-- Dropdown groups -->
          <div
            v-for="group in dropdownGroups"
            :key="group.key"
            class="mobile-group"
          >
            <button
              class="mobile-group-trigger"
              :class="{ active: isGroupActive(group.items), expanded: mobileDropdownOpen === group.key }"
              @click="toggleMobileDropdown(group.key)"
            >
              <span>{{ group.label }}</span>
              <span class="mobile-arrow">▾</span>
            </button>
            <Transition name="accordion">
              <ul v-if="mobileDropdownOpen === group.key" class="mobile-sublist">
                <li v-for="item in group.items" :key="item.path">
                  <RouterLink
                    :to="item.path"
                    class="mobile-link mobile-sublink"
                    :class="{ active: isActive(item.path) }"
                    @click="navigateTo(item.path)"
                  >
                    {{ item.label }}
                  </RouterLink>
                </li>
              </ul>
            </Transition>
          </div>
        </div>
      </div>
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
  border: none;
}

/* ===== Desktop Nav ===== */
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
  background: none;
  cursor: pointer;
  font-family: inherit;
  border-top: none;
  border-left: none;
  border-right: none;
}

.nav-link:hover,
.nav-link.active {
  color: #ffd700;
  text-shadow: 0 0 8px rgba(255,215,0,0.5);
  background: rgba(255,255,255,0.1);
  border-bottom-color: #ffd700;
}

.nav-dropdown {
  position: relative;
}

.dropdown-trigger {
  user-select: none;
}

.dropdown-arrow,
.mobile-arrow {
  font-size: 0.7rem;
  transition: transform 0.3s;
}

.dropdown-open .dropdown-arrow {
  transform: rotate(180deg);
}

.expanded .mobile-arrow {
  transform: rotate(180deg);
}

/* Dropdown menu */
.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  min-width: 130px;
  list-style: none;
  background: #f5f0e1;
  border: 2px solid #8b4513;
  border-radius: 4px;
  padding: 6px 0;
  box-shadow: 0 6px 20px rgba(0,0,0,0.3);
  z-index: 1100;
}

.dropdown-item {
  display: block;
  padding: 10px 20px;
  font-size: 0.85rem;
  color: #3d2b1f;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s;
  text-align: center;
}

.dropdown-item:hover {
  background: #4a7c2e;
  color: #ffd700;
}

.dropdown-item.active {
  background: #4a7c2e;
  color: #ffd700;
  font-weight: 600;
}

/* ===== Dropdown transition ===== */
.dropdown-enter-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-8px);
}

/* ===== Mobile Nav ===== */
.mobile-nav {
  display: none;
  position: absolute;
  top: 64px;
  left: 0;
  right: 0;
  background: #4a7c2e;
  border-bottom: 4px solid #8b4513;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  z-index: 1001;
}

.mobile-nav.open {
  display: block;
}

.mobile-nav-inner {
  padding: 8px 0;
}

.mobile-link {
  display: block;
  padding: 14px 25px;
  color: #fff;
  text-decoration: none;
  font-size: 0.95rem;
  letter-spacing: 1px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  transition: all 0.2s;
}

.mobile-link:hover,
.mobile-link.active {
  color: #ffd700;
  background: rgba(255,255,255,0.08);
}

.mobile-group-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 14px 25px;
  color: #fff;
  background: none;
  border: none;
  font-size: 0.95rem;
  letter-spacing: 1px;
  cursor: pointer;
  font-family: inherit;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  transition: all 0.2s;
}

.mobile-group-trigger:hover,
.mobile-group-trigger.active {
  color: #ffd700;
  background: rgba(255,255,255,0.08);
}

.mobile-group-trigger.expanded {
  color: #ffd700;
  background: rgba(255,255,255,0.1);
}

.mobile-sublist {
  list-style: none;
  background: rgba(0,0,0,0.15);
  overflow: hidden;
}

.mobile-sublink {
  padding: 12px 25px 12px 40px;
  font-size: 0.88rem;
  border-bottom: none;
}

.mobile-sublink:last-child {
  padding-bottom: 14px;
}

/* ===== Accordion transition ===== */
.accordion-enter-active {
  transition: all 0.25s ease;
  max-height: 500px;
}

.accordion-leave-active {
  transition: all 0.2s ease;
  max-height: 500px;
}

.accordion-enter-from,
.accordion-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .menu-toggle {
    display: block;
  }

  .nav-list {
    display: none;
  }
}
</style>
