<script setup>
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
import LeafParticles from './components/LeafParticles.vue'
import { RouterView } from 'vue-router'
import { ref, onMounted, onUnmounted } from 'vue'

// 🖱️ 鼠标光晕效果
const glowX = ref(50)
const glowY = ref(50)
const showGlow = ref(false)

// ⬆️ 返回顶部按钮
const showBackTop = ref(false)

function onScroll() {
  showBackTop.value = window.scrollY > 300
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onMouseMove(e) {
  const x = (e.clientX / window.innerWidth) * 100
  const y = (e.clientY / window.innerHeight) * 100
  glowX.value = x
  glowY.value = y
  showGlow.value = true
}

function onMouseLeave() {
  showGlow.value = false
}

onMounted(() => {
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseleave', onMouseLeave)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseleave', onMouseLeave)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="app">
    <!-- 鼠标光晕层（首页 & Banner 区域使用） -->
    <div
      class="mouse-glow"
      :class="{ active: showGlow }"
      :style="{
        left: glowX + '%',
        top: glowY + '%',
      }"
    ></div>

    <NavBar />
    <!-- 飘落树叶粒子 -->
    <LeafParticles />
    <main class="main">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
    <!-- 返回顶部按钮 -->
    <Transition name="backtop">
      <button v-if="showBackTop" class="back-top-btn" @click="scrollToTop">🌿</button>
    </Transition>
  </div>
</template>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --green: #4a7c2e;
  --green-dark: #3d6b24;
  --gold: #ffd700;
  --brown: #8b4513;
  --brown-light: #d2b48c;
  --bg: #ffffcc;
  --bg-warm: #fff8e7;
  --text: #1a1a1a;
  --text-light: #4a4a4a;
  --border: #d5c4a1;
  --shadow: 0 2px 8px rgba(139,69,19,0.15);
  --pixel-font: 'Silkscreen', 'Press Start 2P', 'Courier New', monospace;
  --body-font: 'ZCOOL XiaoWei', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
}

html, body {
  height: 100%;
  margin: 0;
}

body {
  font-family: var(--body-font);
  background-color: var(--bg-warm);
  color: var(--text);
  line-height: 1.7;
  font-size: 15px;
  background-image: url('/bg-stardew-bg.png');
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
}

/* 渐变遮罩：顶部透明 → 底部米黄，模拟官网过渡 */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0,105,205,0.35) 0%,
    rgba(90,155,230,0.20) 30%,
    rgba(255,248,200,0.15) 65%,
    rgba(255,248,200,0.75) 100%
  );
  z-index: -1;
  pointer-events: none;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  padding-top: 64px;
}

a { text-decoration: none; color: inherit; }
button { cursor: pointer; border: none; outline: none; font-family: inherit; }
img { max-width: 100%; image-rendering: pixelated; }
::selection { background: var(--gold); color: #1a1a2e; }

::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--bg-warm); }
::-webkit-scrollbar-thumb { background: var(--brown-light); }
::-webkit-scrollbar-thumb:hover { background: var(--green); }

/* ============================================
   🖱️ 鼠标跟随光晕效果
   ============================================ */
.mouse-glow {
  position: fixed;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 215, 0, 0.12) 0%,
    rgba(255, 215, 0, 0.05) 40%,
    transparent 70%
  );
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 9999;
  opacity: 0;
  transition: opacity 0.5s ease;
  mix-blend-mode: screen;
}

.mouse-glow.active {
  opacity: 1;
}

/* ============================================
   📄 页面切换过渡动画
   ============================================ */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* ============================================
   ✨ 滚动渐显动画（所有卡片组件通用）
   ============================================ */
.scroll-animate {
  opacity: 0;
  transform: translateY(30px);
}

@keyframes scrollIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.scroll-animate.in-view {
  animation: scrollIn 0.6s ease forwards;
}

/* 交错延迟（每个子元素延迟递增） */
.scroll-animate:nth-child(1) { animation-delay: 0ms; }
.scroll-animate:nth-child(2) { animation-delay: 80ms; }
.scroll-animate:nth-child(3) { animation-delay: 160ms; }
.scroll-animate:nth-child(4) { animation-delay: 240ms; }
.scroll-animate:nth-child(5) { animation-delay: 320ms; }
.scroll-animate:nth-child(6) { animation-delay: 400ms; }
.scroll-animate:nth-child(7) { animation-delay: 480ms; }
.scroll-animate:nth-child(8) { animation-delay: 560ms; }

/* 保留 .reveal-item 兼容性（逐步迁移到 .scroll-animate） */
.reveal-item {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.reveal-item.revealed {
  opacity: 1;
  transform: translateY(0);
}

.reveal-item:nth-child(1)  { transition-delay: 0ms; }
.reveal-item:nth-child(2)  { transition-delay: 80ms; }
.reveal-item:nth-child(3)  { transition-delay: 160ms; }
.reveal-item:nth-child(4)  { transition-delay: 240ms; }
.reveal-item:nth-child(5)  { transition-delay: 320ms; }
.reveal-item:nth-child(6)  { transition-delay: 400ms; }
.reveal-item:nth-child(7)  { transition-delay: 480ms; }
.reveal-item:nth-child(8)  { transition-delay: 560ms; }
.reveal-item:nth-child(n+9) { transition-delay: 560ms; }

/* ============================================
   🌿 全局滚动渐显动画（新方案）
   ============================================ */
.scroll-animate {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
@keyframes scrollIn {
  to { opacity: 1; transform: translateY(0); }
}
.scroll-animate.in-view {
  animation: scrollIn 0.6s ease forwards;
}
/* 交错延迟 */
.scroll-animate:nth-child(1)  { animation-delay: 0ms; }
.scroll-animate:nth-child(2)  { animation-delay: 80ms; }
.scroll-animate:nth-child(3)  { animation-delay: 160ms; }
.scroll-animate:nth-child(4)  { animation-delay: 240ms; }
.scroll-animate:nth-child(5)  { animation-delay: 320ms; }
.scroll-animate:nth-child(6)  { animation-delay: 400ms; }
.scroll-animate:nth-child(7)  { animation-delay: 480ms; }
.scroll-animate:nth-child(8)  { animation-delay: 560ms; }
.scroll-animate:nth-child(n+9) { animation-delay: 560ms; }

/* ============================================
   ⬆️ 返回顶部按钮
   ============================================ */
.back-top-btn {
  position: fixed;
  right: 24px;
  bottom: 80px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b4513, #d2b48c);
  color: #ffd700;
  font-size: 1.2rem;
  border: 2px solid #d2b48c;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(139,69,19,0.3);
  transition: transform 0.3s, box-shadow 0.3s;
  z-index: 1000;
}

.back-top-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(139,69,19,0.4);
}

/* 返回顶部淡入淡出 */
.backtop-enter-active,
.backtop-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.backtop-enter-from,
.backtop-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
